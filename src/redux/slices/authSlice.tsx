import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type UserType = "admin" | "user";

export interface UserState {
  userType: UserType;
}

const initialState: UserState = {
  userType: "admin",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserType: (state, action: PayloadAction<UserType>) => {
      state.userType = action.payload;
    },
    toggleUserType: (state) => {
      state.userType = state.userType === "admin" ? "user" : "admin";
    },
  },
});

export const { setUserType, toggleUserType } = userSlice.actions;
export default userSlice.reducer;
