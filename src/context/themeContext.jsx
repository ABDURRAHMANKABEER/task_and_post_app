import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(() => {
        // Load from localStorage or default to 'light'
        return localStorage.getItem("theme") || "light";
    });

    // Update Tailwind + localStorage when theme changes
    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === "dark") {
        root.classList.add("dark");
        } else {
        root.classList.remove("dark");
        }
        localStorage.setItem("theme", theme);
    }, [theme]);

    // Toggle theme
    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
        {children}
        </ThemeContext.Provider>
    );
};

// Custom hook for consuming context
export const useTheme = () => useContext(ThemeContext);
