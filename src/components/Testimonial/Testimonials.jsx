import React from "react";
import { motion } from "framer-motion";
import TestimonialCard from "./TestimonialCards";
import { containerVariants, itemVariants } from "../../../constants";

const Testimonials = () => (
     <section className="py-20 bg-[#151515]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={containerVariants}
                className="text-center mb-16"
            >
                <motion.h2 variants={itemVariants} className="font-['Anton'] text-4xl sm:text-5xl uppercase text-white">Hear from our <span className="text-[#E50914]">Warriors</span></motion.h2>
            </motion.div>
            
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
                <TestimonialCard 
                    image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    quote="This gym changed my life. The trainers are relentless, the atmosphere is electric. I've never been stronger."
                    name="John D."
                />
                <TestimonialCard 
                    image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    quote="The community here is everything. Everyone pushes you to succeed. Pumping Iron feels like a second family."
                    name="Sarah K."
                />
                <TestimonialCard 
                    image="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    quote="Top-tier equipment and a no-excuses vibe. If you're serious about results, this is the only place to be."
                    name="Mike R."
                />
            </motion.div>
        </div>
    </section>
);

export default Testimonials