import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleLogin = (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;

        // Simulate login delay
        const btn = e.target.querySelector('button');
        btn.textContent = 'Signing in...';
        btn.style.opacity = '0.8';

        setTimeout(() => {
            login(email);
            navigate('/');
        }, 800);
    };

    return (
        <div style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&auto=format&fit=crop&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            minHeight: '100vh'
        }}>
            <div style={{ background: 'rgba(15, 23, 42, 0.85)', minHeight: '100vh' }}>
                <div className="container auth-container">
                    <div className="glass-panel auth-card">
                        <h1 className="auth-title">GlobeTrotter</h1>
                        <form onSubmit={handleLogin}>
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-input"
                                    placeholder="user@example.com"
                                    defaultValue="demo@globetrotter.com"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    className="form-input"
                                    defaultValue="password123"
                                    required
                                />
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Sign In</button>
                            <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                Don't have an account? <a href="#" style={{ color: 'var(--text-highlight)' }}>Sign up</a>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
