import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../../context/themeContext";
import Button from "../ui/Button";

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();

    const linkClasses =
        "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200";
    const activeClasses =
        "bg-blue-600 text-white dark:bg-blue-500";
    const inactiveClasses =
        "text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700";

    return (
        <nav className="bg-white dark:bg-gray-800 shadow px-6 py-4 flex justify-between items-center fade-in show">
            {/* Brand / Logo */}
            <Link
                to="/"
                className="text-xl font-bold text-gray-800 dark:text-gray-100 hover:text-blue-600"
            >
                Task Manager
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center gap-6">
                <NavLink
                to="/tasks"
                className={({ isActive }) =>
                    `${linkClasses} ${isActive ? activeClasses : inactiveClasses}`
                }
                >
                    Tasks
                </NavLink>

                <NavLink
                to="/posts"
                className={({ isActive }) =>
                    `${linkClasses} ${isActive ? activeClasses : inactiveClasses}`
                }
                >
                    Posts
                </NavLink>

                {/* Theme Toggle Button */}
                <Button
                variant="secondary"
                size="sm"
                onClick={toggleTheme}
                className="transition"
                >
                    {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
                </Button>
            </div>
        </nav>
    );
};

export default Navbar;
