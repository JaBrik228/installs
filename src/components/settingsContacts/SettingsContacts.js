import "./settingsContacts.scss";

import Paper from "../paper/Paper";
import TextTitle from "../texts/textTitle/TextTitle";
import IconButton from "../buttons/iconButton/IconButton";

import { ReactComponent as TelegramIcon } from "../../resources/icons/socials/telegram.svg";

const SettingsContacts = ({ className }) => {
    return (
        <Paper
            className={`settings-company__contacts ${className ?? ""}`}
            color="dark"
        >
            <TextTitle color="gold">Наши контакты</TextTitle>

            <div className="settings-company__contacts-wrapper">
                <IconButton rightIcon={<TelegramIcon />}>
                    Мы в телеграм
                </IconButton>
            </div>
        </Paper>
    );
};

export default SettingsContacts;
