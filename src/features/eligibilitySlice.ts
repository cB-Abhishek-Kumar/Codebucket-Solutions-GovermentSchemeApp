import { createSlice } from '@reduxjs/toolkit';
export interface AuthStateType {
  token: string;
  listRes: { [key: string]: any };
}
export const initialState: AuthStateType = {
  token: '',
  listRes: {},
};
export const listSlice = createSlice({
  name: 'list',
  initialState,
  reducers: {
    saveshemeData: (state, { payload }) => {
      state.listRes = payload;
    },
  },
});
export const { saveshemeData } = listSlice.actions;

export default listSlice.reducer;