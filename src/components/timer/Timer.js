import { useEffect, useState } from "react";

const Timer = ({ startDate: date, isRunning }) => {
    const [startDate, setStartDate] = useState(date);

    const [hours, setHours] = useState("00");
    const [minutes, setMinutes] = useState("00");
    const [seconds, setSeconds] = useState("00");

    const toTimeFormat = (time) => {
        if (time <= 9) {
            return `0${time}`;
        }

        return time;
    };

    const toHours = (timeMilisecs) => {
        return Math.floor(timeMilisecs / 1000 / 60 / 60);
    };
    const toMinutes = (timeMilisecs) => {
        return Math.floor((timeMilisecs / 1000 / 60) % 60);
    };
    const toSeconds = (timeMilisecs) => {
        return Math.floor((timeMilisecs / 1000) % 60);
    };

    useEffect(() => {
        const timeInterval = setInterval(() => {
            const currDate = new Date() - startDate;

            setHours(toTimeFormat(toHours(currDate)));
            setMinutes(toTimeFormat(toMinutes(currDate)));
            setSeconds(toTimeFormat(toSeconds(currDate)));

            if (!isRunning) {
                clearInterval(timeInterval);
            }
        }, 1000);

        return () => {
            clearInterval(timeInterval);
        };
    }, [isRunning]);

    return <>{`${hours}:${minutes}:${seconds}`}</>;
};

export default Timer;
