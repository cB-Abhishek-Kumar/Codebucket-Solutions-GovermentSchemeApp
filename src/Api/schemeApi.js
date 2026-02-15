import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const schemeApi = createApi({
  reducerPath: 'schemeApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://192.168.29.83:5000/api/' }),
  endpoints: (builder) => ({
    checkEligibility: builder.mutation({
      query: (userData) => ({
        url: 'schemes/eligible',
        method: 'POST',
        body: userData,
      }),
    }),
  }),
});

export const { useCheckEligibilityMutation } = schemeApi;
