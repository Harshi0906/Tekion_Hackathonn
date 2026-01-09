import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Dealership } from '../types/dealership.types';
import { MapPin, Phone, Mail } from 'lucide-react';

// Fix for default marker icons in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface DealershipMapProps {
    dealerships: Dealership[];
    selectedDealership?: Dealership | null;
    onDealershipSelect?: (dealership: Dealership) => void;
}

// Component to handle map bounds
const MapBounds = ({ dealerships }: { dealerships: Dealership[] }) => {
    const map = useMap();

    useEffect(() => {
        if (dealerships.length > 0) {
            const bounds = L.latLngBounds(
                dealerships.map(d => [d.latitude, d.longitude])
            );
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    }, [dealerships, map]);

    return null;
};

// Component to handle selected dealership
const SelectedMarker = ({ dealership }: { dealership: Dealership | null | undefined }) => {
    const map = useMap();

    useEffect(() => {
        if (dealership) {
            map.setView([dealership.latitude, dealership.longitude], 15, {
                animate: true,
            });
        }
    }, [dealership, map]);

    return null;
};

export const DealershipMap = ({
    dealerships,
    selectedDealership,
    onDealershipSelect
}: DealershipMapProps) => {
    const [mapReady, setMapReady] = useState(false);
    const mapRef = useRef<L.Map | null>(null);

    // Default center (Chennai, India)
    const defaultCenter: [number, number] = [13.0827, 80.2707];
    const defaultZoom = 11;

    return (
        <div className="h-full w-full rounded-xl overflow-hidden shadow-lg border-2 border-slate-200">
            <MapContainer
                center={defaultCenter}
                zoom={defaultZoom}
                className="h-full w-full"
                ref={mapRef}
                whenReady={() => setMapReady(true)}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {mapReady && dealerships.length > 0 && (
                    <>
                        <MapBounds dealerships={dealerships} />
                        <SelectedMarker dealership={selectedDealership} />
                    </>
                )}

                {dealerships.map((dealership) => (
                    <Marker
                        key={dealership.id}
                        position={[dealership.latitude, dealership.longitude]}
                        eventHandlers={{
                            click: () => onDealershipSelect?.(dealership),
                        }}
                    >
                        <Popup>
                            <div className="p-2 min-w-[250px]">
                                <h3 className="font-bold text-lg text-slate-900 mb-2">
                                    {dealership.dealershipName || dealership.name}
                                </h3>

                                {dealership.brand && (
                                    <div className="mb-2">
                                        <span className="inline-block px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded">
                                            {dealership.brand}
                                        </span>
                                    </div>
                                )}

                                {dealership.suburb && (
                                    <p className="text-sm text-slate-600 mb-2 font-medium">
                                        {dealership.suburb}
                                    </p>
                                )}

                                <div className="flex items-start gap-2 mb-2">
                                    <MapPin className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                                    <p className="text-sm text-slate-700">{dealership.address}</p>
                                </div>

                                {dealership.phoneNumber && (
                                    <div className="flex items-center gap-2 mb-1">
                                        <Phone className="w-4 h-4 text-slate-500" />
                                        <a
                                            href={`tel:${dealership.phoneNumber}`}
                                            className="text-sm text-indigo-600 hover:underline"
                                        >
                                            {dealership.phoneNumber}
                                        </a>
                                    </div>
                                )}

                                {dealership.email && (
                                    <div className="flex items-center gap-2">
                                        <Mail className="w-4 h-4 text-slate-500" />
                                        <a
                                            href={`mailto:${dealership.email}`}
                                            className="text-sm text-indigo-600 hover:underline"
                                        >
                                            {dealership.email}
                                        </a>
                                    </div>
                                )}
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};
