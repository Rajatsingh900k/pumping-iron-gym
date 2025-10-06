import React from "react";
import { motion } from "framer-motion";
import { containerVariants,itemVariants } from "../../../constants";

const CallToAction = () => (
    <section className="py-20 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fGVufDB8fHx8fA%3D%3D')"}}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white bg-black/70 py-16 rounded-lg">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={containerVariants}
            >
                <motion.h2 variants={itemVariants} className="font-['Anton'] text-4xl sm:text-6xl uppercase">Your Transformation Awaits</motion.h2>
                <motion.p variants={itemVariants} className="text-[#F5F5F5]/80 mt-4 mb-8 max-w-2xl mx-auto text-xl">Stop waiting for tomorrow. The iron is calling. Forge your legacy today.</motion.p>
                <motion.div variants={itemVariants}>
                     <a href="#" className="bg-[#E50914] text-white font-bold uppercase py-4 px-10 rounded-sm hover:bg-[#FF4500] transition-all duration-300 text-lg transform hover:scale-105">
                        Join The Ranks
                    </a>
                </motion.div>
            </motion.div>
        </div>
    </section>
);

export default CallToAction;