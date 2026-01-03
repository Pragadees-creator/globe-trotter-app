import { Link } from 'react-router-dom';
import { useTrips } from '../context/TripContext';
import { formatCurrency } from '../utils/currency';
import { useState } from 'react';

const Dashboard = () => {
    const { trips, loading } = useTrips();
    const [searchQuery, setSearchQuery] = useState('');

    if (loading) return <div>Loading...</div>;

    const filteredTrips = trips.filter(trip =>
        trip.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trip.cities.some(city => city.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div>
            <div className="hero">
                <h1>Global<br />Adventures</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
                    Your personal travel board. Plan, track, and relive your journeys around the world.
                </p>
            </div>

            <div className="container" style={{ marginBottom: '2rem' }}>
                <input
                    type="text"
                    placeholder="Search destinations or trips..."
                    className="form-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ maxWidth: '400px', margin: '0 auto', display: 'block' }}
                />
            </div>

            <div className="trips-grid">
                {/* Create New Trip Card */}
                <Link to="/create-trip" className="trip-card glass-panel" style={{ justifyContent: 'center', alignItems: 'center', minHeight: '300px', borderStyle: 'dashed' }}>
                    <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>+</div>
                        <div>Plan New Trip</div>
                    </div>
                </Link>

                {/* Existing Trips */}
                {filteredTrips.map(trip => (
                    <Link to={`/trip/${trip.id}`} key={trip.id} className="trip-card glass-panel">
                        <div className="card-image" style={{ backgroundImage: `url(${trip.image})` }}></div>
                        <div className="card-content">
                            <h3 className="card-title">{trip.name}</h3>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                {trip.cities.map(city => (
                                    <span key={city} style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                                        {city}
                                    </span>
                                ))}
                            </div>
                            <div className="card-meta">
                                <span>{trip.dates}</span>
                                <span>{formatCurrency(trip.budget)}</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {filteredTrips.length === 0 && (
                <div style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-muted)' }}>
                    No trips found matching "{searchQuery}"
                </div>
            )}
        </div>
    );
};

export default Dashboard;
