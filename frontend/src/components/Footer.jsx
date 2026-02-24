import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 pt-20 pb-12">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand Info */}
                    <div className="space-y-6">
                        <Link to="/" className="flex flex-col">
                            <span className="font-serif text-2xl tracking-[0.1em] font-bold text-luxuryBlack">JEWEL</span>
                            <span className="text-[7px] uppercase tracking-[0.6em] -mt-1 text-gray-400">Atelier de Luxe</span>
                        </Link>
                        <p className="text-xs text-gray-500 leading-relaxed pr-8">
                            Crafting timeless luxury since 1924. Our pieces are more than jewelry; they are legacies forged in gold and light.
                        </p>
                        <div className="flex space-x-5">
                            <Instagram className="w-4 h-4 text-gray-400 hover:text-brandGold cursor-pointer transition-colors" />
                            <Facebook className="w-4 h-4 text-gray-400 hover:text-brandGold cursor-pointer transition-colors" />
                            <Twitter className="w-4 h-4 text-gray-400 hover:text-brandGold cursor-pointer transition-colors" />
                        </div>
                    </div>

                    {/* Shop Links */}
                    <div>
                        <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxuryBlack mb-6">Collections</h4>
                        <ul className="space-y-4">
                            <li><Link to="/products" className="text-xs text-gray-500 hover:text-brandGold transition-colors">Gold Collection</Link></li>
                            <li><Link to="/products" className="text-xs text-gray-500 hover:text-brandGold transition-colors">Silver Series</Link></li>
                            <li><Link to="/products" className="text-xs text-gray-500 hover:text-brandGold transition-colors">Diamond Masterpieces</Link></li>
                            <li><Link to="/products" className="text-xs text-gray-500 hover:text-brandGold transition-colors">Bespoke Designs</Link></li>
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxuryBlack mb-6">Maison</h4>
                        <ul className="space-y-4">
                            <li><Link to="/about" className="text-xs text-gray-500 hover:text-brandGold transition-colors">Our Heritage</Link></li>
                            <li><Link to="/contact" className="text-xs text-gray-500 hover:text-brandGold transition-colors">Contact Us</Link></li>
                            <li><Link to="/" className="text-xs text-gray-500 hover:text-brandGold transition-colors">Atelier Locations</Link></li>
                            <li><Link to="/" className="text-xs text-gray-500 hover:text-brandGold transition-colors">Sustainability</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-6">
                        <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxuryBlack mb-6">Newsletter</h4>
                        <p className="text-xs text-gray-500">Subscribe for early access to our limited world.</p>
                        <div className="flex border-b border-gray-200 py-2">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="bg-transparent border-none text-xs focus:ring-0 w-full"
                            />
                            <button className="text-[10px] uppercase tracking-widest font-bold text-luxuryBlack hover:text-brandGold transition-colors">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[9px] uppercase tracking-widest text-gray-400">
                        © 2026 Jewel Atelier. All rights reserved.
                    </p>
                    <div className="flex space-x-8">
                        <Link to="/" className="text-[9px] uppercase tracking-widest text-gray-400 hover:text-luxuryBlack transition-colors">Privacy Policy</Link>
                        <Link to="/" className="text-[9px] uppercase tracking-widest text-gray-400 hover:text-luxuryBlack transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
