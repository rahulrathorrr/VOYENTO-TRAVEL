import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import About from './Pages/About'
import Solutions from './Pages/Solutions'
import HowItWorks from './Pages/HowItWorks'
import WhyVoyento from './Pages/WhyVoyento'
import OurTeam from './Pages/OurTeam'
import Blog from './Pages/Blog'
import Contact from './Pages/Contact'
import PrivacyPolicy from './Pages/PrivacyPolicy'
import TermsConditions from './Pages/TermsConditions'

const App = () => {
  const router= createBrowserRouter([
    {
    path: '/',
    element: <AppLayout/>,
    errorElement: <ErrorPage/>,
    children:[
      {
        path:'/',
        element: <Home/>
      },
      {
        path:'/about-us',
        element: <About/>
      },
      {
        path:'/our-solutions',
        element: <Solutions/>
      },
      {
        path:'/how-it-works',
        element: <HowItWorks/>
      },
      {
        path:'/why-voyento',
        element: <WhyVoyento/>
      },
      {
        path:'/our-team',
        element: <OurTeam/>
      },
      {
        path:'/blog',
        element: <Blog/>
      },
      {
        path:'/contact-us',
        element: <Contact/>
      },
      {
        path:'/privacy-policy',
        element: <PrivacyPolicy/>
      },
      {
        path:'/terms',
        element: <TermsConditions/>
      },
    ]
    }

  ])
  return (
    <div>
     <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App