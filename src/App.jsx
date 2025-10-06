import { Outlet } from "react-router-dom"
import Header from "./components/Header/Header"
import Footer from "./components/Footer/Footer"
import { AnimatePresence, motion } from 'framer-motion';

function App() {


  return (
    <div className="bg-[#1A1A1A] text-[#F5F5F5] font-['Roboto_Condensed'] scroll-smooth">
      <Header/>
      <main>
        <AnimatePresence mode="wait">
            <motion.div
                key={location.pathname}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
            >
                <Outlet /> 
            </motion.div>
        </AnimatePresence>
      </main>
      <Footer/>
    </div>
  )
}

export default App
