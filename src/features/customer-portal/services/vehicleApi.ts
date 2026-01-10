import api from '../../../lib/api';

export interface VehicleFeature {
    name: string;
    description: string;
    iconName?: string;
}

export interface ReviewDistribution {
    fiveStar: number;
    fourStar: number;
    threeStar: number;
    twoStar: number;
    oneStar: number;
}

export interface VehicleReview {
    reviewerName: string;
    reviewText: string;
    rating: number;
    date: string;
    verified: boolean;
}

export interface Vehicle {
    id: string;
    name: string;
    vin?: string;
    make: string;
    model: string;
    year: number;
    price: number;
    originalPrice?: number;
    discountPercentage?: number;
    color?: string;
    status: string;

    // Images
    primaryImageUrl: string;
    imageUrls?: string[];

    // Inventory
    lot?: string;
    customerId?: string;
    licensePlate?: string;
    purchaseDate?: string;
    mileage?: string;

    // Performance
    acceleration?: string;
    topSpeed?: string;
    range?: string;

    // EV/Battery
    batteryCapacity?: string;
    chargingSpeed?: string;

    // Technical
    drivetrain?: string;
    motorType?: string;

    // Warranty
    basicWarranty?: string;
    batteryWarranty?: string;
    warrantyStatus?: string;
    nextService?: string;

    // Features & Reviews
    features?: VehicleFeature[];
    averageRating?: number;
    totalReviews?: number;
    reviewDistribution?: ReviewDistribution;
    topReviews?: VehicleReview[];

    // Additional
    description?: string;
    highlights?: string[];
}

export const vehicleApi = {
    /**
     * Get all vehicles (optionally filter by status)
     */
    getAllVehicles: async (status?: string): Promise<Vehicle[]> => {
        const response = await api.get<Vehicle[]>('/vehicles', {
            params: { status }
        });
        return response.data;
    },

    /**
     * Get vehicle by ID
     */
    getVehicleById: async (id: string): Promise<Vehicle> => {
        const response = await api.get<Vehicle>(`/vehicles/${id}`);
        return response.data;
    },

    /**
     * Get vehicles by customer ID
     */
    getVehiclesByCustomer: async (customerId: string): Promise<Vehicle[]> => {
        const response = await api.get<Vehicle[]>(`/vehicles/customer/${customerId}`);
        return response.data;
    },

    /**
     * Create a new vehicle
     */
    createVehicle: async (data: Partial<Vehicle>): Promise<Vehicle> => {
        const response = await api.post<Vehicle>('/vehicles', data);
        return response.data;
    },

    /**
     * Update a vehicle
     */
    updateVehicle: async (id: string, data: Partial<Vehicle>): Promise<Vehicle> => {
        const response = await api.put<Vehicle>(`/vehicles/${id}`, data);
        return response.data;
    },

    /**
     * Delete a vehicle
     */
    deleteVehicle: async (id: string): Promise<void> => {
        await api.delete(`/vehicles/${id}`);
    }
};
