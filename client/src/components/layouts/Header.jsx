import { useLocation } from 'react-router-dom';

const headings = {
  '/': {
    title: 'Commerce overview',
    subtitle: 'Track revenue, orders, and customer activity from one place.'
  },
  '/products': {
    title: 'Product management',
    subtitle: 'Create, update, and monitor product inventory with clean workflows.'
  },
  '/orders': {
    title: 'Order operations',
    subtitle: 'Review status changes, fulfillment progress, and transaction history.'
  },
  '/users': {
    title: 'User directory',
    subtitle: 'Search accounts, review roles, and keep customer data organized.'
  }
};

function Header() {
  const location = useLocation();
  const match =
    Object.entries(headings).find(([path]) =>
      path === '/' ? location.pathname === path : location.pathname.startsWith(path)
    )?.[1] ?? headings['/'];

  return (
    <header className='topbar'>
      <div>
        <p className='eyebrow'>CommerceDesk</p>
        <h1 className='topbar__title'>{match.title}</h1>
        <p className='topbar__subtitle'>{match.subtitle}</p>
      </div>
      <div className='topbar__meta'>
        <span className='topbar__badge'>Modern admin workspace</span>
      </div>
    </header>
  );
}

export default Header;
