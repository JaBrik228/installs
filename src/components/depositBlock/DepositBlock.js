import './depositBlock.scss';

import depositBlockConfig from '../../configs/depositBlock.config';

import BlockItem from "../blockItem/BlockItem"
import MainButton from "../buttons/mainButton/MainButton"
import Balance from '../balance/Balance';



const DepositBlock = () => {
    return (
        <BlockItem 
            className='deposit' 
            bgImage={depositBlockConfig.bgImage} 
            icon={depositBlockConfig.icon} 
            title={depositBlockConfig.title} 
            isActive
        >
            <div className="main__nav-item-btns">
                {/* <MainButton className='main__item-btn-first' isSelected>200 $</MainButton> */}
                <Balance color='dark'/>
                <MainButton isLink href={'#'}>Пополнить</MainButton>
            </div>
        </BlockItem>
    );
}

export default DepositBlock;