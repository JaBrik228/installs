import "./balance.scss";

import { ReactComponent as WalletIcon } from "../../resources/icons/walletIcon.svg";

const balanceAmount = 200;

const Balance = () => {
    return (
        <div className="balance">
            <WalletIcon />
            <span>{balanceAmount} $</span>
        </div>
    );
};

export default Balance;
