import "./balance.scss";

import { ReactComponent as WalletIcon } from "../../resources/icons/walletIcon.svg";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBalance } from "../../redux/slices/userSlice";
import useShowLoading from "../../hooks/useShowLoading";

// const balanceAmount = 200;

const Balance = ({ color, withoutIcon }) => {
    const colorClassName = color ? `balance-${color}` : "";

    const { balance, status } = useSelector((state) => state.user);

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchBalance());
    }, []);

    const setLoading = useShowLoading();

    useEffect(() => {
        setLoading(status === "loading");
    }, [status]);

    return (
        <>
            <div className={`balance ${colorClassName}`}>
                {withoutIcon ? null : <WalletIcon />}
                <span>{balance && status === "idle" ? balance : 0} $</span>
            </div>
        </>
    );
};

export default Balance;
