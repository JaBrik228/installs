import "./settingsContacts.scss";

import Paper from "../paper/Paper";
import TextTitle from "../texts/textTitle/TextTitle";
import IconButton from "../buttons/iconButton/IconButton";

import contacts from "../../configs/contacts.config";

import { ReactComponent as TelegramIcon } from "../../resources/icons/socials/telegram.svg";

const SettingsContacts = ({ className }) => {
    const contactItems = contacts.map(({ text, icon }) => (
        <IconButton
            className="settings-company__contacts-wrapper-item"
            rightIcon={icon}
        >
            {text}
        </IconButton>
    ));

    return (
        <Paper
            className={`settings-company__contacts ${className ?? ""}`}
            color="dark"
        >
            <TextTitle color="gold">Наши контакты</TextTitle>

            <div className="settings-company__contacts-wrapper">
                {contactItems}
            </div>
        </Paper>
    );
};

export default SettingsContacts;
