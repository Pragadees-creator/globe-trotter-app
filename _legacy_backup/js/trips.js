const TripManager = {
    getAllTrips: () => {
        const trips = localStorage.getItem('gt_trips');
        if (!trips) {
            // Return some default mock data for the first run
            const mockData = [
                {
                    id: '1',
                    name: 'Summer in Tokyo',
                    dates: 'Aug 12 - Aug 20, 2024',
                    budget: 3500,
                    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
                    cities: ['Tokyo', 'Kyoto']
                },
                {
                    id: '2',
                    name: 'Paris Weekend',
                    dates: 'Sep 05 - Sep 08, 2024',
                    budget: 1200,
                    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
                    cities: ['Paris']
                }
            ];
            localStorage.setItem('gt_trips', JSON.stringify(mockData));
            return mockData;
        }
        return JSON.parse(trips);
    },

    saveTrip: (trip) => {
        const trips = TripManager.getAllTrips();
        trips.push(trip);
        localStorage.setItem('gt_trips', JSON.stringify(trips));
    },

    getTripById: (id) => {
        const trips = TripManager.getAllTrips();
        return trips.find(t => t.id === id);
    },

    renderTrips: (containerId) => {
        const container = document.getElementById(containerId);
        const trips = TripManager.getAllTrips();

        if (trips.length === 0) {
            container.innerHTML = `
                <div class="glass-panel empty-state" style="grid-column: 1/-1;">
                    <p>No trips planned yet. Start your journey today!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = trips.map(trip => `
            <a href="trip-details.html?id=${trip.id}" class="glass-panel trip-card">
                <div class="card-image" style="background-image: url('${trip.image}')"></div>
                <div class="card-content">
                    <h3 class="card-title">${trip.name}</h3>
                    <div class="card-meta">
                        <span>📅 ${trip.dates}</span>
                    </div>
                    <div class="card-meta">
                        <span>💰 ${formatCurrency(trip.budget)}</span>
                        <span>📍 ${trip.cities.length} Stops</span>
                    </div>
                </div>
            </a>
        `).join('');
    }
};
