import "./homePage.scss";

import { Fragment, useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { fetchNews } from "../../../redux/slices/newsSlice";

import { useMediaQuery } from "react-responsive";

import BlockItem from "../../blockItem/BlockItem";
import MainLayout from "../../layouts/mainLayout/MainLayout";
import fastNavItems from "./fastNavItems";
import PromotionCard from "../../promotionCard/PromotionCard";
import NewsCard from "../../newsCard/NewsCard";
import useShowLoading from "../../../hooks/useShowLoading";

const HomePage = () => {
    const { news, status } = useSelector((state) => state.news);

    const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

    const dispatch = useDispatch();

    const setLoading = useShowLoading();

    useEffect(() => {
        setLoading(status === "loading");
    }, [status]);

    useEffect(() => {
        dispatch(fetchNews());
    }, []);

    const filtredItems = fastNavItems.filter(({ type }) => {
        if (type === "deposit" && isMobile) {
            return false;
        }

        return true;
    });

    const blockItems = filtredItems.map(
        ({ type, content, icon, bgImage, title, href }, i) => {
            if (type === "deposit") {
                return <Fragment key={i}>{content}</Fragment>;
            }

            return (
                <BlockItem
                    href={href}
                    key={i}
                    isLink
                    icon={icon}
                    bgImage={bgImage}
                    title={title}
                />
            );
        }
    );

    const newsItems =
        status === "idle"
            ? news.map(({ title, text, is_readed: isReaded, date }, i) => {
                  return (
                      <NewsCard
                          key={i}
                          title={title}
                          descr={text}
                          isReaded={isReaded}
                          time={date}
                      />
                  );
              })
            : null;

    return (
        <>
            <MainLayout>
                <div className="nav_items">{blockItems}</div>

                <PromotionCard
                    title={`Акция`}
                    descr="Какая-то акция..."
                    buttonText="До 8 марта"
                />
                {newsItems}
            </MainLayout>
        </>
    );
};

export default HomePage;
