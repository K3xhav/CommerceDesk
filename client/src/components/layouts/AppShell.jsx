import Header from './Header';
import Sidebar from './Sidebar';

function AppShell({ children }) {
  return (
    <div className='app-shell'>
      <Sidebar />
      <div className='app-shell__content'>
        <Header />
        <main className='page-container'>{children}</main>
      </div>
    </div>
  );
}

export default AppShell;
