import "./menu.scss";

import { ReactComponent as Logo } from "../../resources/icons/logo.svg";

import menuList from "./menuList";
import { useSelector } from "react-redux";

const Menu = () => {
    const {isAuth} = useSelector(state => state.auth);

    const menuItems = menuList.map(({ type, content, href }, i) => {
        if (type === "notifications") {
            return <li key={i}>{content}</li>;
        }
        return (
            <li key={i}>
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
                        {isAuth ? <ul className="header__account-info">{menuItems}</ul> : null}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Menu;
