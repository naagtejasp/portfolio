import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import PropTypes from 'prop-types';

// Theme state and lifecycle via useReducer + Context
const ThemeContext = createContext();

const initialState = {
  mode: (typeof window !== 'undefined' && localStorage.getItem('theme')) || 'light',
};

function themeReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE':
      return { ...state, mode: state.mode === 'light' ? 'dark' : 'light' };
    case 'SET':
      return { ...state, mode: action.payload };
    default:
      return state;
  }
}

export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, initialState);

  useEffect(() => {
    // Apply Tailwind dark class to <html>
    const root = document.documentElement;
    if (state.mode === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('theme', state.mode);
  }, [state.mode]);

  const value = useMemo(() => ({
    mode: state.mode,
    toggle: () => dispatch({ type: 'TOGGLE' }),
    setMode: (m) => dispatch({ type: 'SET', payload: m }),
  }), [state.mode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useTheme() {
  return useContext(ThemeContext);
}


