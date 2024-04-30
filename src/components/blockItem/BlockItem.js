import "./blockItem.scss";

const BlockItem = ({
    title,
    icon,
    bgImage,
    bgImageStyle,
    isActive,
    withoutMobileVersion,
    className,
    isLink,
    href,
    children,
}) => {
    const withoutMobileVersionClass = !withoutMobileVersion
        ? "main__nav-item-mobile"
        : "";

    const Component = isLink ? "a" : "div";

    return (
        <Component
            href={isLink ? href : ""}
            className={`main__nav-item ${withoutMobileVersionClass} ${
                isActive ? "selected" : ""
            } ${className ?? ""}`}
        >
            <div className="main__nav-item-title">
                {icon}
                <h6>{title}</h6>
            </div>
            {children}
            <img style={bgImageStyle} src={bgImage} alt="" />
        </Component>
    );
};

export default BlockItem;
