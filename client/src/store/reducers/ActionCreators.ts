import { fetchSuperheroes } from "../../api/superhero";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { Superhero } from "../../types/superhero";

export const getSuperheroes = createAsyncThunk<
  Superhero[],
  void,
  { rejectValue: string }
>(
  "superhero/fetchAll",
  async (_, thunkAPI) => {
    try {
      const response = await fetchSuperheroes();
      return response;
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }
      const err = error as { message?: string };
      return thunkAPI.rejectWithValue(
        err?.message || "Failed to fetch superheroes"
      );
    }
  }
);
