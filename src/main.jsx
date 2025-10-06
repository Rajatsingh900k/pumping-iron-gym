import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import LandingPage from './pages/LandingPage/LandingPage.jsx'
import About from './pages/About/About';
import TrainingProgram from './pages/TrainingProgram/TrainingProgram';
import ContactUs from './pages/ContactUs/ContactUs';


const router=createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App/>}>
      <Route path='' element={<LandingPage/>}/>
      <Route path="/about" element={<About />} />
      <Route path="/training" element={<TrainingProgram />} />
      <Route path="/contact" element={<ContactUs />} />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
