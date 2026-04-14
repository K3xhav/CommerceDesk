import { useState } from 'react';
import DataTable from '../../../components/tables/DataTable';
import EmptyState from '../../../components/ui/EmptyState';
import ErrorState from '../../../components/ui/ErrorState';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import Pagination from '../../../components/ui/Pagination';
import SearchInput from '../../../components/ui/SearchInput';
import useAsyncData from '../../../hooks/useAsyncData';
import { formatDate } from '../../../utils/format';
import { getUsers } from '../services/usersService';

function UsersPage() {
  const [filters, setFilters] = useState({
    search: '',
    page: 1
  });

  const { data, error, loading, refetch } = useAsyncData(
    () => getUsers(filters),
    [filters]
  );

  const handleSearchChange = event => {
    setFilters({ search: event.target.value, page: 1 });
  };

  if (loading) {
    return <LoadingSpinner label='Loading users...' />;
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
          <h2>Users</h2>
          <p>Review account roles, search records, and manage visibility.</p>
        </div>
      </div>

      <div className='toolbar'>
        <SearchInput
          value={filters.search}
          onChange={handleSearchChange}
          placeholder='Search by name or email'
        />
      </div>

      <DataTable
        rows={data.items}
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'email', label: 'Email' },
          { key: 'role', label: 'Role' },
          {
            key: 'createdAt',
            label: 'Joined',
            render: user => formatDate(user.createdAt)
          }
        ]}
        emptyContent={
          <EmptyState
            title='No users found'
            description='Try refining the search query to find a matching user.'
          />
        }
      />

      <Pagination
        page={data.meta.page}
        totalPages={data.meta.totalPages}
        onPageChange={page => setFilters(current => ({ ...current, page }))}
      />
    </section>
  );
}

export default UsersPage;
