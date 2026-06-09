import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createRoutesFromElements, RouterProvider, Route } from 'react-router-dom'
import Layout from '../Layout.jsx'
import Category from '../components/Headers/Category.jsx'
import Men from '../components/Headers/Men'
import Sale from '../components/Headers/Sale'
import Trending from '../components/Headers/Trending'
import Women from '../components/Headers/Women'

/*
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children= [
      {
      path: '/category',
      element: <Category />
    }, {
      path: '/men',
      element: <Men />
    }, {
      path: '/women',
      element: <Women/>
    }, {
      path: '/trending',
      element: <Trending/>
    }, {
      path: '/sale',
      element: <Sale/>
    }
    ]
  }
])
  */

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>}>
      <Route path='/category/:id?' element={<Category/>}></Route>
      <Route path='/men' element={<Men/>}></Route>
      <Route path='/women' element={<Women/>}></Route>
      <Route path='/trending' element={<Trending/>}></Route>
      <Route path='/sale' element={<Sale/>}></Route>
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
