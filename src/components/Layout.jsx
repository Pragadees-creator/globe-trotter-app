import { Outlet } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Sun, Moon, Search, Bell, User } from 'lucide-react';
import Sidebar from './Sidebar';

const Layout = () => {
    const { isDarkMode, toggleTheme } = useTheme();
    const { user } = useAuth();

    return (
        <div className="app-layout">
            <Sidebar />

            <main className="main-content">
                <header className="top-header glass-panel">
                    <div className="search-bar">
                        <Search size={18} className="search-icon" />
                        <input type="text" placeholder="Search anything..." className="header-search-input" />
                    </div>

                    <div className="header-actions">
                        <button onClick={toggleTheme} className="icon-btn">
                            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <button className="icon-btn">
                            <Bell size={20} />
                        </button>
                        <div className="user-profile">
                            <div className="avatar">
                                <User size={20} />
                            </div>
                            <span className="username">{user?.name || 'Traveler'}</span>
                        </div>
                    </div>
                </header>

                <div className="content-area">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
