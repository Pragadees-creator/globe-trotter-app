import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map, Heart, Settings, LogOut, HelpCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { logout } = useAuth();

    return (
        <aside className="sidebar glass-panel">
            <div className="sidebar-header">
                <div className="logo-icon">GT</div>
                <div className="logo-text">GlobeTrotter</div>
            </div>

            <nav className="sidebar-nav">
                <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>
                <NavLink to="/create-trip" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <Map size={20} />
                    <span>Plan Trip</span>
                </NavLink>
                <div className="nav-item disabled" style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                    <Heart size={20} />
                    <span>Favorites</span>
                </div>
                <NavLink to="/settings" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <Settings size={20} />
                    <span>Settings</span>
                </NavLink>
                <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                    <HelpCircle size={20} />
                    <span>Contact Support</span>
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <button onClick={logout} className="nav-item logout-btn">
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
