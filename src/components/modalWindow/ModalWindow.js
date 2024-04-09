import "./modalWindow.scss";

import TextTitle from "../texts/textTitle/TextTitle";

const ModalWindow = ({
    title,
    size,
    position,
    withBg,
    isOpen,
    handleModalClose,
    style,
    children,
}) => {
    const isBg = withBg;

    const modalSize = size ? `modal-${size}` : "";
    const modalPosition = position
        ? position
              .split(" ")
              .map((position) => {
                  return `modal-${position}`;
              })
              .join(" ")
        : "";

    return (
        <>
            {isOpen ? (
                <>
                    {isBg ? (
                        <div
                            className={`modal-bg`}
                            onClick={handleModalClose}
                        />
                    ) : null}
                    <div
                        style={style}
                        className={`modal ${modalSize} ${modalPosition}`}
                    >
                        <div className="modal-content">
                            <TextTitle className="modal-title" component="h2">
                                {title}
                            </TextTitle>
                            {children}
                        </div>
                    </div>
                </>
            ) : null}
        </>
    );
};

export default ModalWindow;
