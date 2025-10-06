import React from 'react';
import { motion } from 'framer-motion';
import { containerVariants, itemVariants } from '../../../constants';
import Features from '../../components/Features/Feautres';
import Testimonials from '../../components/Testimonial/Testimonials';
import Hero from '../../components/Hero/Hero';
import Pricing from '../../components/Pricing/Pricing';
import CallToAction from '../../components/CallToAction/CallToAction';
const LandingPage = () => (
    <>
        <Hero />
        <Features />
        <Testimonials />
        <Pricing />
        <CallToAction />
    </>
);

export default LandingPage;
