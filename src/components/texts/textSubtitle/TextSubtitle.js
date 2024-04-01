import './textSubtitle.scss';

const TextSubtitle = ({component = 'div', style, color, children}) => {
    const Component = component;

    const colorAsClass = color ? `text-${color}` : '';

    return (
        <Component style={style} className={`text ${colorAsClass}`}>
            {children}
        </Component>
    );
};

export default TextSubtitle;