import { useEffect, useState } from "react";

import AuthInput from "../inputs/authInput/AuthInput";
import AuthLabel from "../labels/authLabel/AuthLabel";
import ModalWindow from "../modalWindow/ModalWindow";

import InstallsService from "../../services/InstallsService";
import convertDollarsToBtc from "../../utils/convertDollarsToBtc";

const { getWalletAddress } = new InstallsService();

const WalletAddressModal = ({ isOpen, handleClose, depositValue }) => {
    const [walletAddress, setWalletAddress] = useState("");
    const [convertedValue, setConvertedValue] = useState("");

    const [convertStatus, setConvertStatus] = useState("idle");
    const [walletAddressStatus, setWalletAddressStatus] = useState("idle");

    useEffect(() => {
        if (!isOpen) return;

        setWalletAddressStatus("loading");
        getWalletAddress()
            .then((data) => {
                setWalletAddress(data.wallet);
                setWalletAddressStatus("idle");
            })
            .catch(() => {
                setWalletAddressStatus("error");
            });
    }, [isOpen]);

    const getConvertedValue = async () => {
        try {
            const convertedValue = await convertDollarsToBtc(depositValue);
            setConvertStatus("idle");
            setConvertedValue(convertedValue);
        } catch {
            setConvertStatus("error");
            setConvertedValue(0);
        }
    };

    useEffect(() => {
        if (!isOpen) return;

        setConvertStatus("loading");
        getConvertedValue();
    }, [isOpen]);

    const walletAddressLoading = walletAddressStatus === "loading";
    const convertLoading = convertStatus === "loading";

    return (
        <ModalWindow
            style={{
                padding: "60px 0",
            }}
            bgColor="dark"
            withBg
            title="Пополнение баланса"
            isOpen={isOpen}
            handleModalClose={handleClose}
            position="center"
        >
            <AuthLabel>Ваш персональный BTC адрес</AuthLabel>
            <AuthInput
                isLoading={walletAddressLoading}
                disabled
                value={walletAddress}
                placeholder="BTC адрес"
            />

            <AuthLabel>Итого необходимо отправить (BTC)</AuthLabel>
            <AuthInput
                isLoading={convertLoading}
                disabled
                value={convertedValue}
                placeholder="Сумма"
            />
        </ModalWindow>
    );
};

export default WalletAddressModal;
