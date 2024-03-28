import "./mainLayout.scss";

import BackButton from "../../buttons/backButton/BackButton";
import LeftMenu from "../../leftMenu/LeftMenu";

const MainLayout = ({ children }) => {
    return (
        <main>
            <section class="main">
                <div class="container">
                    <div class="main__body">
                        <LeftMenu />

                        <div class="main__block">
                            <BackButton />
                            <div class="main__content">{children}</div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default MainLayout;
