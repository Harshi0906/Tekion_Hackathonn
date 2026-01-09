export const cars = [
    {
        id: '1',
        name: 'Tesla Model S Plaid',
        price: 89990,
        baseImage: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
        rating: 4.9,
        specs: { range: '396 mi', acceleration: '1.99s', topSpeed: '200 mph' },
        description: "The quickest accelerating car in production today. 1,020 horsepower."
    },
    {
        id: '2',
        name: 'Porsche Taycan',
        price: 92550,
        baseImage: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800',
        rating: 4.8,
        specs: { range: '246 mi', acceleration: '2.6s', topSpeed: '161 mph' },
        description: "Pure emotion and maximum driving pleasure. The Taycan is ready for the future."
    },
    {
        id: '3',
        name: 'Mercedes EQS',
        price: 104400,
        baseImage: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800',
        rating: 4.7,
        specs: { range: '350 mi', acceleration: '4.1s', topSpeed: '130 mph' },
        description: "S-Class luxury with electric architecture."
    },
    {
        id: '4',
        name: 'Audi e-tron GT',
        price: 106500,
        baseImage: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800',
        rating: 4.8,
        specs: { range: '238 mi', acceleration: '3.1s', topSpeed: '152 mph' },
        description: "Electric performance that inspires."
    },
    {
        id: '5',
        name: 'BMW i4 M50',
        price: 69900,
        baseImage: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
        rating: 4.6,
        specs: { range: '270 mi', acceleration: '3.7s', topSpeed: '140 mph' },
        description: "The first purely electric Gran Coupé from BMW M."
    },
    {
        id: '6',
        name: 'Lucid Air Dream',
        price: 169000,
        baseImage: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800',
        rating: 4.9,
        specs: { range: '520 mi', acceleration: '2.5s', topSpeed: '168 mph' },
        description: "Longest range, fastest charging luxury electric car in the world."
    }
];

export const generateExpandedCars = () => {
    return Array.from({ length: 12 }).map((_, i) => {
        const base = cars[i % cars.length];
        return {
            id: (i + 1).toString(),
            name: `${base.name} ${i >= cars.length ? '(Certified Pre-Owned)' : ''}`,
            price: `$${(base.price + (i * 1000)).toLocaleString()}`,
            images: [
                base.baseImage,
                'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800'
            ],
            rating: base.rating,
            specs: base.specs,
            description: base.description
        };
    });
};

export const allCars = generateExpandedCars();
