import React from 'react';
import Counter from './features/counter/Counter';
import ThemeToggle from './components/themeToggle';
import { useSelector } from 'react-redux';
import { selectTheme } from './features/counter/counterSlice';

function App() {
  const theme = useSelector(selectTheme);

  return (
    <div style={{
      backgroundColor: theme === 'dark' ? '#333' : '#fff',
      color: theme === 'dark' ? '#fff' : '#000',
      minHeight: '100vh',
      width: '100vw',
      padding: '2rem'
    }}>
      <ThemeToggle />
      <Counter />
    </div>
  );
}

export default App;