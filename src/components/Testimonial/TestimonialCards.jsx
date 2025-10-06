import React from "react";
import { motion } from "framer-motion";
import { itemVariants } from "../../../constants";

const TestimonialCard = ({ quote, name, image }) => (
     <motion.div 
        variants={itemVariants}
        className="bg-[#2a2a2a] p-8 rounded-lg text-center flex flex-col items-center"
     >
        <img src={image} alt={name} className="w-24 h-24 rounded-full object-cover mb-6 border-4 border-[#E50914]" />
        <p className="text-[#F5F5F5]/90 italic text-lg mb-6">"{quote}"</p>
        <h4 className="font-['Bebas_Neue'] text-2xl tracking-wider text-[#E50914] uppercase">{name}</h4>
    </motion.div>
);

export default TestimonialCard;