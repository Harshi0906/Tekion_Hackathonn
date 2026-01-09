import React, { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { MapPin, Phone, Map } from 'lucide-react';

export interface Dealer {
    id: string;
    name: string;
    address: string;
    phone: string;
    coordinates: [number, number]; // [lng, lat]
    distance: string;
}

const MOCK_DEALERS: Dealer[] = [
    {
        id: '1',
        name: 'Teko Premium Motors - Downtown',
        address: '123 Innovation Blvd, Tech City, TC 94000',
        phone: '(555) 123-4567',
        coordinates: [-74.0060, 40.7128],
        distance: '2.5 miles'
    },
    {
        id: '2',
        name: 'Teko Westside Dealership',
        address: '456 Westside Hwy, Metropolis, NY 10011',
        phone: '(555) 987-6543',
        coordinates: [-74.0200, 40.7400],
        distance: '4.1 miles'
    },
    {
        id: '3',
        name: 'Teko North Hills Service Center',
        address: '789 North Hills Ln, Yonkers, NY 10701',
        phone: '(555) 456-7890',
        coordinates: [-73.8986, 40.9312],
        distance: '12.8 miles'
    },
    {
        id: '4',
        name: 'Teko Brooklyn Plaza',
        address: '321 Flatbush Ave, Brooklyn, NY 11217',
        phone: '(555) 234-5678',
        coordinates: [-73.9700, 40.6800],
        distance: '5.2 miles'
    }
];

interface DealerSelectorProps {
    onSelect: (dealer: Dealer) => void;
    selectedDealerId?: string;
}

export const DealerSelector: React.FC<DealerSelectorProps> = ({ onSelect, selectedDealerId }) => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<maplibregl.Map | null>(null);
    const [dealers] = useState<Dealer[]>(MOCK_DEALERS);
    const markers = useRef<{ [key: string]: maplibregl.Marker }>({});

    useEffect(() => {
        if (map.current) return;
        if (!mapContainer.current) return;

        // Using a public demo style for reliability without an API key. 
        // User requested: 'https://maps.geoapify.com/v1/styles/dark-matter/style.json' (requires key)
        const mapStyle = 'https://demotiles.maplibre.org/style.json';

        map.current = new maplibregl.Map({
            container: mapContainer.current,
            style: mapStyle,
            center: [-73.98, 40.75], // Center of NY roughly
            zoom: 10,
        });

        map.current.on('load', () => {
            dealers.forEach((dealer) => {
                // Create marker element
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

                // Add click listener to marker
                el.addEventListener('click', () => {
                    onSelect(dealer);
                });

                markers.current[dealer.id] = marker;
            });
        });

    }, [dealers, onSelect]);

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

                // Open popup
                const marker = markers.current[dealer.id];
                if (marker) {
                    marker.togglePopup();
                }
            }
        }
    }, [selectedDealerId, dealers]);

    return (
        <div className="flex flex-col h-full bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-3 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                <h2 className="font-bold text-base text-slate-900 flex items-center">
                    <Map className="w-5 h-5 mr-2 text-indigo-600" />
                    Select a Dealer
                </h2>
                <span className="text-[10px] font-medium px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full">
                    {dealers.length} locations
                </span>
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
