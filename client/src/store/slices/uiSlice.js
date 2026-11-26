import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isMobileMenuOpen: false,
  isSearchOpen: false,
  isWarrantyModalOpen: false,
  pendingWarrantyProduct: null,
  activeLanguage: 'en', // 'en' | 'hi'
  toasts: []
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleMobileMenu: (state, action) => {
      state.isMobileMenuOpen = typeof action.payload === 'boolean' ? action.payload : !state.isMobileMenuOpen;
    },
    toggleSearch: (state, action) => {
      state.isSearchOpen = typeof action.payload === 'boolean' ? action.payload : !state.isSearchOpen;
    },
    openWarrantyModal: (state, action) => {
      state.isWarrantyModalOpen = true;
      state.pendingWarrantyProduct = action.payload;
    },
    closeWarrantyModal: (state) => {
      state.isWarrantyModalOpen = false;
      state.pendingWarrantyProduct = null;
    },
    setLanguage: (state, action) => {
      state.activeLanguage = action.payload;
    },
    addToast: (state, action) => {
      state.toasts.push({
        id: Date.now() + Math.random(),
        message: action.payload.message,
        type: action.payload.type || 'info', // 'success' | 'info' | 'warning'
        timestamp: new Date().toISOString()
      });
    },
    removeToast: (state, action) => {
      state.toasts = state.toasts.filter(t => t.id !== action.payload);
    }
  }
});

export const {
  toggleMobileMenu,
  toggleSearch,
  openWarrantyModal,
  closeWarrantyModal,
  setLanguage,
  addToast,
  removeToast
} = uiSlice.actions;

export default uiSlice.reducer;
