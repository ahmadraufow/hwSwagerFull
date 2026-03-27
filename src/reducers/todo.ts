import { getData } from "./../../api/todo.api";
import { createSlice } from "@reduxjs/toolkit";
export interface IImage {
  id: number;
  imageName: string;
}
export interface IData {
  id: number;
  isCompleted: boolean;
  images: IImage[];
  name: string;
  description: string;
}
export interface CounterState {
  data: IData[];
}

const initialState: CounterState = {
  data: [],
};
export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getData.pending, (state, action) => {
      console.log("Loading..");
    });
    builder.addCase(getData.fulfilled, (state, action) => {
      state.data = action.payload;
    });
  },
});

export const {} = counterSlice.actions;

export default counterSlice.reducer;
