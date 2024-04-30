import "./backButton.scss";
import MainButton from "../mainButton/MainButton";
import { ReactComponent as BackIcon } from "../../../resources/icons/backIcon.svg";

const BackButton = ({ onClick }) => {
    return (
        <MainButton onClick={onClick} className="back-btn" isSelected>
            <BackIcon />
        </MainButton>
    );
};

export default BackButton;
