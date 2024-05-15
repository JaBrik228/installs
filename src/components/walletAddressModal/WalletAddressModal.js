import "./walletAddressModal.scss";

import { useEffect, useState } from "react";

import AuthInput from "../inputs/authInput/AuthInput";
import AuthLabel from "../labels/authLabel/AuthLabel";
import ModalWindow from "../modalWindow/ModalWindow";

import InstallsService from "../../services/InstallsService";
import convertDollarsToBTC from "../../utils/convertDollarsToBTC";
import TextSubtitle from "../texts/textSubtitle/TextSubtitle";
import depositMethods from "../../configs/depositMethods.config";
import { useDispatch, useSelector } from "react-redux";
import BackButton from "../buttons/backButton/BackButton";
import {
    nextPage,
    prevPage,
    setCoin,
    setDepositValue,
    setNetwork,
} from "../../redux/slices/depositSlice";

const { getWalletAddress } = new InstallsService();

// -------------------------------- pages ---------------------------------

const GetWalletAddressView = () => {
    const { coin, network, depositValue } = useSelector(
        (state) => state.deposit
    );

    const [walletAddress, setWalletAddress] = useState("");
    const [convertedValue, setConvertedValue] = useState("");

    const [convertStatus, setConvertStatus] = useState("idle");
    const [walletAddressStatus, setWalletAddressStatus] = useState("idle");

    useEffect(() => {
        setWalletAddressStatus("loading");
        getWalletAddress(coin?.toLowerCase(), network?.toLowerCase())
            .then((data) => {
                setWalletAddress(data.wallet);
                setWalletAddressStatus("idle");
            })
            .catch(() => {
                setWalletAddressStatus("error");
            });
    }, []);

    const getConvertedValue = async () => {
        console.log(depositValue);

        if (coin === "BTC") {
            try {
                const convertedValue = await convertDollarsToBTC(
                    depositValue,
                    coin
                );
                setConvertedValue(convertedValue);
            } catch {
                setConvertStatus("error");
                setConvertedValue(0);
            }
        } else {
            setConvertedValue(depositValue);
        }

        setConvertStatus("idle");
    };

    useEffect(() => {
        setConvertStatus("loading");
        getConvertedValue();
    }, []);

    const walletAddressLoading = walletAddressStatus === "loading";
    const convertLoading = convertStatus === "loading";

    return (
        <>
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
        </>
    );
};

const ChooseDepositMethodView = () => {
    const dispatch = useDispatch();

    const depositMethodsItems = depositMethods.map(
        ({ method, icon, id, coin, network }) => (
            <div
                key={id}
                onClick={() => {
                    dispatch(setNetwork(network));
                    dispatch(setCoin(coin));

                    dispatch(nextPage());
                }}
                className="choose-wallet__item"
            >
                <TextSubtitle className="choose-wallet__item-title">
                    {icon} {method}
                </TextSubtitle>
            </div>
        )
    );

    return <>{depositMethodsItems}</>;
};

// -----------------------------------------------------------------

const pages = [<ChooseDepositMethodView />, <GetWalletAddressView />];

const WalletAddressModal = ({ isOpen, handleClose, depositValue }) => {
    const { page } = useSelector((state) => state.deposit);

    const dispatch = useDispatch();

    console.log(depositValue);

    useEffect(() => {
        if (!isOpen) return;

        dispatch(setDepositValue(+depositValue));
    }, [isOpen]);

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
            {page >= 1 ? (
                <BackButton
                    className="deposit__back-button"
                    onClick={() => dispatch(prevPage())}
                />
            ) : null}
            {pages[page]}
        </ModalWindow>
    );
};

export default WalletAddressModal;
