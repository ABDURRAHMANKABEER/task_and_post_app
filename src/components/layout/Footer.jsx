import React from "react";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 text-center py-4 mt-10">
            <p>© {new Date().getFullYear()} Task Manager. All rights reserved.</p>
            <div className="mt-2 space-x-4">
                <a href="#" className="hover:text-white transition">Privacy</a>
                <a href="#" className="hover:text-white transition">Terms</a>
                <a href="#" className="hover:text-white transition">Contact</a>
            </div>
        </footer>
    );
};

export default Footer;
