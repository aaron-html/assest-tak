import { configureStore } from '@reduxjs/toolkit';
import { authSlice } from './';

export const store = configureStore({
    middleware: getDefaultMiddleware => getDefaultMiddleware({
          serializableCheck: false,
        }),
    reducer: {
        auth: authSlice.reducer
    }
})