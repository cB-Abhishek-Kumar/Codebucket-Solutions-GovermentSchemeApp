import { configureStore } from '@reduxjs/toolkit';
import { schemeApi } from '../Api/schemeApi';
import eligibilityReducer from '../features/eligibilitySlice';
import { createLogger } from 'redux-logger';

const logger = createLogger({
  collapsed: true, // collapse logs for cleaner output
  diff: true,      // show state diff
});

export const store = configureStore({
  reducer: {
    [schemeApi.reducerPath]: schemeApi.reducer,
    eligibility: eligibilityReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(schemeApi.middleware)
      .concat(logger), // add redux-logger here
});
