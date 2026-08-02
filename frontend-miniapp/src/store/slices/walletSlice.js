import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { walletApi } from '../../services/api';

export const fetchBalance = createAsyncThunk('wallet/fetchBalance', async () => {
  const { data } = await walletApi.getBalance();
  return data.balance;
});

export const fetchTransactions = createAsyncThunk(
  'wallet/fetchTransactions',
  async (page = 1) => {
    const { data } = await walletApi.getTransactions(page);
    return data;
  }
);

const walletSlice = createSlice({
  name: 'wallet',
  initialState: {
    balance: 0,
    transactions: [],
    status: 'idle',
  },
  reducers: {
    balanceUpdated(state, action) {
      state.balance = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBalance.fulfilled, (state, action) => {
        state.balance = action.payload;
        state.status = 'succeeded';
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.transactions = action.payload.items;
      });
  },
});

export const { balanceUpdated } = walletSlice.actions;
export default walletSlice.reducer;
