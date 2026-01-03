import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTrips } from '../context/TripContext';

const CreateTrip = () => {
    const { addTrip } = useTrips();
    const navigate = useNavigate();

    const [tripName, setTripName] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [budget, setBudget] = useState('');
    const [destination, setDestination] = useState('');
    const [cityResults, setCityResults] = useState([]);

    const handleSearch = (e) => {
        const val = e.target.value;
        setDestination(val);

        if (val.length < 2) {
            setCityResults([]);
            return;
        }

        // Mock Data
        const cities = [
            'New York', 'Paris', 'London', 'Tokyo', 'Rome', 'Barcelona', 'Dubai', 'Singapore',
            'Amsterdam', 'Berlin', 'Bangkok', 'Sydney', 'Prague', 'Istanbul', 'Hong Kong',
            'Seoul', 'Los Angeles', 'San Francisco', 'Rio de Janeiro', 'Cape Town',
            'Mumbai', 'Toronto', 'Vancouver', 'Mexico City', 'Cairo'
        ];
        const matches = cities.filter(c => c.toLowerCase().includes(val.toLowerCase()));
        setCityResults(matches);
    };

    const selectCity = (city) => {
        setDestination(city);
        setCityResults([]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newTrip = {
            id: Date.now().toString(),
            name: tripName,
            dates: `${startDate} - ${endDate}`,
            budget: Number(budget),
            image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&auto=format&fit=crop&q=60', // Default placeholder
            cities: [destination]
        };

        addTrip(newTrip);
        navigate('/');
    };

    return (
        <div className="glass-panel form-container">
            <div className="page-header">
                <h2>Plan a New Journey</h2>
                <p style={{ color: 'var(--text-muted)' }}>Start by giving your trip a name and date.</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Trip Name</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="e.g., Summer in Rome"
                        required
                        value={tripName}
                        onChange={(e) => setTripName(e.target.value)}
                    />
                </div>

                <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label className="form-label">Start Date</label>
                        <input
                            type="date"
                            className="form-input"
                            required
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="form-label">End Date</label>
                        <input
                            type="date"
                            className="form-input"
                            required
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">Budget (USD)</label>
                    <input
                        type="number"
                        className="form-input"
                        placeholder="2000"
                        min="0"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                    />
                </div>

                <div className="form-group" style={{ position: 'relative' }}>
                    <label className="form-label">Main Destination (City)</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Type to search..."
                        autoComplete="off"
                        value={destination}
                        onChange={handleSearch}
                    />
                    {cityResults.length > 0 && (
                        <div className="city-results show">
                            {cityResults.map(city => (
                                <div key={city} className="city-item" onClick={() => selectCity(city)}>
                                    {city}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Create Trip</button>
            </form>
        </div>
    );
};

export default CreateTrip;
