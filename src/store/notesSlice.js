import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notes: [],
};

const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    setNotes(state, action) {
      state.notes = action.payload;
    },
    addNote(state, action) {
      state.notes = [action.payload, ...state.notes];
    },
    removeNote(state, action) {
      state.notes = state.notes.filter(n => n.id !== action.payload);
    },
    clearNotes(state) {
      state.notes = [];
    },
  },
});

export const { setNotes, addNote, removeNote, clearNotes } = notesSlice.actions;
export default notesSlice.reducer;
