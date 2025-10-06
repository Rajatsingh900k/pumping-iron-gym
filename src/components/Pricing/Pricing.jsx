import React from "react";
import { motion } from "framer-motion";
import PricingCard from "./PricingCards";
import { containerVariants, itemVariants } from "../../../constants";

const Pricing = () => (
    <section className="py-20 bg-[#1A1A1A]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={containerVariants}
                className="text-center mb-16"
            >
                <motion.h2 variants={itemVariants} className="font-['Anton'] text-4xl sm:text-5xl uppercase text-white">Become a <span className="text-[#E50914]">Beast</span></motion.h2>
                <motion.p variants={itemVariants} className="text-[#F5F5F5]/80 mt-4 max-w-2xl mx-auto">Choose the plan that will forge you into the warrior you were meant to be. No excuses, just results.</motion.p>
            </motion.div>
            
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
                className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 max-w-5xl mx-auto"
            >
                <PricingCard
                    plan="Warrior"
                    price="49"
                    features={['Full Gym Access', 'Locker Room', 'Basic Training Plan', 'Community Access']}
                />
                <PricingCard
                    plan="Titan"
                    price="79"
                    features={['All Warrior Benefits', 'Unlimited Group Classes', 'Personalized Diet Plan', 'Monthly Check-ins']}
                    featured={true}
                />
                <PricingCard
                    plan="Olympian"
                    price="129"
                    features={['All Titan Benefits', '1-on-1 Personal Training', 'Advanced Body Metrics', 'Exclusive Merchandise']}
                />
            </motion.div>
        </div>
    </section>
);

export default Pricing;