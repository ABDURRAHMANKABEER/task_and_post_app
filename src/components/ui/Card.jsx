import React from "react";
import PropTypes from "prop-types";

/**
 * Reusable Card component for boxed layouts
 * @param {ReactNode} children - content inside the card
 * @param {string} className - extra custom styling
 */
const Card = ({ children, className = "" }) => {
    return (
        <div
        className={`bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 hover:shadow-lg transition ${className}`}
        >
        {children}
        </div>
    );
};

Card.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};

export default Card;
