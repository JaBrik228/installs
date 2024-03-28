import Menu from "../menu/Menu";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "../pages/homePage/HomePage";

const App = () => {
    return (
        <BrowserRouter>
            <Menu />
            <Routes>
                <Route path="/home" element={<HomePage />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;
