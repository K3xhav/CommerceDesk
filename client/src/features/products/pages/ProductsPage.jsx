import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import DataTable from '../../../components/tables/DataTable';
import EmptyState from '../../../components/ui/EmptyState';
import ErrorState from '../../../components/ui/ErrorState';
import FilterDropdown from '../../../components/ui/FilterDropdown';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import Pagination from '../../../components/ui/Pagination';
import SearchInput from '../../../components/ui/SearchInput';
import useAsyncData from '../../../hooks/useAsyncData';
import { formatCurrency, formatDate } from '../../../utils/format';
import {
  deleteProduct,
  getProducts
} from '../services/productsService';

const categoryOptions = [
  { label: 'All categories', value: '' },
  { label: 'Electronics', value: 'Electronics' },
  { label: 'Home', value: 'Home' },
  { label: 'Accessories', value: 'Accessories' },
  { label: 'Office', value: 'Office' }
];

function ProductsPage() {
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    page: 1
  });

  const { data, error, loading, setData, refetch } = useAsyncData(
    () => getProducts(filters),
    [filters]
  );

  const handleFilterChange = key => event => {
    const value = event.target.value;
    setFilters(current => ({ ...current, [key]: value, page: 1 }));
  };

  const handlePageChange = page => {
    setFilters(current => ({ ...current, page }));
  };

  const handleDelete = async productId => {
    const confirmed = window.confirm(
      'Delete this product from the CommerceDesk catalog?'
    );

    if (!confirmed) return;

    await deleteProduct(productId);
    setData(current => ({
      ...current,
      items: current.items.filter(product => product.id !== productId)
    }));
  };

  const columns = useMemo(
    () => [
      { key: 'name', label: 'Product' },
      { key: 'category', label: 'Category' },
      {
        key: 'price',
        label: 'Price',
        render: product => formatCurrency(product.price)
      },
      { key: 'stock', label: 'Stock' },
      {
        key: 'createdAt',
        label: 'Created',
        render: product => formatDate(product.createdAt)
      },
      {
        key: 'actions',
        label: 'Actions',
        render: product => (
          <div className='table-actions'>
            <Link
              className='button button--ghost'
              to={`/products/${product.id}/edit`}
            >
              Edit
            </Link>
            <button
              className='button button--ghost'
              type='button'
              onClick={() => handleDelete(product.id)}
            >
              Delete
            </button>
          </div>
        )
      }
    ],
    []
  );

  if (loading) {
    return <LoadingSpinner label='Loading products...' />;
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
          <h2>Products</h2>
          <p>Search inventory, manage categories, and keep product data tidy.</p>
        </div>
        <Link className='button' to='/products/new'>
          New product
        </Link>
      </div>

      <div className='toolbar'>
        <SearchInput
          value={filters.search}
          onChange={handleFilterChange('search')}
          placeholder='Search by product name'
        />
        <FilterDropdown
          label='Category'
          value={filters.category}
          options={categoryOptions}
          onChange={handleFilterChange('category')}
        />
      </div>

      <DataTable
        rows={data.items}
        columns={columns}
        emptyContent={
          <EmptyState
            title='No products found'
            description='Try another search term or clear the category filter.'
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

export default ProductsPage;
