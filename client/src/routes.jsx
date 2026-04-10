import Hero from "./pages/Hero.jsx";
import {
    FORM_ROUTE,
    MAIN_ROUTE,
} from "./utils/consts.js";
import FormPage from "./pages/FormPage.jsx";


export const routes = [
    {
        path: MAIN_ROUTE,
        Component: Hero
    },
    {
        path: FORM_ROUTE,
        Component: FormPage
    },
];