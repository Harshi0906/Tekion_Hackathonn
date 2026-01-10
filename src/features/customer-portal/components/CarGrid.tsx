
import { AutomotiveCard } from './AutomotiveCard';

interface Car {
    id: string;
    name: string;
    price: string | number;
    images?: string[];
    imageUrls?: string[];
    imageUrl?: string;
    primaryImageUrl?: string;
    rating?: number;
    specs?: {
        range?: string;
        acceleration?: string;
        topSpeed?: string;
    };
    range?: string;
    acceleration?: string;
    topSpeed?: string;
    description?: string;
    averageRating?: number;
}

interface CarGridProps {
    cars: Car[];
    onCarClick: (car: Car) => void;
}

export const CarGrid = ({ cars, onCarClick }: CarGridProps) => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {cars.map((car) => {
                // Handle different image property names
                const image = car.primaryImageUrl ||
                    car.imageUrl ||
                    (car.images && car.images[0]) ||
                    (car.imageUrls && car.imageUrls[0]) ||
                    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800';

                return (
                    <AutomotiveCard
                        key={car.id}
                        car={{
                            ...car,
                            image,
                            price: typeof car.price === 'number' ? `$${car.price.toLocaleString()}` : String(car.price || ''),
                            rating: car.rating || car.averageRating || 5,
                            onClick: () => onCarClick(car)
                        }}
                    />
                );
            })}
        </div>
    );
};
