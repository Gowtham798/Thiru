import { StrictMode} from 'react'
import { createRoot} from 'react-dom/client'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from'./Home.jsx'
import Login from'./Login.jsx'
import Count from'./Count.jsx'

const router=createBrowserRouter([
  {
    path:"/",
    element:<Home/>
  },
  {
    path:"/login",
    element:<Login/>
  },
  {
    path:"/count",
    element:<Count/>
  }
])

createRoot(document.getElementById('root')).render(
<StrictMode>
    <RouterProvider router={router}/>
    </StrictMode>
)
