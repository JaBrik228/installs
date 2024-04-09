import "./textSubtitle.scss";

const TextSubtitle = ({ component = "div", style, color, children }) => {
    const Component = component;

    const colorAsClass = color ? `subtitle-${color}` : "";

    return (
        <Component style={style} className={`subtitle ${colorAsClass}`}>
            {children}
        </Component>
    );
};

export default TextSubtitle;
