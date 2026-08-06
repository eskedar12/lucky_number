import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { gameApi } from '../../services/api';

export const fetchGames = createAsyncThunk('game/fetchGames', async () => {
  const { data } = await gameApi.listGames();
  return data;
});

export const fetchGame = createAsyncThunk('game/fetchGame', async (id) => {
  const { data } = await gameApi.getGame(id);
  return data;
});

export const selectCard = createAsyncThunk(
  'game/selectCard',
  async ({ id, number }) => {
    const { data } = await gameApi.selectCard(id, number);
    return data;
  }
);

const gameSlice = createSlice({
  name: 'game',
  initialState: {
    list: [],
    active: null, // full detail of the currently viewed room
    status: 'idle',
    error: null,
  },
  reducers: {
    // Applied from live socket events — see useSocket handlers in GameRoom
    countdownUpdated(state, action) {
      if (state.active) state.active.timeLeft = action.payload.secondsLeft;
    },
    cardSelected(state, action) {
      if (!state.active) return;
      const { number, remainingForNumber, remainingCards } = action.payload;
      const card = state.active.cards.find((c) => c.number === number);
      if (card) card.status = remainingForNumber > 0 ? 'AVAILABLE' : 'SOLD_OUT';
      state.active.availableCardCount = remainingCards;
    },
    playerJoined(state, action) {
      if (state.active) state.active.playerCount = action.payload.playerCount;
    },
    roomStatusChanged(state, action) {
      if (state.active) state.active.status = action.payload;
    },
    winnerSelected(state, action) {
      if (state.active) {
        state.active.status = 'COMPLETED';
        state.active.winnerNumber = action.payload.winnerNumber;
        state.active.serverSeedRevealed = action.payload.serverSeedRevealed;
      }
    },
    clearActive(state) {
      state.active = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGames.fulfilled, (state, action) => {
        state.list = action.payload;
        state.status = 'succeeded';
      })
      .addCase(fetchGame.fulfilled, (state, action) => {
        state.active = action.payload;
        state.status = 'succeeded';
      })
      .addCase(selectCard.fulfilled, (state, action) => {
        if (state.active && !state.active.yourNumbers.includes(action.payload.number)) {
          state.active.yourNumbers.push(action.payload.number);
        }
      });
  },
});

export const {
  countdownUpdated,
  cardSelected,
  playerJoined,
  roomStatusChanged,
  winnerSelected,
  clearActive,
} = gameSlice.actions;

export default gameSlice.reducer;
