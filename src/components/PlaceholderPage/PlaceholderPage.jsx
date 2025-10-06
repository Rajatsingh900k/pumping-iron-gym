import React from "react";
import { motion } from "framer-motion";

const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8 } }
};

const PlaceholderPage = ({ title, content }) => (
    <div className="min-h-screen bg-[#1A1A1A] pt-40 pb-20 flex items-center justify-center">
        <div className="text-center text-white container mx-auto px-4">
            <motion.div initial="hidden" animate="visible" variants={fadeIn}>
                <h1 className="font-['Anton'] text-6xl sm:text-7xl uppercase text-[#E50914] mb-4">{title}</h1>
                <p className="text-xl text-[#F5F5F5]/80 max-w-3xl mx-auto">{content}</p>
            </motion.div>
        </div>
    </div>
);

export default PlaceholderPage;
