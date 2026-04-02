import { configureStore } from '@reduxjs/toolkit';
import accountsReducer from './accountsSlice';

/**
 * Redux store.
 * Combines all slice reducers.
 * The `accounts` slice holds the full dataset, active filter,
 * and sort state — making them globally accessible.
 */
export const store = configureStore({
  reducer: {
    accounts: accountsReducer,
  },
});
