import "./notificationsButton.scss";
import { ReactComponent as NotificationsIcon } from "../../../resources/icons/notifications.svg";

const isNotificationsActive = true;

const NotificationsButton = () => {
    return (
        <button
            className={`notifications ${
                isNotificationsActive ? "notifications_active" : null
            }`}
        >
            <NotificationsIcon />
        </button>
    );
};

export default NotificationsButton;
