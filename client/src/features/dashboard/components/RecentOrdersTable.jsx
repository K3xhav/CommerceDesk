import { Link } from 'react-router-dom';
import DataTable from '../../../components/tables/DataTable';
import EmptyState from '../../../components/ui/EmptyState';
import StatusBadge from '../../../components/ui/StatusBadge';
import { formatCurrency, formatDate } from '../../../utils/format';

function RecentOrdersTable({ orders }) {
  return (
    <DataTable
      rows={orders}
      columns={[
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
          label: 'Placed',
          render: order => formatDate(order.createdAt)
        }
      ]}
      emptyContent={
        <EmptyState
          title='No recent orders'
          description='Recent activity will appear here once new orders are created.'
        />
      }
    />
  );
}

export default RecentOrdersTable;
