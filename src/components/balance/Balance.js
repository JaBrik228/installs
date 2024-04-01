import "./balance.scss";

import { ReactComponent as WalletIcon } from "../../resources/icons/walletIcon.svg";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBalance } from "../../redux/slices/userSlice";
import LoadingSpinner from "../loadingSpinner/LoadingSpinner";

// const balanceAmount = 200;

const Balance = ({color}) => {
    const colorClassName = color ? `balance-${color}` : '';

    const {balance, status} = useSelector(state => state.user);

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchBalance());
    }, []);

    const loading = status === 'loading' ? <LoadingSpinner/> : null;

    return (
        <>
            <div className={`balance ${colorClassName}`}>
                <WalletIcon />
                <span>{balance && status === 'idle' ? balance : 0} $</span>
            </div>
            {loading}
        </>
    );
};

export default Balance;
