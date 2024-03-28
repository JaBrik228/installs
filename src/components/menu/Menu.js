import "./menu.scss";

import { ReactComponent as Logo } from "../../resources/icons/logo.svg";

import menuList from "./menuList";

const Menu = () => {
    const menuItems = menuList.map(({ type, content, href }) => {
        if (type === "notifications") {
            return <li>{content}</li>;
        }
        return (
            <li>
                <a href={href}>{content}</a>
            </li>
        );
    });

    return (
        <header className="header">
            <div className="container">
                <div className="header__menu">
                    <div className="header__top">
                        <div className="logo">
                            <a href="/#">
                                <Logo />
                            </a>
                        </div>
                        <ul className="header__account-info">{menuItems}</ul>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Menu;
