'use client';

import { useState, useEffect } from 'react'
import { FaRegMoon, FaRegSun } from 'react-icons/fa'
import { AiOutlineLoading3Quarters } from "react-icons/ai";

function ToggleTheme() {
  const [ theme, setTheme ] = useState(null);

  useEffect(() => {
    const currentTheme = localStorage.getItem('theme') || 'dark';
    setTheme(currentTheme);
    document.documentElement.setAttribute('data-theme', currentTheme);
  }, [])

  const toggleTheme = () => {
    setTheme(prev => {
      const newTheme = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', newTheme);
      document.documentElement.setAttribute('data-theme', newTheme);
      return newTheme;
    });;
  }

  return (
    <button 
      onClick={toggleTheme}
      className='rounded-sm px-16 py-4 flex items-center gap-2 text-xl cursor-pointer hover:bg-fg hover:text-bg transition-color duration-150 ease-in'
    >
      { theme === 'dark' ? <FaRegSun /> : theme? <FaRegMoon /> : <AiOutlineLoading3Quarters className="animate-spin" /> } Change theme
    </button>
  );
}

export default ToggleTheme