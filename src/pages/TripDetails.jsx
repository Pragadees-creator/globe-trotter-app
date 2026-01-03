import { useParams, Link } from 'react-router-dom';
import { useTrips } from '../context/TripContext';
import { formatCurrency } from '../utils/currency';

const TripDetails = () => {
    const { id } = useParams();
    const { getTripById } = useTrips();
    const trip = getTripById(id);

    if (!trip) {
        return (
            <div className="empty-state">
                <h2>Trip Not Found</h2>
                <Link to="/" className="btn btn-primary">Back to Dashboard</Link>
            </div>
        );
    }

    return (
        <>
            <header className="trip-header" style={{ backgroundImage: `url('${trip.image}')`, marginTop: '-6rem', paddingTop: '6rem' }}>
                <div className="trip-header-overlay">
                    <div className="container header-content">
                        <h1>{trip.name}</h1>
                        <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-muted)' }}>
                            <span>📅 {trip.dates}</span>
                            <span>💰 {formatCurrency(trip.budget)}</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container itinerary-grid" style={{ marginTop: '2rem' }}>
                {/* Left: Itinerary */}
                <section>
                    <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2>Itinerary</h2>
                        <button className="btn btn-outline" onClick={() => alert('Demo: Add Activity Modal')}>+ Add Activity</button>
                    </div>

                    <div id="itineraryContent">
                        {/* Mock Day 1 */}
                        <div className="glass-panel day-card">
                            <div className="day-header">
                                <h3>Day 1: Arrival</h3>
                                <span style={{ color: 'var(--text-muted)' }}>Fri, 12 Aug</span>
                            </div>

                            <div className="activity-item">
                                <span className="time-badge">10:00 AM</span>
                                <div>
                                    <h4>Check-in at Hotel</h4>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Grand Plaza Hotel</p>
                                </div>
                            </div>

                            <div className="activity-item">
                                <span className="time-badge">01:00 PM</span>
                                <div>
                                    <h4>Lunch at Local Spot</h4>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Estimated Cost: $50</p>
                                </div>
                            </div>
                        </div>

                        {/* Mock Day 2 */}
                        <div className="glass-panel day-card">
                            <div className="day-header">
                                <h3>Day 2: Exploration</h3>
                                <span style={{ color: 'var(--text-muted)' }}>Sat, 13 Aug</span>
                            </div>

                            <div className="activity-item">
                                <span className="time-badge">09:00 AM</span>
                                <div>
                                    <h4>City Sightseeing Tour</h4>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Bus Pickup</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Gallery Section */}
                    {trip.gallery && trip.gallery.length > 0 && (
                        <div style={{ marginTop: '2rem' }}>
                            <h2 style={{ marginBottom: '1rem' }}>Photo Gallery</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                                {trip.gallery.map((img, index) => (
                                    <div key={index} className="glass-panel" style={{ overflow: 'hidden', height: '150px' }}>
                                        <img
                                            src={img}
                                            alt={`Gallery ${index + 1}`}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                                            onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                                            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </section>

                {/* Right: Budget & Summary */}
                <aside>
                    <div className="glass-panel budget-card" style={{ padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem' }}>Budget Overview</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span>Total Budget</span>
                            <span>{formatCurrency(trip.budget)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <span>Spent</span>
                            <span style={{ color: 'var(--text-highlight)' }}>$0.00</span>
                        </div>

                        <div style={{ height: '10px', background: '#334155', borderRadius: '5px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                            <div style={{ width: '0%', height: '100%', background: 'var(--text-highlight)' }}></div>
                        </div>

                        <h4 style={{ marginBottom: '0.5rem' }}>Cities</h4>
                        <ul style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            {trip.cities.map((city, index) => (
                                <li key={index} style={{ marginBottom: '0.25rem' }}>📍 {city}</li>
                            ))}
                        </ul>
                    </div>
                </aside>
            </main>
        </>
    );
};

export default TripDetails;
