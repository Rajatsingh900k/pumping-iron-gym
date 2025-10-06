import React from "react";
import { motion } from "framer-motion";
import bgImage from '../../assets/hero.png';
import { containerVariants } from "../../../constants";


const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};
const Hero = () => (
    <section className="relative h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
        <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${bgImage})` }}
        ></div>

        <div className="relative z-20 text-center text-white px-4">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.h1 variants={itemVariants} className="font-['Anton'] text-5xl sm:text-7xl md:text-8xl lg:text-9xl uppercase tracking-wider">
                    Forge <span className="text-[#E50914]">Your</span> Body
                </motion.h1>
                <motion.p variants={itemVariants} className="font-['Bebas_Neue'] text-3xl sm:text-4xl md:text-5xl uppercase tracking-widest mt-4 text-[#F5F5F5]">
                    Unleash Your Inner Beast
                </motion.p>
                <motion.div variants={itemVariants} className="mt-10">
                    <a href="#price" className="bg-transparent border-2 border-[#E50914] text-white font-bold uppercase py-4 px-10 rounded-sm hover:bg-[#E50914] transition-all duration-300 text-lg transform hover:scale-105">
                        Start Transformation
                    </a>
                </motion.div>
            </motion.div>
        </div>
    </section>
);

export default Hero;