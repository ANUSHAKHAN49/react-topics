import './App.css'
import {createBrowserRouter ,  RouterProvider} from 'react-router'
import Home from './pages/Home'
import Register from './pages/Register'
import SignIn from './pages/SignIn'

function App() {
  const router  =  createBrowserRouter ( [
    {path:'/',
      element:<><Home></Home></>
    },
    {path:'/register',
      element:<><Register></Register></>


    }, 
    {
      path:'/signin',
      element: <><SignIn></SignIn></>
    },
    
  ])

  return (
    <>
<RouterProvider router={router} />
    </>
  )
}

export default App
