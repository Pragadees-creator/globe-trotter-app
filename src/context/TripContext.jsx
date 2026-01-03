import { createContext, useState, useEffect, useContext } from 'react';

const TripContext = createContext();

export const useTrips = () => useContext(TripContext);

export const TripProvider = ({ children }) => {
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadTrips = () => {
            const storedTrips = localStorage.getItem('gt_trips_v5');
            if (!storedTrips) {
                // Default mock data
                const mockData = [
                    {
                        id: '1',
                        name: 'Summer in Tokyo',
                        dates: 'Aug 12 - Aug 20, 2026',
                        budget: 280000,
                        image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
                        cities: ['Tokyo', 'Kyoto']
                    },
                    {
                        id: '2',
                        name: 'Paris Weekend',
                        dates: 'Sep 05 - Sep 08, 2026',
                        budget: 95000,
                        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
                        cities: ['Paris']
                    },
                    {
                        id: '3',
                        name: 'Swiss Alps Adventure',
                        dates: 'Dec 15 - Dec 22, 2026',
                        budget: 360000,
                        image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=600&auto=format&fit=crop&q=60',
                        cities: ['Zurich', 'Interlaken', 'Zermatt']
                    },
                    {
                        id: '4',
                        name: 'Bali Retreat',
                        dates: 'Jan 10 - Jan 20, 2026',
                        budget: 150000,
                        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop&q=60',
                        cities: ['Ubud', 'Canggu']
                    },
                    {
                        id: '5',
                        name: 'Santorini Sunset',
                        dates: 'May 15 - May 22, 2026',
                        budget: 220000,
                        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&auto=format&fit=crop&q=60',
                        cities: ['Oia', 'Fira']
                    },
                    {
                        id: '6',
                        name: 'Iceland Northern Lights',
                        dates: 'Nov 10 - Nov 17, 2026',
                        budget: 310000,
                        image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=600&auto=format&fit=crop&q=60',
                        cities: ['Reykjavik', 'Vik']
                    },
                    {
                        id: '7',
                        name: 'Maui Beach Getaway',
                        dates: 'Jun 01 - Jun 10, 2026',
                        budget: 420000,
                        image: 'https://images.unsplash.com/photo-1542259659-4809dbf333a6?w=600&auto=format&fit=crop&q=60',
                        cities: ['Lahaina', 'Hana']
                    },
                    {
                        id: '8',
                        name: 'London Calling',
                        dates: 'Oct 05 - Oct 12, 2026',
                        budget: 200000,
                        image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&auto=format&fit=crop&q=60',
                        cities: ['London'],
                        gallery: [
                            'https://images.unsplash.com/photo-1529655683826-ece725057bec?w=600&auto=format&fit=crop&q=60', // Phone booth
                            'https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=600&auto=format&fit=crop&q=60', // Big Ben
                            'https://images.unsplash.com/photo-1520986606214-8b456906c813?w=600&auto=format&fit=crop&q=60'  // Tower Bridge
                        ]
                    },
                    {
                        id: '9',
                        name: 'Wonders of China',
                        dates: 'Apr 10 - Apr 22, 2026',
                        budget: 280000,
                        image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=600&auto=format&fit=crop&q=60',
                        cities: ['Beijing', 'Shanghai'],
                        gallery: [
                            'https://images.unsplash.com/photo-1543097692-fa13c6cd8595?w=600&auto=format&fit=crop&q=60', // Great Wall
                            'https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?w=600&auto=format&fit=crop&q=60', // Shanghai Tower
                            'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&auto=format&fit=crop&q=60'  // Forbidden City
                        ]
                    }
                ];
                localStorage.setItem('gt_trips_v5', JSON.stringify(mockData));
                setTrips(mockData);
            } else {
                setTrips(JSON.parse(storedTrips));
            }
            setLoading(false);
        };

        loadTrips();
    }, []);

    const addTrip = (trip) => {
        const updatedTrips = [...trips, trip];
        setTrips(updatedTrips);
        localStorage.setItem('gt_trips_v5', JSON.stringify(updatedTrips));
    };

    const getTripById = (id) => {
        return trips.find(t => t.id === id);
    };

    return (
        <TripContext.Provider value={{ trips, loading, addTrip, getTripById }}>
            {children}
        </TripContext.Provider>
    );
};
