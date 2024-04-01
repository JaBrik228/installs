import instance from "../configs/api.config";

class InstallsService {
    _api = instance;

    userAuth = async (loginData) => {
        const response = await this._api.post('/post/userAuthorization', loginData);
        return response.data;
    } 

    userRegister = async (regData) => {
        const response = await this._api.post('/post/userRegistration', regData);
        return response.data;
    }

    getNews = async () => {
        const response = await this._api.get('/get/allNews');
        return response.data;
    }

    getBalance = async () => {
        const response = await this._api.get('/get/balance');
        return response.data;
    }

    logOut = async () => {
        const response = await this._api.post('/post/logout');
        return response.data;
    }
}

export default InstallsService;