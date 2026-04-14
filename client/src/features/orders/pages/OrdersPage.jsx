import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import DataTable from '../../../components/tables/DataTable';
import EmptyState from '../../../components/ui/EmptyState';
import ErrorState from '../../../components/ui/ErrorState';
import FilterDropdown from '../../../components/ui/FilterDropdown';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import Pagination from '../../../components/ui/Pagination';
import SearchInput from '../../../components/ui/SearchInput';
import StatusBadge from '../../../components/ui/StatusBadge';
import useAsyncData from '../../../hooks/useAsyncData';
import { formatCurrency, formatDate } from '../../../utils/format';
import {
  getOrders,
  updateOrderStatus
} from '../services/ordersService';

const statusOptions = [
  { label: 'All statuses', value: '' },
  { label: 'Pending', value: 'Pending' },
  { label: 'Processing', value: 'Processing' },
  { label: 'Completed', value: 'Completed' },
  { label: 'Cancelled', value: 'Cancelled' }
];

const sortOptions = [
  { label: 'Newest first', value: 'desc' },
  { label: 'Oldest first', value: 'asc' }
];

function OrdersPage() {
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    sort: 'desc',
    page: 1
  });

  const { data, error, loading, setData, refetch } = useAsyncData(
    () => getOrders(filters),
    [filters]
  );

  const handleFilterChange = key => event => {
    const value = event.target.value;
    setFilters(current => ({
      ...current,
      [key]: value,
      page: key === 'page' ? Number(value) : 1
    }));
  };

  const handlePageChange = page => {
    setFilters(current => ({ ...current, page }));
  };

  const handleStatusChange = async order => {
    const statusCycle = ['Pending', 'Processing', 'Completed'];
    const currentIndex = statusCycle.indexOf(order.status);
    const nextStatus = statusCycle[(currentIndex + 1) % statusCycle.length];
    const updatedOrder = await updateOrderStatus(order.id, nextStatus);

    setData(current => ({
      ...current,
      items: current.items.map(item =>
        item.id === updatedOrder.id ? updatedOrder : item
      )
    }));
  };

  const columns = useMemo(
    () => [
      {
        key: 'id',
        label: 'Order',
        render: order => <Link to={`/orders/${order.id}`}>{order.id}</Link>
      },
      { key: 'customerName', label: 'Customer' },
      {
        key: 'total',
        label: 'Total',
        render: order => formatCurrency(order.total)
      },
      {
        key: 'status',
        label: 'Status',
        render: order => <StatusBadge status={order.status} />
      },
      {
        key: 'createdAt',
        label: 'Date',
        render: order => formatDate(order.createdAt)
      },
      {
        key: 'actions',
        label: 'Actions',
        render: order => (
          <div className='table-actions'>
            <Link className='button button--ghost' to={`/orders/${order.id}`}>
              View
            </Link>
            <button
              className='button button--ghost'
              type='button'
              onClick={() => handleStatusChange(order)}
            >
              Next status
            </button>
          </div>
        )
      }
    ],
    []
  );

  if (loading) {
    return <LoadingSpinner label='Loading orders...' />;
  }

  if (error) {
    return (
      <ErrorState
        message={error}
        action={
          <button className='button' type='button' onClick={() => refetch()}>
            Retry
          </button>
        }
      />
    );
  }

  return (
    <section className='surface-card'>
      <div className='section-heading'>
        <div>
          <h2>Orders</h2>
          <p>Filter, sort, and review every order in the workspace.</p>
        </div>
      </div>

      <div className='toolbar'>
        <SearchInput
          value={filters.search}
          onChange={handleFilterChange('search')}
          placeholder='Search by customer name'
        />
        <FilterDropdown
          label='Status'
          value={filters.status}
          options={statusOptions}
          onChange={handleFilterChange('status')}
        />
        <FilterDropdown
          label='Sort'
          value={filters.sort}
          options={sortOptions}
          onChange={handleFilterChange('sort')}
        />
      </div>

      <DataTable
        rows={data.items}
        columns={columns}
        emptyContent={
          <EmptyState
            title='No orders found'
            description='Try adjusting the search query or status filter.'
          />
        }
      />

      <Pagination
        page={data.meta.page}
        totalPages={data.meta.totalPages}
        onPageChange={handlePageChange}
      />
    </section>
  );
}

export default OrdersPage;
