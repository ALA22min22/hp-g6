import { createBrowserRouter } from "react-router";
import Home from "../Layout/Home";
import MiddleHome from "../Pages/MiddleHome";
import ChetagoryNews from "../Pages/ChetagoryNews";



const router = createBrowserRouter([
    {
        path: '/',
        Component: Home,
        children: [
            {
                path: '',
                Component: MiddleHome   // prathomik vabe home page dekhale khali page thakbe.
            },
            {
                path: '/chetagory/:id',
                loader: () => fetch('/news.json'),
                Component: ChetagoryNews
            },

        ]
    },
    {
        path: '/auth',
        element: <h3>Auth page</h3>
    },
    {
        path: '/news',
        element: <h3>News page</h3>
    },
    {
        path: '/*',
        element: <h3>Error-Page-404</h3>
    },
])

export default router;