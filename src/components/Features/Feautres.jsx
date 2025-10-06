import React from "react";
import { motion } from "framer-motion";
import FeatureCards from "./FeatureCard";
import { itemVariants, containerVariants } from "../../../constants";
const Features = () => (
    <section className="py-20 bg-[#1A1A1A]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={containerVariants}
                className="text-center mb-16"
            >
                <motion.h2 variants={itemVariants} className="font-['Anton'] text-4xl sm:text-5xl 
                    uppercase text-white">Why <span className="text-[#E50914]">Pumping Iron</span>
                </motion.h2>
                <motion.p variants={itemVariants} className="text-[#F5F5F5]/80 mt-4 max-w-2xl mx-auto">
                    We are more than just a gym. We are a community of dedicated individuals pushing the limits 
                    and achieving greatness.
                </motion.p>
            </motion.div>
            
            <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
                <FeatureCards 
                    icon="ri-fire-fill"
                    title="Elite Equipment"
                    text="State-of-the-art machines and free weights to challenge every muscle group and help you reach your peak performance."
                />
                <FeatureCards 
                    icon="ri-trophy-line"
                    title="Expert Trainers"
                    text="Certified professionals dedicated to crafting personalized workout plans and guiding you to your fitness goals."
                />
                <FeatureCards 
                    icon="ri-team-line"
                    title="Powerful Community"
                    text="Join a motivating environment of like-minded members who inspire and push each other to be their absolute best."
                />
            </motion.div>
        </div>
    </section>
);

export default Features;