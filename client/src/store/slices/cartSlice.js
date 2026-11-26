import { createSlice } from '@reduxjs/toolkit';

const loadSavedCart = () => {
  try {
    const saved = localStorage.getItem('aura_cart');
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
};

const initialState = {
  items: loadSavedCart(),
  isDrawerOpen: false,
  appliedCoupon: null,
  orderNote: '',
  automaticDiscount: 0
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, variant, quantity = 1, engravingText = '', warrantyAccepted = true } = action.payload;
      const existing = state.items.find(i => 
        i.productId === product._id &&
        i.plating === (variant?.plating || 'Yellow Gold') &&
        i.size === (variant?.size || '') &&
        i.engravingText === engravingText
      );

      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({
          productId: product._id,
          title: product.title,
          slug: product.slug,
          image: product.images?.[0]?.url || '',
          price: product.price,
          compareAtPrice: product.compareAtPrice,
          metal: variant?.metal || product.metal,
          plating: variant?.plating || 'Yellow Gold',
          size: variant?.size || '',
          quantity,
          engravingText,
          warrantyAccepted
        });
      }
      state.isDrawerOpen = true;
      localStorage.setItem('aura_cart', JSON.stringify(state.items));
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((_, idx) => idx !== action.payload);
      localStorage.setItem('aura_cart', JSON.stringify(state.items));
    },
    updateQuantity: (state, action) => {
      const { index, quantity } = action.payload;
      if (quantity <= 0) {
        state.items = state.items.filter((_, idx) => idx !== index);
      } else {
        state.items[index].quantity = quantity;
      }
      localStorage.setItem('aura_cart', JSON.stringify(state.items));
    },
    toggleCartDrawer: (state, action) => {
      state.isDrawerOpen = typeof action.payload === 'boolean' ? action.payload : !state.isDrawerOpen;
    },
    applyCoupon: (state, action) => {
      state.appliedCoupon = action.payload;
    },
    removeCoupon: (state) => {
      state.appliedCoupon = null;
    },
    setOrderNote: (state, action) => {
      state.orderNote = action.payload;
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  toggleCartDrawer,
  applyCoupon,
  removeCoupon,
  setOrderNote
} = cartSlice.actions;

export default cartSlice.reducer;
