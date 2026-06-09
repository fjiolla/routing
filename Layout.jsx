import Product from '../test2/src/Product.jsx'
import { Outlet } from 'react-router-dom'

function Layout() {
    return (
        <>
        <Product />
        <Outlet />
        </>
    )
}

export default Layout;