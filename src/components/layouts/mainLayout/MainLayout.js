import "./mainLayout.scss";

import BackButton from "../../buttons/backButton/BackButton";
import LeftMenu from "../../leftMenu/LeftMenu";

import { useMediaQuery } from "react-responsive";

const MainLayout = ({ children }) => {
    const isMobile = useMediaQuery({ maxWidth: 768 });

    return (
        <main>
            <section className="main">
                <div className="container">
                    <div className="main__body">
                        {!isMobile ? <LeftMenu /> : null}

                        <div className="main__block">
                            {!isMobile ? <BackButton /> : null}
                            <div className="main__content">{children}</div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default MainLayout;
