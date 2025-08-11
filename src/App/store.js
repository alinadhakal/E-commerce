import { configureStore } from '@reduxjs/toolkit';
import { storeApi } from '../services/storeApi';

export const store = configureStore({
  reducer: {
    [storeApi.reducerPath]: storeApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(storeApi.middleware),
});