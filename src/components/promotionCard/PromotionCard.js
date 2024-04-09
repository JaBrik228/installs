import MainButton from "../buttons/mainButton/MainButton";
import Paper from "../paper/Paper";

import { useMediaQuery } from "react-responsive";

const PromotionCard = ({ title, descr, buttonText }) => {
    const isMobile = useMediaQuery({ maxWidth: 768 });

    return (
        <Paper
            style={{
                gridRow: "span 2",
            }}
            outlined
        >
            <div className="main__item-text">
                <h3>{title}</h3>
                <p>{descr}</p>
            </div>
            <MainButton
                style={{
                    position: "absolute",
                    bottom: isMobile ? "20px" : "37px",
                    right: isMobile ? "20px" : "47px",
                }}
                isSelected
            >
                {buttonText}
            </MainButton>
        </Paper>
    );
};

export default PromotionCard;
