import './paper.scss';


const Paper = ({outlined, style, className, children}) => {
    return (
        <div style={style} className={`main__item ${outlined ? 'outlined' : ''} ${className ?? ''}`}>
            {children}
        </div>
    );
};

export default Paper;