import './newsCard.scss';

import { useState } from 'react';

import Paper from "../paper/Paper"
import TimeItem from '../timeItem/TimeItem';
import MainButton from '../buttons/mainButton/MainButton';


const NewsCard = ({title, descr, time, isReaded}) => {
    const [isNewsReaded, setIsNewsReaded] = useState(isReaded);

    const buttonText = isNewsReaded ? 'Прочитано' : 'Прочитать';

    const toggleNewsReaded = () => {
        setIsNewsReaded(isReaded => !isReaded);
    };

    return (
        <Paper style={{
            gridRow: 'span 1'
        }}>
            <div className="main__item-text">
                <h3>{title}</h3>
                <p>{descr}</p>
            </div>
            <div className="main__item-info">
                <TimeItem time={time} />
                <MainButton onClick={toggleNewsReaded} isSelected={isNewsReaded}>{buttonText}</MainButton>
            </div>
        </Paper>
    );
};

export default NewsCard;