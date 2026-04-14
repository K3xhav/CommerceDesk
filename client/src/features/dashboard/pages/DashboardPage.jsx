import StatCard from '../../../components/cards/StatCard';
import ErrorState from '../../../components/ui/ErrorState';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import useAsyncData from '../../../hooks/useAsyncData';
import { formatCurrency } from '../../../utils/format';
import RecentOrdersTable from '../components/RecentOrdersTable';
import { getDashboardStats } from '../services/dashboardService';

function DashboardPage() {
  const { data, error, loading, refetch } = useAsyncData(getDashboardStats, []);

  if (loading) {
    return <LoadingSpinner label='Loading dashboard metrics...' />;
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
    <section className='page-grid'>
      <div className='stats-grid'>
        <StatCard
          label='Total products'
          value={data.totalProducts}
          hint='Active catalog items'
        />
        <StatCard
          label='Total orders'
          value={data.totalOrders}
          hint='Tracked order records'
        />
        <StatCard
          label='Total users'
          value={data.totalUsers}
          hint='Admin and customer accounts'
        />
        <StatCard
          label='Revenue summary'
          value={formatCurrency(data.revenueSummary.totalRevenue)}
          hint={`${data.revenueSummary.completedOrders} completed orders`}
        />
      </div>

      <div className='content-grid'>
        <article className='surface-card'>
          <div className='section-heading'>
            <div>
              <h2>Recent orders</h2>
              <p>Latest transactions across the platform.</p>
            </div>
          </div>
          <RecentOrdersTable orders={data.recentOrders} />
        </article>

        <article className='surface-card'>
          <div className='section-heading'>
            <div>
              <h2>Status breakdown</h2>
              <p>Order state distribution for quick operational visibility.</p>
            </div>
          </div>
          <div className='status-list'>
            {data.statusBreakdown.map(item => (
              <div key={item.status} className='status-list__row'>
                <span>{item.status}</span>
                <strong>{item.count}</strong>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

export default DashboardPage;
