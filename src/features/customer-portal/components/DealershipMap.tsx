import { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Dealership } from '../types/dealership.types';

interface DealershipMapProps {
    dealerships: Dealership[];
    selectedDealership?: Dealership | null;
    onDealershipSelect?: (dealership: Dealership) => void;
}

export const DealershipMap = ({
    dealerships,
    selectedDealership,
    onDealershipSelect
}: DealershipMapProps) => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<maplibregl.Map | null>(null);
    const markers = useRef<{ [key: string]: maplibregl.Marker }>({});

    // Default center (Chennai, India)
    const DEFAULT_CENTER: [number, number] = [80.2707, 13.0827]; // [lng, lat]

    useEffect(() => {
        if (map.current) return;

        if (mapContainer.current) {
            map.current = new maplibregl.Map({
                container: mapContainer.current,
                style: 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json',
                center: DEFAULT_CENTER,
                zoom: 10
            });

            map.current.addControl(new maplibregl.NavigationControl(), 'top-right');
        }

        return () => {
            if (map.current) {
                map.current.remove();
                map.current = null;
            }
        };
    }, []);

    // Update markers when dealerships change
    useEffect(() => {
        if (!map.current) return;

        const mapInstance = map.current; // Store in local variable for type narrowing

        // Clear existing markers
        Object.values(markers.current).forEach(marker => marker.remove());
        markers.current = {};

        // Add new markers
        dealerships.forEach((dealership) => {
            const el = document.createElement('div');
            el.className = 'dealer-marker';
            el.style.width = '32px';
            el.style.height = '32px';
            el.style.cursor = 'pointer';
            el.innerHTML = `
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" 
                          fill="${selectedDealership?.id === dealership.id ? '#4F46E5' : '#6366F1'}" 
                          stroke="white" 
                          stroke-width="1"/>
                </svg>
            `;

            const marker = new maplibregl.Marker({ element: el })
                .setLngLat([dealership.longitude, dealership.latitude])
                .setPopup(
                    new maplibregl.Popup({ offset: 25 }).setHTML(`
                        <div class="p-3 min-w-[250px]">
                            <h3 class="font-bold text-base text-slate-900 mb-2">
                                ${dealership.dealershipName || dealership.name}
                            </h3>
                            ${dealership.brand ? `
                                <div class="mb-2">
                                    <span class="inline-block px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded">
                                        ${dealership.brand}
                                    </span>
                                </div>
                            ` : ''}
                            ${dealership.suburb ? `
                                <p class="text-sm text-slate-600 mb-2 font-medium">${dealership.suburb}</p>
                            ` : ''}
                            <p class="text-sm text-slate-700 mb-2">${dealership.address}</p>
                            ${dealership.phoneNumber ? `
                                <p class="text-sm text-slate-600 mb-1">
                                    📞 <a href="tel:${dealership.phoneNumber}" class="text-indigo-600 hover:underline">${dealership.phoneNumber}</a>
                                </p>
                            ` : ''}
                            ${dealership.email ? `
                                <p class="text-sm text-slate-600">
                                    ✉️ <a href="mailto:${dealership.email}" class="text-indigo-600 hover:underline">${dealership.email}</a>
                                </p>
                            ` : ''}
                            ${dealership.distance != null ? `
                                <p class="text-sm text-emerald-600 font-medium mt-2">
                                    📍 ${dealership.distance.toFixed(1)} km away
                                </p>
                            ` : ''}
                        </div>
                    `)
                )
                .addTo(mapInstance);

            el.addEventListener('click', () => {
                if (onDealershipSelect) {
                    onDealershipSelect(dealership);
                }
            });

            markers.current[dealership.id] = marker;
        });

        // Fit bounds to show all dealers
        if (dealerships.length > 0) {
            const bounds = new maplibregl.LngLatBounds();
            dealerships.forEach(d => {
                bounds.extend([d.longitude, d.latitude]);
            });
            mapInstance.fitBounds(bounds, { padding: 50 });
        }
    }, [dealerships, selectedDealership, onDealershipSelect]);

    // Handle selected dealership
    useEffect(() => {
        if (selectedDealership && map.current) {
            map.current.flyTo({
                center: [selectedDealership.longitude, selectedDealership.latitude],
                zoom: 14,
                duration: 1000
            });

            // Open popup for selected marker
            const marker = markers.current[selectedDealership.id];
            if (marker) {
                marker.togglePopup();
            }
        }
    }, [selectedDealership]);

    return (
        <div
            ref={mapContainer}
            className="h-full w-full rounded-xl overflow-hidden shadow-lg border-2 border-slate-200"
        />
    );
};
