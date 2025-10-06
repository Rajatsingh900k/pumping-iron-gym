import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
    <footer className="bg-black text-white pt-16 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                {/* Logo and Info */}
                <div>
                    <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
                        <i className="ri-fire-fill text-3xl text-[#E50914]"></i>
                        <span className="font-['Anton'] text-2xl tracking-widest uppercase">
                            Pumping Iron
                        </span>
                    </div>
                    <p className="text-[#F5F5F5]/70">The ultimate destination for strength, power, and transformation.</p>
                </div>
                
                {/* Quick Links */}
                <div>
                    <h4 className="font-['Bebas_Neue'] text-2xl tracking-wider uppercase mb-4">Quick Links</h4>
                    <ul className="space-y-2">
                        <li><Link to="/about" className="hover:text-[#E50914] transition-colors">About Us</Link></li>
                        <li><Link to="/training" className="hover:text-[#E50914] transition-colors">Programs</Link></li>
                        <li><Link to="/contact" className="hover:text-[#E50914] transition-colors">Contact</Link></li>
                    </ul>
                </div>
                
                {/* Socials */}
                <div>
                    <h4 className="font-['Bebas_Neue'] text-2xl tracking-wider uppercase mb-4">Follow Us</h4>
                    <div className="flex justify-center md:justify-start space-x-6">
                        <a href="#" className="text-3xl hover:text-[#E50914] transition-colors"><i className="ri-instagram-line"></i></a>
                        <a href="#" className="text-3xl hover:text-[#E50914] transition-colors"><i className="ri-facebook-box-fill"></i></a>
                        <a href="#" className="text-3xl hover:text-[#E50914] transition-colors"><i className="ri-youtube-fill"></i></a>
                    </div>
                </div>
            </div>
            
            <div className="text-center text-[#F5F5F5]/50 mt-12 border-t border-gray-800 pt-6">
                <p>&copy; {new Date().getFullYear()} Rajatsingh900k. All Rights Reserved.</p>
            </div>
        </div>
    </footer>
);

export default Footer;
