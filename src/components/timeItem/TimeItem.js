import './timeItem.scss';

import {ReactComponent as TimeIcon} from '../../resources/icons/timeIcon.svg';


const TimeItem = ({time}) => {
    return (
        <div className="time-item">
            <TimeIcon/> <span>{time}</span>
        </div>
    );
};

export default TimeItem;