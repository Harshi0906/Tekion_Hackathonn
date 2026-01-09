import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Booking {
    id: string;
    dealerName: string;
    date: string;
    carName?: string;
    status: 'Scheduled' | 'Completed' | 'Cancelled';
}

interface BookingsState {
    items: Booking[];
}

const loadBookings = (): Booking[] => {
    try {
        const serializedState = localStorage.getItem('bookings');
        if (serializedState === null) {
            return [];
        }
        return JSON.parse(serializedState);
    } catch (err) {
        return [];
    }
};

const initialState: BookingsState = {
    items: loadBookings(),
};

const bookingsSlice = createSlice({
    name: 'bookings',
    initialState,
    reducers: {
        addBooking: (state, action: PayloadAction<Booking>) => {
            state.items.push(action.payload);
            localStorage.setItem('bookings', JSON.stringify(state.items));
        },
        removeBooking: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(item => item.id !== action.payload);
            localStorage.setItem('bookings', JSON.stringify(state.items));
        },
    },
});

export const { addBooking, removeBooking } = bookingsSlice.actions;
export default bookingsSlice.reducer;
