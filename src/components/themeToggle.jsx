import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme, selectTheme } from '../features/counter/counterSlice';

const ThemeToggle = () => {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);

  return (
    <div>
      <button onClick={() => dispatch(toggleTheme())}>
        Toggle Theme (Current: {theme})
      </button>
    </div>
  );
};

export default ThemeToggle;