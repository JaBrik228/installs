import "./leftMenu.scss";

import MenuButton from "../buttons/menuButton/MenuButton";
import leftMenuList from "./leftMenuList";

const LeftMenu = () => {
    const leftMenuItems = leftMenuList.map(({ title, icon, href }) => {
        return (
            <MenuButton href={href}>
                {icon} {title}
            </MenuButton>
        );
    });

    return (
        <div class="main__aside">
            <div class="main__aside-block">{leftMenuItems}</div>
        </div>
    );
};

export default LeftMenu;
