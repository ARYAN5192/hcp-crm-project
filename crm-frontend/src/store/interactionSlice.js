// src/store/interactionSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const sendChatMessage = createAsyncThunk(
  'interaction/sendChatMessage',
  async (message, { rejectWithValue }) => {
    try {
      const response = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      if (!response.ok) throw new Error('Network response failure');
      const data = await response.json();
      return data.response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const interactionSlice = createSlice({
  name: 'interaction',
  initialState: {
    chatHistory: [],
    structuredForm: { hcpName: '', specialty: '', notes: '' },
    loading: false,
    error: null,
  },
  reducers: {
    updateFormField: (state, action) => {
      const { field, value } = action.payload;
      state.structuredForm[field] = value;
    },
    clearForm: (state) => {
      state.structuredForm = { hcpName: '', specialty: '', notes: '' };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendChatMessage.pending, (state) => {
        state.loading = true;
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.loading = false;
        state.chatHistory.push({ sender: 'agent', text: action.payload });
      })
      .addCase(sendChatMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { updateFormField, clearForm } = interactionSlice.actions;
export default interactionSlice.reducer;
