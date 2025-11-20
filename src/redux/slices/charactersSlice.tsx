import type { Character, InitialState } from "../../types/characterTypes";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: InitialState = {
  characters: [],
};

export const CharacterSlice = createSlice({
  name: "Character",
  initialState,
  reducers: {
    saveCharacters: (state, action: PayloadAction<Character>) => {
      state.characters = [...state.characters, action.payload];
    },
    setCharacters: (state, action: PayloadAction<Character[]>) => {
      state.characters = action.payload;
    },
    deleteCharacters: (state, action: PayloadAction<number>) => {
      state.characters = state.characters.filter(
        (character) => character.id !== action.payload
      );
    },
    editCharacters: (state, action: PayloadAction<Character>) => {
      state.characters = state.characters.map((character) =>
        character.id === action.payload.id ? action.payload : character
      );
    },
  },
});

export const {
  saveCharacters,
  setCharacters,
  editCharacters,
  deleteCharacters,
} = CharacterSlice.actions;

export default CharacterSlice.reducer;
