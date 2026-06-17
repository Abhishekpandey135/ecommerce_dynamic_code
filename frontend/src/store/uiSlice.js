import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    darkMode: localStorage.getItem('darkMode') === 'true',
    mobileMenuOpen: false,
    searchOpen: false,
  },
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
      localStorage.setItem('darkMode', state.darkMode);
      document.documentElement.classList.toggle('dark', state.darkMode);
    },
    setMobileMenuOpen: (state, action) => { state.mobileMenuOpen = action.payload; },
    setSearchOpen: (state, action) => { state.searchOpen = action.payload; },
  },
});

export const { toggleDarkMode, setMobileMenuOpen, setSearchOpen } = uiSlice.actions;
export default uiSlice.reducer;
