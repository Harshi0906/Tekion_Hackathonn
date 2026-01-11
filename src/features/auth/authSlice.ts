import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../lib/api';

export type UserRole = 'admin' | 'sales' | 'service' | 'customer'

export interface User {
    id: string
    username: string
    email: string
    roles: string[]
    token: string
    accessToken?: string
    refreshToken: string
    phoneNumber?: string
    centroidId?: string
}

interface AuthState {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
    error: string | null
    rememberMe: boolean
}

const userFromStorage = localStorage.getItem('user') || sessionStorage.getItem('user');
const rememberMeFromStorage = localStorage.getItem('rememberMe') === 'true';

const initialState: AuthState = {
    user: userFromStorage ? JSON.parse(userFromStorage) : null,
    isAuthenticated: !!userFromStorage,
    isLoading: false,
    error: null,
    rememberMe: rememberMeFromStorage
}

export const loginUser = createAsyncThunk(
    'auth/login',
    async (credentials: { email: string; password: string; rememberMe?: boolean }, { rejectWithValue }) => {
        try {
            const response = await api.post('/auth/login', {
                username: credentials.email,
                password: credentials.password
            });
            const data = response.data;
            const user: User = {
                id: data.id,
                username: data.username,
                email: data.email,
                roles: data.roles,
                token: data.token || data.accessToken,
                refreshToken: data.refreshToken,
                phoneNumber: data.phoneNumber
            };
            if (credentials.rememberMe) {
                localStorage.setItem('user', JSON.stringify(user));
                localStorage.setItem('rememberMe', 'true');
            } else {
                sessionStorage.setItem('user', JSON.stringify(user));
                localStorage.removeItem('rememberMe');
            }
            return user;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Login failed');
        }
    }
);

export const loginWithGoogle = createAsyncThunk(
    'auth/loginWithGoogle',
    async (payload: { idToken: string; rememberMe: boolean }, { rejectWithValue }) => {
        try {
            const response = await api.post('/auth/google', { idToken: payload.idToken });
            const data = response.data;
            const user: User = {
                id: data.id,
                username: data.username,
                email: data.email,
                roles: data.roles,
                token: data.token || data.accessToken,
                refreshToken: data.refreshToken,
                phoneNumber: data.phoneNumber
            };
            if (payload.rememberMe) {
                localStorage.setItem('user', JSON.stringify(user));
                localStorage.setItem('rememberMe', 'true');
            } else {
                sessionStorage.setItem('user', JSON.stringify(user));
                localStorage.removeItem('rememberMe');
            }
            return user;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Google login failed');
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null
            state.isAuthenticated = false
            localStorage.removeItem('user');
            localStorage.removeItem('rememberMe');
            sessionStorage.removeItem('user');
        },
        clearError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action: PayloadAction<User>) => {
                state.isLoading = false;
                state.isAuthenticated = true;
                state.user = action.payload;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false;
                state.isAuthenticated = false;
                state.error = action.payload as string;
            })
            .addCase(loginWithGoogle.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loginWithGoogle.fulfilled, (state, action: PayloadAction<User>) => {
                state.isLoading = false;
                state.isAuthenticated = true;
                state.user = action.payload;
            })
            .addCase(loginWithGoogle.rejected, (state, action) => {
                state.isLoading = false;
                state.isAuthenticated = false;
                state.error = action.payload as string;
            });
    }
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer
