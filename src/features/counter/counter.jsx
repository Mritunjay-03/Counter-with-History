import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  increment,
  decrement,
  reset,
  clearHistory,
  selectCounter,
  selectHistory,
  loadFromLocalStorage,
} from './counterSlice';

const Counter = () => {
  const dispatch = useDispatch();
  const value = useSelector(selectCounter);
  const history = useSelector(selectHistory);

  useEffect(() => {
    const savedState = JSON.parse(localStorage.getItem('counterState'));
    if (savedState) {
      dispatch(loadFromLocalStorage(savedState));
    }
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem('counterState', JSON.stringify({ value, history }));
  }, [value, history]);

  return (
    <div>
      <h1>Counter: {value}</h1>
      <button onClick={() => dispatch(increment())}>+1</button>
      <button onClick={() => dispatch(decrement())}>-1</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
      <button onClick={() => dispatch(increment(5))}>+5</button>
      <button onClick={() => dispatch(increment(10))}>+10</button>
      <button onClick={() => dispatch(clearHistory())}>Clear History</button>

      <h2>History</h2>
      <ul>
        {history.map((val, idx) => (
          <li key={idx}>{val}</li>
        ))}
      </ul>
    </div>
  );
};

export default Counter;