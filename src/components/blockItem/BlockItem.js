import "./blockItem.scss";

const BlockItem = ({ title, icon, bgImage, isActive, className, isLink, href, children }) => {
    const Component = isLink ? 'a' : 'div';

    return (
        <Component
            href={isLink ? href : ''}
            className={`main__nav-item ${
                isActive ? "selected" : ''
            } ${className ?? ''}`}
        >
            <div className="main__nav-item-title">
                {icon}
                <h6>{title}</h6>
            </div>
            {children}
            <img src={bgImage} alt="" />
        </Component>
    );
};

export default BlockItem;
