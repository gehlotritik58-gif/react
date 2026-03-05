import React, { useState } from 'react'
import { ThemeContext } from '../../src/ThemeContext';


const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState("light");

    const ThemeProvider = () => {
        setTheme((prev) = (prev === "light" ? "dark" : "light"));

    };
    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );

}

