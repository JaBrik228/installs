import "./depositBlock.scss";

import depositBlockConfig from "../../configs/depositBlock.config";

import BlockItem from "../blockItem/BlockItem";
import MainButton from "../buttons/mainButton/MainButton";
import Balance from "../balance/Balance";

const DepositBlock = ({ justifyContent, withoutIcon }) => {
    const wrapperClassName = `main__nav-item-btns ${
        justifyContent ? `main__nav-item-btns-${justifyContent}` : ""
    }`;

    return (
        <BlockItem
            className="deposit"
            bgImage={depositBlockConfig.bgImage}
            icon={depositBlockConfig.icon}
            title={depositBlockConfig.title}
            isActive
        >
            <div className={wrapperClassName}>
                {/* <MainButton className='main__item-btn-first' isSelected>200 $</MainButton> */}
                <Balance color="dark" withoutIcon={withoutIcon} />
                <MainButton isLink href={"#"}>
                    Пополнить
                </MainButton>
            </div>
        </BlockItem>
    );
};

export default DepositBlock;
