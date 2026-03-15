import { createBrowserRouter } from "react-router";
import { createElement } from "react";
import App from "./App";
import Layout from "./Layout";
import NotFound404 from "./pages/NotFound404";
import Products from "./pages/Products";
import Docs from "./pages/Docs";
import Blog from "./pages/Blog";

export default createBrowserRouter([
    { 
        path: "/", 
        Component: Layout,
        children: [
            { 
                path: "/",
                Component: App,
            },
            { path: "products", Component: Products },
            { path: "docs", Component: Docs },
            { path: "blog", Component: Blog },
        ],
        errorElement: createElement(NotFound404),
    },
]);