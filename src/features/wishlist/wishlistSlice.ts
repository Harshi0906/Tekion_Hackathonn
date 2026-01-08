import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface WishlistItem {
    id: number
    name: string
    price: string
    image: string
    rating: number
}

interface WishlistState {
    items: WishlistItem[]
}

const initialState: WishlistState = {
    items: [],
}

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState,
    reducers: {
        toggleWishlist: (state, action: PayloadAction<WishlistItem>) => {
            const index = state.items.findIndex(item => item.id === action.payload.id)
            if (index >= 0) {
                state.items.splice(index, 1)
            } else {
                state.items.push(action.payload)
            }
        },
        clearWishlist: (state) => {
            state.items = []
        },
    },
})

export const { toggleWishlist, clearWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
