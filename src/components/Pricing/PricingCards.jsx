import React from 'react';
import { motion } from 'framer-motion';
import 'remixicon/fonts/remixicon.css';
import { itemVariants } from '../../../constants';


const PricingCard = ({ plan, price, features, featured = false }) => (
    <motion.div
        id='price'
        variants={itemVariants}
        className={`bg-[#2a2a2a] p-8 rounded-lg border-2 ${featured ? 'border-[#E50914] scale-105' : 'border-transparent'} flex flex-col`}
    >
        <h3 className="font-['Anton'] text-3xl uppercase text-white text-center">{plan}</h3>
        <p className="text-center my-6">
            <span className="text-5xl font-bold text-[#E50914]">${price}</span>
            <span className="text-[#F5F5F5]/70">/month</span>
        </p>
        <ul className="space-y-4 text-lg text-[#F5F5F5]/90 mb-8 flex-grow">
            {features.map((feature, i) => (
                <li key={i} className="flex items-center">
                    <i className="ri-checkbox-circle-fill text-[#E50914] mr-3"></i>
                    {feature}
                </li>
            ))}
        </ul>
        <a href="#" className={`w-full text-center mt-auto ${featured ? 'bg-[#E50914] hover:bg-[#FF4500]' : 'bg-gray-700 hover:bg-[#E50914]'} text-white font-bold uppercase py-4 px-6 rounded-sm transition-all duration-300`}>
            Choose Plan
        </a>
    </motion.div>
);

export default PricingCard;