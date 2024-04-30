import BinanceService from "../services/BinanceService";

const { getTicker } = new BinanceService();

export default async function convertDollarsToBtc(dollars) {
    const btcUsdt = await getTicker("BTCUSDT");
    return dollars / btcUsdt.price;
}
