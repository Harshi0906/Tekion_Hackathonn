import React, { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { MapPin, Phone, Map, Navigation } from 'lucide-react';
import { dealershipApi } from '../services/dealershipApi';
import { Dealership } from '../types/dealership.types';
import { userApi } from '../services/userApi';

export interface Dealer {
    id: string;
    name: string;
    address: string;
    phone: string;
    coordinates: [number, number]; // [lng, lat]
    distance: string;
}

const DEFAULT_CENTER: [number, number] = [-73.98, 40.75]; // NY

interface DealerSelectorProps {
    onSelect: (dealer: Dealer) => void;
    selectedDealerId?: string;
}

export const DealerSelector: React.FC<DealerSelectorProps> = ({ onSelect, selectedDealerId }) => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<maplibregl.Map | null>(null);
    const [dealers, setDealers] = useState<Dealer[]>([]);
    const markers = useRef<{ [key: string]: maplibregl.Marker }>({});
    const [isLocating, setIsLocating] = useState(false);

    // Calculate distance between two points (Haversine formula)
    const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): string => {
        const R = 3959; // Radius of Earth in miles
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distance = R * c;
        return `${distance.toFixed(1)} miles`;
    };

    const mapDealershipToDealer = (dealership: Dealership, userLat?: number, userLng?: number): Dealer => {
        let distance = 'Unknown distance';
        if (userLat !== undefined && userLng !== undefined) {
            distance = calculateDistance(userLat, userLng, dealership.latitude, dealership.longitude);
        }

        return {
            id: dealership.id,
            name: dealership.dealershipName || dealership.name,
            address: dealership.address,
            phone: dealership.phoneNumber || 'N/A',
            coordinates: [dealership.longitude, dealership.latitude],
            distance: distance
        };
    };

    const fetchAllDealerships = async () => {
        try {
            // Use the new for-me endpoint which handles grid-based filtering
            console.log("Fetching dealerships using grid-based search (±5 cells)");
            const data = await dealershipApi.getDealershipsForCurrentUser(5);

            // Fetch user location to calculate distances
            let userLat: number | undefined;
            let userLng: number | undefined;
            try {
                const user = await userApi.getCurrentUser();
                userLat = user.latitude;
                userLng = user.longitude;
            } catch (error) {
                console.error("Error fetching user location:", error);
            }

            // Map dealers with distance calculation
            const mappedDealers = data.map(d => mapDealershipToDealer(d, userLat, userLng));
            setDealers(mappedDealers);

            // Center map on first dealer if available
            if (data.length > 0 && map.current) {
                const first = data[0];
                map.current.flyTo({
                    center: [first.longitude, first.latitude],
                    zoom: 10
                });
            }
        } catch (error) {
            console.error("Error fetching dealerships:", error);
        }
    };

    const handleGetUserLocation = () => {
        if (!navigator.geolocation) return;

        setIsLocating(true);
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;

                try {
                    // Fetch nearby dealerships from backend
                    const nearbyData = await dealershipApi.getNearbyDealerships(latitude, longitude, 50); // 50km radius

                    const mappedDealers = nearbyData.map(d => mapDealershipToDealer(d, latitude, longitude));
                    setDealers(mappedDealers);

                    // If no dealers found, silently fall back to grid-based search
                    if (mappedDealers.length === 0) {
                        fetchAllDealerships();
                    }
                } catch (error) {
                    console.error("Error fetching nearby dealerships:", error);
                    // Fallback to grid-based search
                    fetchAllDealerships();
                }

                // Fly map to user
                if (map.current) {
                    map.current.flyTo({
                        center: [longitude, latitude],
                        zoom: 11
                    });

                    // Add user location marker
                    new maplibregl.Marker({ color: '#4F46E5' })
                        .setLngLat([longitude, latitude])
                        .setPopup(new maplibregl.Popup().setHTML('<div class="px-2 py-1 font-bold text-xs">You are here</div>'))
                        .addTo(map.current);
                }
                setIsLocating(false);
            },
            (error) => {
                console.error("Error getting location", error);
                setIsLocating(false);
                // Silently fail - user can try again with the button
            }
        );
    };

    useEffect(() => {
        // Initialize with dealerships using grid-based search
        fetchAllDealerships();
    }, []);

    useEffect(() => {
        if (map.current) return;
        if (!mapContainer.current) return;

        // Satellite style using ESRI World Imagery (free/public)
        const mapStyle = {
            "version": 8,
            "sources": {
                "satellite": {
                    "type": "raster",
                    "tiles": [
                        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                    ],
                    "tileSize": 256,
                    "attribution": "&copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
                }
            },
            "layers": [
                {
                    "id": "satellite",
                    "type": "raster",
                    "source": "satellite",
                    "minzoom": 0,
                    "maxzoom": 22
                }
            ]
        };

        map.current = new maplibregl.Map({
            container: mapContainer.current,
            style: mapStyle as any, // Cast to any to avoid strict type checks on inline style objects if needed
            center: DEFAULT_CENTER,
            zoom: 3, // Zoomed out initially
        });

        // Load markers when map loads OR when dealers change
        map.current.on('load', () => {
            updateMarkers();
        });

    }, []);

    // Effect to update markers when dealers state changes
    useEffect(() => {
        if (!map.current) return;
        updateMarkers();
    }, [dealers]);

    const updateMarkers = () => {
        if (!map.current) return;

        // Clear existing markers
        Object.values(markers.current).forEach(marker => marker.remove());
        markers.current = {};

        dealers.forEach((dealer) => {
            const el = document.createElement('div');
            el.className = 'w-8 h-8 bg-indigo-600 rounded-full border-2 border-white cursor-pointer shadow-lg transform transition-transform hover:scale-110';
            el.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="m-auto mt-1"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';

            const marker = new maplibregl.Marker({ element: el })
                .setLngLat(dealer.coordinates)
                .addTo(map.current!)
                .setPopup(new maplibregl.Popup({ offset: 25, closeButton: false }).setHTML(`
                    <div class="px-2 py-1">
                      <h3 class="font-bold text-sm">${dealer.name}</h3>
                      <p class="text-xs text-slate-500">${dealer.distance}</p>
                    </div>
                  `));

            el.addEventListener('click', () => {
                onSelect(dealer);
            });

            markers.current[dealer.id] = marker;
        });
    };

    // Fly to selected dealer
    useEffect(() => {
        if (selectedDealerId && map.current) {
            const dealer = dealers.find(d => d.id === selectedDealerId);
            if (dealer) {
                map.current.flyTo({
                    center: dealer.coordinates,
                    zoom: 13,
                    essential: true
                });

                const marker = markers.current[dealer.id];
                if (marker) {
                    marker.togglePopup();
                }
            }
        }
    }, [selectedDealerId, dealers]);

    return (
        <div className="flex flex-col h-full bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="px-2 py-1 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                <div>
                    <h2 className="font-bold text-base text-slate-900 flex items-center">
                        <Map className="w-5 h-5 mr-2 text-indigo-600" />
                        Select a Dealer
                    </h2>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                        Showing dealers near your location
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={handleGetUserLocation}
                        className={`p-1 rounded-full hover:bg-slate-200 transition-colors ${isLocating ? 'animate-spin' : ''}`}
                        title="Use my location"
                    >
                        <Navigation className="w-4 h-4 text-indigo-600" />
                    </button>
                    <span className="text-[10px] font-medium px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full">
                        {dealers.length} nearby
                    </span>
                </div>
            </div>

            {/* Map Section */}
            <div className="h-48 sticky top-0 bg-slate-100 relative">
                <div ref={mapContainer} className="absolute inset-0" />
            </div>

            {/* List Section */}
            <div className="flex-1 overflow-y-auto p-2 space-y-2 bg-white max-h-[400px]">
                {dealers.map((dealer) => (
                    <div
                        key={dealer.id}
                        onClick={() => onSelect(dealer)}
                        className={`p-3 rounded-lg border transition-all cursor-pointer group ${selectedDealerId === dealer.id
                            ? 'border-indigo-600 bg-indigo-50 shadow-md ring-1 ring-indigo-600'
                            : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                            }`}
                    >
                        <div className="flex justify-between items-start mb-1">
                            <h3 className={`font-bold text-sm ${selectedDealerId === dealer.id ? 'text-indigo-900' : 'text-slate-800'}`}>
                                {dealer.name}
                            </h3>
                            {selectedDealerId === dealer.id && (
                                <div className="w-2 h-2 rounded-full bg-indigo-600 mt-1"></div>
                            )}
                        </div>

                        <div className="flex items-start text-xs text-slate-500 mb-2">
                            <MapPin className="w-3.5 h-3.5 mr-1 mt-0.5 flex-shrink-0" />
                            <span>{dealer.address}</span>
                        </div>

                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100/50">
                            <div className="flex items-center text-xs text-slate-500">
                                <Phone className="w-3 h-3 mr-1" />
                                {dealer.phone}
                            </div>
                            <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-full">
                                {dealer.distance}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
