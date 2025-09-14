import {createSlice} from '@reduxjs/toolkit'


const initialState = {
    value: 0,
    history: [],
    theme: 'light',
}
export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        increment:(state, action) => {
            state.value += action.payload || 1;
            state.history.push(state.value);
        },

        decrement:(state, action) => {
            state.value -= action.payload || 1;
            state.history.push(state.value);
        },

        reset:(state) =>{
            state.value = 0;
            state.history.push(0);
        },

        clearHistory:(state) => {
            state.history = [];
        },

        toggleTheme:(state) => {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
        },

        loadFromLocalStorage:(state,action)=>{
            return {...state, ...action.payload}
        },

    }
});

export const {
  increment,
  decrement,
  reset,
  clearHistory,
  toggleTheme,
  loadFromLocalStorage,
} = counterSlice.actions;
export const selectCounter = (state) => state.counter.value;
export const selectHistory = (state) => state.counter.history;
export const selectTheme = (state) => state.counter.theme;

export default counterSlice.reducer;
