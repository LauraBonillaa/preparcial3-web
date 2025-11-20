import { configureStore } from "@reduxjs/toolkit";
import characterSlice from "../redux/slices/charactersSlice";
import userSlice from "../redux/slices/authSlice";

export const store = configureStore({
  reducer: {
    characterSlice: characterSlice,
    userSlice: userSlice,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
