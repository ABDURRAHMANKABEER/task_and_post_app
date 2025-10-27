import PropTypes from "prop-types";

const ErrorMessage = ({ message }) => {
    return (
        <div className="bg-red-100 text-red-700 border border-red-400 px-4 py-3 rounded relative text-center">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{message}</span>
        </div>
    );
};

ErrorMessage.propTypes = {
    message: PropTypes.string.isRequired,
};

export default ErrorMessage;
