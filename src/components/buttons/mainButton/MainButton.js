import "./mainButton.scss";

import { useMediaQuery } from "react-responsive";

const MainButton = ({
    isSelected,
    name,
    color,
    className,
    children,
    type,
    style,
    disabled,
    isLink,
    onClick,
    href,
}) => {
    const colorAsClass = color ? `btn-${color}` : "";
    const classNames = `btn ${isSelected ? "btn-selected" : ""} ${
        className ?? ""
    } ${colorAsClass}`;

    const Component = isLink ? "a" : "button";

    return (
        <Component
            type={type}
            disabled={disabled}
            onClick={onClick}
            name={name}
            style={style}
            href={isLink ? href : ""}
            className={classNames}
        >
            {children}
        </Component>
    );
};

export default MainButton;
