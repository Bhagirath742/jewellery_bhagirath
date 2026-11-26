import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentCurrency: 'INR',
  symbol: '₹',
  exchangeRate: 1,
  availableCurrencies: [
    { code: 'INR', symbol: '₹', exchangeRate: 1 },
    { code: 'USD', symbol: '$', exchangeRate: 0.012 },
    { code: 'AED', symbol: 'AED ', exchangeRate: 0.044 },
    { code: 'GBP', symbol: '£', exchangeRate: 0.0095 }
  ]
};

export const currencySlice = createSlice({
  name: 'currency',
  initialState,
  reducers: {
    setCurrency: (state, action) => {
      const selected = state.availableCurrencies.find(c => c.code === action.payload);
      if (selected) {
        state.currentCurrency = selected.code;
        state.symbol = selected.symbol;
        state.exchangeRate = selected.exchangeRate;
      }
    }
  }
});

export const { setCurrency } = currencySlice.actions;
export default currencySlice.reducer;
