import { createSlice } from "@reduxjs/toolkit";
import { Superhero } from "../../types/superhero";
import { getSuperheroes } from "./ActionCreators";

interface SuperheroState {
  superheroes: Superhero[];
  isLoading: boolean;
  error: string | null;
}

const initialState: SuperheroState = {
  superheroes: [],
  isLoading: false,
  error: null,
};

export const superheroSlice = createSlice({
  name: "superhero",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getSuperheroes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getSuperheroes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.superheroes = action.payload;
      })
      .addCase(getSuperheroes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "An unknown error occurred";
      });
  },
});