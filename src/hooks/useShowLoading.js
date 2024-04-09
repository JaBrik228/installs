import { setLoading } from "../redux/slices/loadingSlice";
import store from "../redux/store";

export default function useShowLoading() {
    const { dispatch } = store;

    return (isLoading) => {
        dispatch(setLoading(isLoading));
    };
}
