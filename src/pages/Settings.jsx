import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Sun, Moon, Bell, Shield, Smartphone } from 'lucide-react';
import { useState } from 'react';

const Settings = () => {
    const { isDarkMode, toggleTheme } = useTheme();
    const { user } = useAuth();
    const [notifications, setNotifications] = useState(true);

    return (
        <div style={{ paddingBottom: '2rem' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Settings</h1>

            <div style={{ display: 'grid', gap: '2rem', maxWidth: '800px' }}>

                {/* Appearance Section */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Sun size={20} /> Appearance
                    </h2>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ fontWeight: '500' }}>Theme Preference</div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                Choose between light and dark mode
                            </div>
                        </div>
                        <button
                            onClick={toggleTheme}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.5rem 1rem',
                                borderRadius: '99px',
                                border: '1px solid var(--border-glass)',
                                background: 'var(--bg-input)',
                                color: 'var(--text-main)',
                                cursor: 'pointer'
                            }}
                        >
                            {isDarkMode ? <><Moon size={16} /> Dark Mode</> : <><Sun size={16} /> Light Mode</>}
                        </button>
                    </div>
                </div>

                {/* Notifications Section */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Bell size={20} /> Notifications
                    </h2>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div>
                            <div style={{ fontWeight: '500' }}>Push Notifications</div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                Receive updates about your trips
                            </div>
                        </div>
                        <div
                            onClick={() => setNotifications(!notifications)}
                            style={{
                                width: '48px',
                                height: '24px',
                                background: notifications ? 'var(--primary-color)' : 'var(--border-glass)',
                                borderRadius: '99px',
                                position: 'relative',
                                cursor: 'pointer',
                                transition: '0.2s'
                            }}
                        >
                            <div style={{
                                width: '20px',
                                height: '20px',
                                background: 'white',
                                borderRadius: '50%',
                                position: 'absolute',
                                top: '2px',
                                left: notifications ? '26px' : '2px',
                                transition: '0.2s'
                            }} />
                        </div>
                    </div>
                </div>

                {/* Account Section */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Shield size={20} /> Account
                    </h2>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Email Address</div>
                        <div style={{ fontSize: '1.1rem' }}>{user?.email || 'user@example.com'}</div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '0.75rem', color: '#ef4444' }}>
                        <Smartphone size={20} />
                        <div>
                            <div style={{ fontWeight: '600' }}>Signed in on this device</div>
                            <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>Windows PC • Chrome</div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Settings;
