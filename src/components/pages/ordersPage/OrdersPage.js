import "./ordersPage.scss";

import { useEffect, useState } from "react";

import MainLayout from "../../layouts/mainLayout/MainLayout";
import Table from "../../table/Table";
import TableRow from "../../table/TableRow";
import TableData from "../../table/TableData";
import Timer from "../../timer/Timer";
import IconButton from "../../buttons/iconButton/IconButton";
import ButtonGroup from "../../buttons/buttonGroup/ButtonGroup";

import { ReactComponent as TimeIcon } from "../../../resources/icons/timeIcon.svg";
import { ReactComponent as PlayIcon } from "../../../resources/icons/ordersPage/playIcon.svg";
import { ReactComponent as PauseIcon } from "../../../resources/icons/ordersPage/pauseIcon.svg";
import { ReactComponent as CashDebitIcon } from "../../../resources/icons/depositPage/cashDebitIcon.svg";
import { ReactComponent as StopIcon } from "../../../resources/icons/ordersPage/stopIcon.svg";
import { ReactComponent as EditIcon } from "../../../resources/icons/ordersPage/editIcon.svg";
import OrdersEditModal from "./OrdersEditModal";
import InstallsService from "../../../services/InstallsService";
import useShowLoading from "../../../hooks/useShowLoading";
import MainButton from "../../buttons/mainButton/MainButton";

const columns = [
    {
        name: "Дата",
        icon: <TimeIcon />,
    },
    {
        name: "Тариф",
        icon: <CashDebitIcon />,
    },
    {
        name: "Количество",
        icon: <TimeIcon />,
    },
    {
        name: "Статус",
        icon: null,
    },
    {
        name: "",
        icon: null,
    },
];

const statusList = {
    rinning: "В процессе",
    paused: "Приостановлен",
    on_check: "На проверке",
    completed: "Завершен",
};

const { getOrderHistory } = new InstallsService();

const OrdersPage = () => {
    const [data, setData] = useState([]);
    const [status, setStatus] = useState("idle");
    const [page, setPage] = useState(1);
    const [pagesCount, setPagesCount] = useState();

    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const showLoading = useShowLoading();

    useEffect(() => {
        setStatus("loading");
        getOrderHistory(page)
            .then((data) => {
                const newOrders = data.orders_history;
                const pagesCount = data.page_count;

                setPagesCount(pagesCount);
                setData((oldOrders) => [...oldOrders, ...newOrders]);
                setStatus("idle");
            })
            .catch(() => {
                setStatus("error");
            });
    }, [page]);

    useEffect(() => {
        showLoading(status === "loading");
    }, [status]);

    const toggleAction = (itemId) => {
        setData((data) => {
            const items = data.map((item) => {
                if (item.id === itemId) {
                    return {
                        ...item,
                        status: status === "running" ? "paused" : "running",
                    };
                }

                return item;
            });

            return items;
        });
    };

    const toggleModalOpen = () => {
        setIsEditModalOpen((isOpen) => !isOpen);
    };

    const items =
        status === "idle" && data.length ? (
            data.map(({ date, count, order_status, tariff_name, order_id }) => {
                return (
                    <TableRow size="default" key={order_id}>
                        <TableData>{date}</TableData>
                        <TableData>{tariff_name}</TableData>
                        <TableData>{count}</TableData>
                        <TableData>{statusList[order_status]}</TableData>
                        <TableData>
                            <ButtonGroup>
                                <IconButton
                                    onClick={() => toggleAction(order_id)}
                                    color="noBg"
                                    icon={
                                        order_status === "running" ? (
                                            <PauseIcon />
                                        ) : (
                                            <PlayIcon />
                                        )
                                    }
                                />
                                <IconButton
                                    color="noBg"
                                    icon={<StopIcon color="red" />}
                                />
                                <IconButton
                                    color="noBg"
                                    onClick={toggleModalOpen}
                                    icon={<EditIcon />}
                                />
                            </ButtonGroup>
                        </TableData>
                    </TableRow>
                );
            })
        ) : (
            <TableRow>
                <TableData colSpan={columns.length} variant="center">
                    История заказов пуста
                </TableData>
            </TableRow>
        );

    const loadMore = () => {
        setPage((page) => page + 1);
    };

    return (
        <MainLayout>
            <Table columns={columns}>{items}</Table>
            {page !== pagesCount ? (
                <MainButton onClick={loadMore} className="orders-more__btn">
                    Показать ещё
                </MainButton>
            ) : null}
            <OrdersEditModal
                isOpen={isEditModalOpen}
                handleModalClose={toggleModalOpen}
            />
        </MainLayout>
    );
};

export default OrdersPage;
