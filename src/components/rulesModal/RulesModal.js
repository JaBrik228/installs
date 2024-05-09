import "./rulesModal.scss";

import { useSelector, useDispatch } from "react-redux";

import { setIsRulesModalOpen } from "../../redux/slices/modalsSlice";

import MainButton from "../buttons/mainButton/MainButton";
import ModalWindow from "../modalWindow/ModalWindow";
import TextSubtitle from "../texts/textSubtitle/TextSubtitle";

const RulesModal = () => {
    const { isRulesModalOpen } = useSelector((state) => state.modals);

    const dispatch = useDispatch();

    const handleModalClose = () => {
        dispatch(setIsRulesModalOpen(false));
    };

    return (
        <ModalWindow
            size="big"
            style={{
                padding: "60px 0 30px 0",
            }}
            isOpen={isRulesModalOpen}
            title="Правила сервиса"
            handleModalClose={handleModalClose}
            position="center"
            withBg
        >
            <TextSubtitle>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Maiores cum ut vel omnis, iusto iure nisi sed atque consectetur
                iste corporis tempore magni quisquam voluptate minus sequi
                mollitia dolorum distinctio.
            </TextSubtitle>
            <div className="rules-modal__btns-wrapper">
                <MainButton onClick={handleModalClose}>Закрыть</MainButton>
            </div>
        </ModalWindow>
    );
};

export default RulesModal;
