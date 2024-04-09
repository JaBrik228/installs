import "./paper.scss";

const Paper = ({ outlined, style, className, color, children }) => {
    const colorAsClass = color ? `main__item-${color}` : "";

    return (
        <div
            style={style}
            className={`main__item ${
                outlined ? "outlined" : ""
            } ${colorAsClass} ${className ?? ""}`}
        >
            {children}
        </div>
    );
};

export default Paper;
