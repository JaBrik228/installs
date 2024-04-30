import instance from "../configs/api.config";

class InstallsService {
    _api = instance;

    userAuth = async (loginData) => {
        const response = await this._api.post(
            "/post/userAuthorization",
            loginData
        );
        return response.data;
    };

    userRegister = async (regData) => {
        const response = await this._api.post(
            "/post/userRegistration",
            regData
        );
        return response.data;
    };

    getNews = async () => {
        const response = await this._api.get("/get/allNews");
        return response.data;
    };

    getOrderHistory = async () => {
        const response = await this._api.get("/get/ordersHistory");
        return response.data;
    };

    getOrderStatus = async (id) => {
        const response = await this._api.get(`/get/checkStatus/${id}`);
        return response.data;
    };

    getTransactionsHistory = async () => {
        const response = await this._api.get("/get/transactionsHistory");
        return response.data;
    };

    getTariffs = async () => {
        const response = await this._api.get("/get/tariffs");
        return response.data;
    };

    getBalance = async () => {
        const response = await this._api.get("/get/balance");
        return response.data;
    };

    logOut = async () => {
        const response = await this._api.post("/post/logout");
        return response.data;
    };

    getPromotions = async () => {
        const response = await this._api.get("/get/promotions");
        return response.data;
    };

    getWalletAddress = async () => {
        const response = await this._api.get("/get/walletAddress");
        return response.data;
    };

    uploadFile = async (file) => {
        const response = await this._api.post("/post/uploadFile", file);
        return response.data;
    };

    fetchBuying = async (data) => {
        const response = await this._api.post("/post/buying", data);
        return response.data;
    };
}

export default InstallsService;
