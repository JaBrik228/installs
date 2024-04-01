import { Fragment, useEffect } from "react";
import BlockItem from "../../blockItem/BlockItem";
import DepositBlock from "../../depositBlock/DepositBlock";
import MainLayout from "../../layouts/mainLayout/MainLayout";
import fastNavItems from "./fastNavItems";
import PromotionCard from "../../promotionCard/PromotionCard";
import NewsCard from "../../newsCard/NewsCard";
import { useDispatch, useSelector } from "react-redux";
import { fetchNews } from "../../../redux/slices/newsSlice";
import LoadingSpinner from "../../loadingSpinner/LoadingSpinner";

const HomePage = () => {
    const {news, status} = useSelector((state) => state.news);

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchNews());
    }, []);

    const blockItems = fastNavItems.map(({type, content, icon, bgImage, title, href}, i) => {
        if (type === 'deposit') {
            return (
                <Fragment key={i}>
                    {content}
                </Fragment>
            );
        }

        return (
            <BlockItem href={href} key={i} isLink icon={icon} bgImage={bgImage} title={title} />
        );
    });

    const newsItems = status === 'idle' ? news.map(({title, text, is_readed: isReaded, date}) => {
        return <NewsCard title={title} descr={text} isReaded={isReaded} time={date}/>
    }) : null;

    const loading = status === 'loading' ? <LoadingSpinner/> : null;

    return (
        <>
            <MainLayout>
                {blockItems}

                <PromotionCard title={`hell`} descr='Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolor, suscipit. Maiores alias esse optio amet, ab distinctio unde molestiae odio, suscipit eligendi nam error dolorum doloribus ducimus excepturi fuga inventore.' buttonText='8 march'/>
                {newsItems}
            </MainLayout>
            {loading}
        </>
    );
};

export default HomePage;
