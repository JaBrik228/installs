import "./mainButton.scss";

const MainButton = ({ 
    isSelected, 
    className, 
    children, 
    type, 
    style, 
    disabled,
    isLink, 
    onClick, 
    href 
}) => {
    const classNames = `btn ${isSelected ? "btn-selected" : null} ${className}`;

    const Component = isLink ? 'a' : 'button';

    return (
        <Component type={type} onClick={onClick} style={style} href={isLink ? href : null}
            className={classNames}
        >
            {children}
        </Component>
    );
};

export default MainButton;
