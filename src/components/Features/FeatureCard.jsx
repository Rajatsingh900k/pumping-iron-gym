import React from "react";
import { motion } from "framer-motion";
import { itemVariants } from "../../../constants";
const FeatureCards = ({ icon, title, text }) => (
    <motion.div 
        variants={itemVariants}
        className="bg-[#2a2a2a] p-8 rounded-lg text-center border-t-4 border-transparent hover:border-[#E50914] transition-colors duration-300"
    >
        <i className={`${icon} text-5xl text-[#E50914] mb-6 inline-block`}></i>
        <h3 className="font-['Anton'] text-2xl uppercase text-white mb-3">{title}</h3>
        <p className="text-[#F5F5F5]/80 leading-relaxed">{text}</p>
    </motion.div>
);

export default FeatureCards;