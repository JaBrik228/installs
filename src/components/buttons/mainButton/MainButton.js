import "./mainButton.scss";

const MainButton = ({ isSelected, className, children }) => {
    return (
        <button
            className={`btn ${isSelected ? "btn-selected" : null} ${className}`}
        >
            {children}
        </button>
    );
};

export default MainButton;
