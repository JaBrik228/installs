import { NavLink } from "react-router-dom";
import "./menuButton.scss";

const MenuButton = ({ href, children }) => {
    return (
        <NavLink
            to={href}
            className={({ isActive }) =>
                `main__aside-item ${isActive ? "selected" : null}`
            }
        >
            <h4>{children}</h4>
        </NavLink>
    );
};

export default MenuButton;
