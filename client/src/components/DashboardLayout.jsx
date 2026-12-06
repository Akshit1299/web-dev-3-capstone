import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const menus = {
  traveller: [
    ['/dashboard', 'Overview'],
    ['/trips', 'My Trips'],
    ['/bookings', 'My Bookings'],
    ['/saved', 'Saved Places'],
    ['/reviews', 'My Reviews'],
    ['/profile', 'Profile'],
  ],
  partner: [
    ['/partner', 'Overview'],
    ['/manage/packages', 'Packages'],
    ['/manage/destinations', 'Destinations'],
    ['/bookings', 'Bookings'],
    ['/reviews', 'Reviews'],
    ['/profile', 'Profile'],
  ],
  admin: [
    ['/admin', 'Reports'],
    ['/admin/users', 'Users'],
    ['/manage/destinations', 'Destinations'],
    ['/manage/packages', 'Packages'],
    ['/bookings', 'Bookings'],
    ['/reviews', 'Reviews'],
    ['/profile', 'Profile'],
  ],
};

export default function DashboardLayout() {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <aside className="sidebar">
        {menus[user.role].map(([to, label]) => (
          <NavLink key={to} to={to} end={to === '/admin'}>{label}</NavLink>
        ))}
      </aside>
      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  );
}
