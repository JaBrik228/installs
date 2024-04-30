import "./textSubtitle.scss";

const TextSubtitle = ({
    component = "div",
    style,
    color,
    className,
    children,
}) => {
    const Component = component;

    const colorAsClass = color ? `subtitle-${color}` : "";
    const allClassNames = `${className ?? ""} ${colorAsClass}`;

    return (
        <Component style={style} className={`subtitle ${allClassNames}`}>
            {children}
        </Component>
    );
};

export default TextSubtitle;
