import axios from "axios";

const _apiUrl = 'http://savychk.fvds.ru/api';

const instance = axios.create({
  baseURL: _apiUrl,
  withCredentials: true,
});

export function setupAxiosInterceptors(store, setIsAuth) {
    instance.interceptors.response.use(
      response => response,
      error => {
        if (error.response && error.response.status === 401) {
          store.dispatch(setIsAuth(false));
        }
        console.log(error.response);
        return Promise.reject(error);
      }
    );
}

export default instance;
  