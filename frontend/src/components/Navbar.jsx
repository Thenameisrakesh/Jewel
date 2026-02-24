import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';
import SearchModal from './SearchModal';

const Navbar = () => {
    const location = useLocation();
    const { cartCount, setIsCartOpen } = useCart();
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: 'Heritage', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <>
            <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

            <nav className="sticky top-0 z-50 bg-offWhite/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="flex justify-between items-center h-20">
                        {/* Mobile Menu Icon */}
                        <div className="md:hidden">
                            <Menu className="w-6 h-6 text-luxuryBlack" />
                        </div>

                        {/* Navigation Links - Desktop */}
                        <div className="hidden md:flex space-x-8 lg:space-x-12">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-brandGold ${location.pathname === link.path ? 'text-brandGold font-medium' : 'text-luxuryBlack/70'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        {/* Logo */}
                        <Link to="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
                            <span className="font-serif text-2xl lg:text-3xl tracking-[0.15em] font-bold text-luxuryBlack">JEWEL</span>
                            <span className="text-[7px] uppercase tracking-[0.6em] -mt-1 text-gray-400">Atelier de Luxe</span>
                        </Link>

                        {/* Icons */}
                        <div className="flex items-center space-x-6">
                            {/* Search Icon */}
                            <button
                                onClick={() => setIsSearchOpen(true)}
                                className="hidden sm:block text-luxuryBlack/70 hover:text-brandGold transition-colors"
                                aria-label="Open search"
                            >
                                <Search className="w-5 h-5" />
                            </button>

                            {/* Cart Icon */}
                            <div
                                className="relative group cursor-pointer"
                                onClick={() => setIsCartOpen(true)}
                            >
                                <ShoppingBag className="w-5 h-5 text-luxuryBlack hover:text-brandGold transition-colors" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-brandGold text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold animate-fade-in">
                                        {cartCount}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
