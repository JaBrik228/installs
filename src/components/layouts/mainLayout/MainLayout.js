import "./mainLayout.scss";

import BackButton from "../../buttons/backButton/BackButton";
import LeftMenu from "../../leftMenu/LeftMenu";

const MainLayout = ({ children }) => {
    return (
        <main>
            <section className="main">
                <div className="container">
                    <div className="main__body">
                        <LeftMenu />

                        <div className="main__block">
                            <BackButton />
                            <div className="main__content">{children}</div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default MainLayout;
