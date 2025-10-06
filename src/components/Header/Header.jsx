import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaDumbbell } from 'react-icons/fa6';
const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const links = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Training Programs', path: '/training' },
        { name: 'Contact Us', path: '/contact' },
    ];

    const NavLink = ({ path, name }) => (
        <Link
           to={path}
           onClick={() => setIsMenuOpen(false)}
           className={`relative text-lg font-semibold uppercase tracking-wider transition-colors duration-300 ${location.pathname === path ? 'text-[#E50914]' : 'text-[#F5F5F5] hover:text-[#E50914]'}`}>
            {name}
            {location.pathname === path && (
                <motion.div className="absolute -bottom-2 left-0 right-0 h-1 bg-[#E50914]" layoutId="underline" />
            )}
        </Link>
    );

    return (
        <motion.header 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 50 }}
            className="fixed top-0 left-0 right-0 z-50 bg-[#1A1A1A]/80 backdrop-blur-sm"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3">
                        <i className="ri-fire-fill text-4xl text-[#E50914]"></i>
                        <span className="font-['Anton'] text-2xl md:text-3xl tracking-widest text-white uppercase">
                            Pumping Iron <br /><span className='text-[#E50914]'>Gym <FaDumbbell className='inline pb-1.5'/></span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {links.map(link => <NavLink key={link.path} {...link} />)}
                    </nav>
                    
                    {/* Join Now Button */}
                     <Link to="/contact" className="hidden md:inline-block bg-[#E50914]
                     text-white font-bold uppercase py-3 px-6 rounded-sm 
                     hover:bg-[#FF4500] transition-all duration-300 transform hover:scale-105">
                        Join Now
                    </Link>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <i className="ri-close-line text-3xl text-white"></i> : <i className="ri-menu-line text-3xl text-white"></i>}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[#1A1A1A]"
                    >
                        <nav className="flex flex-col items-center space-y-6 py-8">
                           {links.map(link => <NavLink key={link.path} {...link} />)}
                           <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="bg-[#E50914] text-white font-bold uppercase py-3 px-6 rounded-sm hover:bg-[#FF4500] transition-all duration-300 transform hover:scale-105">
                                Join Now
                            </Link>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Header;