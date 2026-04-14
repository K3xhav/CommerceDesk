import { Link, useParams } from 'react-router-dom';
import EmptyState from '../../../components/ui/EmptyState';
import ErrorState from '../../../components/ui/ErrorState';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import StatusBadge from '../../../components/ui/StatusBadge';
import useAsyncData from '../../../hooks/useAsyncData';
import { formatCurrency, formatDate } from '../../../utils/format';
import { getOrderById } from '../services/ordersService';

function OrderDetailsPage() {
  const { id } = useParams();
  const { data, error, loading, refetch } = useAsyncData(
    () => getOrderById(id),
    [id]
  );

  if (loading) {
    return <LoadingSpinner label='Loading order details...' />;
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

  if (!data) {
    return (
      <EmptyState
        title='Order not found'
        description='The requested order could not be located.'
        action={
          <Link className='button' to='/orders'>
            Back to orders
          </Link>
        }
      />
    );
  }

  return (
    <section className='details-layout'>
      <article className='surface-card'>
        <div className='section-heading'>
          <div>
            <h2>Order {data.id}</h2>
            <p>Placed on {formatDate(data.createdAt)}</p>
          </div>
          <StatusBadge status={data.status} />
        </div>

        <div className='detail-grid'>
          <div>
            <span className='detail-label'>Customer</span>
            <strong>{data.customerName}</strong>
          </div>
          <div>
            <span className='detail-label'>Email</span>
            <strong>{data.customerEmail}</strong>
          </div>
          <div>
            <span className='detail-label'>Total</span>
            <strong>{formatCurrency(data.total)}</strong>
          </div>
          <div>
            <span className='detail-label'>Items</span>
            <strong>{data.items.length}</strong>
          </div>
        </div>
      </article>

      <article className='surface-card'>
        <div className='section-heading'>
          <div>
            <h2>Line items</h2>
            <p>Snapshot of purchased products and quantities.</p>
          </div>
        </div>
        <div className='line-items'>
          {data.items.map(item => (
            <div key={item.id} className='line-items__row'>
              <div>
                <strong>{item.productName}</strong>
                <p>Quantity: {item.quantity}</p>
              </div>
              <strong>{formatCurrency(item.price * item.quantity)}</strong>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

export default OrderDetailsPage;
