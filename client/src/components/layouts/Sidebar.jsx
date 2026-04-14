import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Dashboard', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Orders', to: '/orders' },
  { label: 'Users', to: '/users' }
];

function Sidebar() {
  return (
    <aside className='sidebar'>
      <div className='sidebar__brand'>
        <span className='sidebar__logo'>CD</span>
        <div>
          <strong>CommerceDesk</strong>
          <p>Admin workspace</p>
        </div>
      </div>

      <nav className='sidebar__nav' aria-label='Primary navigation'>
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`.trim()
            }
            end={item.to === '/'}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
