import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../lib/api';

export interface WishlistItem {
    id: string
    name: string
    price: string
    image: string
    rating: number
}

interface WishlistState {
    items: WishlistItem[]
    isLoading: boolean
    error: string | null
}

const initialState: WishlistState = {
    items: [],
    isLoading: false,
    error: null,
}

// Fetch Wishlist
export const fetchWishlist = createAsyncThunk(
    'wishlist/fetchWishlist',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/wishlist');
            // Backend returns List<Wishlist> where each item has { id, userId, vehicleId, ... }
            const wishlistData = response.data;

            // Fetch all vehicles to get rich car data
            const vehiclesResponse = await api.get('/vehicles');
            const vehicles = vehiclesResponse.data;

            // Map vehicleId to rich car data
            const items: WishlistItem[] = wishlistData.map((w: any) => {
                const vehicle = vehicles.find((v: any) => v.id === w.vehicleId);
                if (vehicle) {
                    const displayPrice = typeof vehicle.price === 'number'
                        ? vehicle.price
                        : parseFloat(String(vehicle.price).replace(/[^0-9.]/g, ''));

                    return {
                        id: vehicle.id,
                        name: vehicle.name,
                        price: `$${displayPrice.toLocaleString()}`,
                        image: vehicle.primaryImageUrl || vehicle.imageUrls?.[0] || '',
                        rating: vehicle.averageRating || 5
                    };
                }
                return null;
            }).filter((item: WishlistItem | null) => item !== null);

            return items;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to fetch wishlist');
        }
    }
);

// Toggle Wishlist (Add/Remove)
// Note: Backend has /add and /remove. The frontend toggle logic needs to know if it's currently in wishlist.
export const toggleWishlist = createAsyncThunk(
    'wishlist/toggleWishlist',
    async (item: WishlistItem, { getState, rejectWithValue }) => {
        try {
            const state = getState() as any;
            const exists = state.wishlist.items.find((i: WishlistItem) => i.id === item.id);

            if (exists) {
                // Remove
                await api.post('/wishlist/remove', { vehicleId: item.id });
                return { item, action: 'remove' };
            } else {
                // Add
                await api.post('/wishlist/add', { vehicleId: item.id });
                return { item, action: 'add' };
            }
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to update wishlist');
        }
    }
);

export const clearWishlist = createAsyncThunk(
    'wishlist/clear',
    async (_, { getState, rejectWithValue }) => {
        // Backend doesn't have a clear all endpoint shown, so we loop or just clear local?
        // Ideally backend should have clear endpoint. 
        // For now, we will just iterate and remove all locally to be safe or maybe backend refactor is needed.
        // But user asked to use *existing* APIs.
        // Existing APIs: /add, /remove. 
        // Let's iterate and call remove for each (inefficient but works with constraints) OR just plain local clear if persistence isn't 100% required for "Clear All" right now?
        // No, local clear implies backend clear.
        // Let's try to remove them one by one.

        try {
            const state = getState() as any;
            const items = state.wishlist.items;
            await Promise.all(items.map((item: WishlistItem) => api.post('/wishlist/remove', { vehicleId: item.id })));
            return;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // Fetch
        builder.addCase(fetchWishlist.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(fetchWishlist.fulfilled, (state, action) => {
            state.isLoading = false;
            state.items = action.payload;
        });
        builder.addCase(fetchWishlist.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });

        // Toggle
        builder.addCase(toggleWishlist.fulfilled, (state, action) => {
            const { item, action: type } = action.payload;
            if (type === 'remove') {
                state.items = state.items.filter(i => i.id !== item.id);
            } else {
                state.items.push(item);
            }
        });

        // Clear
        builder.addCase(clearWishlist.fulfilled, (state) => {
            state.items = [];
        });
    }
})

export default wishlistSlice.reducer
