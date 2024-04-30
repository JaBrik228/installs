import "./settingsPage.scss";

import { useState } from "react";

import MainLayout from "../../layouts/mainLayout/MainLayout";
import Paper from "../../paper/Paper";
import SettingsBlockItem from "../../settingsBlockItem/SettingsBlockItem";
import IconButton from "../../buttons/iconButton/IconButton";
import SettingsContacts from "../../settingsContacts/SettingsContacts";
import MainButton from "../../buttons/mainButton/MainButton";
import InputSelect from "../../inputs/select/Select";
import AuthInput from "../../inputs/authInput/AuthInput";
import TextTitle from "../../texts/textTitle/TextTitle";
import ChangePasswordForm from "../../changePasswordForm/ChangePasswordForm";

import passwordBgImage from "../../../resources/images/settings/lockImage.png";
import rulesBgImage from "../../../resources/images/settings/attentionImage.png";

import { ReactComponent as LogoutIcon } from "../../../resources/icons/settingsPage/logoutIcon.svg";

import reloadAndClearLocalStorage from "../../../utils/reloadAndClearLocalStorage";
import ModalWindow from "../../modalWindow/ModalWindow";
import RulesModal from "../../rulesModal/RulesModal";

const SettingsPage = () => {
    const [isPasswordResetOpen, setIsPasswordResetOpen] = useState(false);
    const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);

    const togglePasswordResetModal = () => {
        setIsPasswordResetOpen((isOpen) => !isOpen);
    };

    const toggleRulesModalOpen = () => {
        setIsRulesModalOpen((isOpen) => !isOpen);
    };

    return (
        <>
            <MainLayout>
                <div className="settings__wrapper">
                    <div className="settings-paper__wrapper">
                        <Paper className="settings-paper" color="dark">
                            <TextTitle color="gold">Ваши контакты</TextTitle>

                            <div className="settings-contact__wrapper">
                                <InputSelect
                                    name="contactType"
                                    className="settings-contact__select"
                                    placeholder={"Соцсеть"}
                                    options={[
                                        { value: "jabber", label: "Jabber" },
                                        {
                                            value: "telegram",
                                            label: "Telegram",
                                        },
                                    ]}
                                />
                                <AuthInput type="text" placeholder="Контакт" />
                            </div>
                        </Paper>
                        <SettingsContacts className="settings-paper" />
                    </div>
                    <div className="settings-actions__wrapper">
                        <SettingsBlockItem
                            bgImageStyle={{
                                left: "auto",
                                right: "0",
                                transform: "none",
                            }}
                            title="Пароль"
                            bgImage={passwordBgImage}
                        >
                            <MainButton
                                onClick={togglePasswordResetModal}
                                className="settings-actions__button"
                            >
                                Сменить пароль
                            </MainButton>
                        </SettingsBlockItem>
                        <SettingsBlockItem
                            bgImageStyle={{
                                left: "auto",
                                right: "5%",
                                transform: "none",
                            }}
                            title="Правила сервиса"
                            bgImage={rulesBgImage}
                        >
                            <MainButton
                                onClick={toggleRulesModalOpen}
                                className="settings-actions__button"
                            >
                                Прочитать
                            </MainButton>
                        </SettingsBlockItem>
                        <IconButton
                            onClick={() => {
                                reloadAndClearLocalStorage();
                            }}
                            className="settings-actions__logout"
                            icon={
                                <LogoutIcon className="settings-actions__logout-icon" />
                            }
                            isSelected
                        >
                            Выйти из учётной записи
                        </IconButton>
                    </div>
                </div>
            </MainLayout>

            <ChangePasswordForm
                handleClose={togglePasswordResetModal}
                isOpen={isPasswordResetOpen}
            />

            <RulesModal
                isOpen={isRulesModalOpen}
                handleModalClose={toggleRulesModalOpen}
            />
        </>
    );
};

export default SettingsPage;
