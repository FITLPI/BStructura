import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Todo } from "../type";

interface TodoState {
  value: Todo[];
}

const initialState: TodoState = {
  value: []
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    add: (state, action: PayloadAction<Todo>) => {
      state.value.push(action.payload);
    }
  }
});

export const { add } = todoSlice.actions;
export default todoSlice.reducer;
