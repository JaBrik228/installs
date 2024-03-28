import "./blockItem.scss";

const BlockItem = ({ title, icon, image, isActive, children }) => {
    return (
        <div
            className={`main__nav-item ${
                isActive ? "nav-item-selected" : null
            }`}
        >
            <div className="main__nav-item-title">
                {icon}
                <h6>{title}</h6>
            </div>
            {/* <div className="main__nav-item-btns">
                <a href="" className="btn main__item-btn-first">
                    15.000 ₽
                </a>
                <a href="" className="btn main__item-btn-second">
                    Пополнить
                </a>
            </div> */}
            {children}
            <img src={image} alt="" />
        </div>
    );
};

export default BlockItem;
