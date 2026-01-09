
import { AutomotiveCard } from './AutomotiveCard';

interface Car {
    id: string;
    name: string;
    price: string;
    images: string[];
    rating: number;
    specs: {
        range: string;
        acceleration: string;
        topSpeed: string;
    };
    description?: string;
}

interface CarGridProps {
    cars: Car[];
    onCarClick: (car: Car) => void;
}

export const CarGrid = ({ cars, onCarClick }: CarGridProps) => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {cars.map((car) => (
                <AutomotiveCard
                    key={car.id}
                    car={{
                        ...car,
                        image: car.images[0],
                        onClick: () => onCarClick(car)
                    }}
                />
            ))}
        </div>
    );
};
