import React, { useState, useEffect, useRef } from 'react';
import { X, Search, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const SearchModal = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    const [allProducts, setAllProducts] = useState([]);
    const [results, setResults] = useState([]);
    const inputRef = useRef(null);

    // Fetch products once when modal opens
    useEffect(() => {
        if (isOpen) {
            setQuery('');
            setResults([]);
            inputRef.current?.focus();

            if (allProducts.length === 0) {
                axios.get('http://localhost:5000/api/products')
                    .then(res => setAllProducts(res.data))
                    .catch(err => console.error('Search fetch error:', err));
            }
        }
    }, [isOpen]);

    // Filter as user types
    useEffect(() => {
        if (!query.trim()) {
            setResults([]);
            return;
        }
        const lower = query.toLowerCase();
        const filtered = allProducts.filter(p =>
            p.name.toLowerCase().includes(lower) ||
            p.category.toLowerCase().includes(lower) ||
            p.type?.toLowerCase().includes(lower) ||
            p.description?.toLowerCase().includes(lower)
        );
        setResults(filtered);
    }, [query, allProducts]);

    // Close on Escape key
    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] flex flex-col">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal Panel */}
            <div className="relative z-10 bg-offWhite w-full shadow-2xl animate-fade-in-down">
                {/* Search Input Bar */}
                <div className="max-w-4xl mx-auto px-6 lg:px-12 py-8 flex items-center gap-6 border-b border-gray-200">
                    <Search className="w-5 h-5 text-brandGold flex-shrink-0" />
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search collections, gemstones, jewelry types..."
                        className="flex-1 bg-transparent text-luxuryBlack text-2xl md:text-3xl font-serif focus:outline-none placeholder:text-gray-300 placeholder:font-sans placeholder:text-xs md:placeholder:text-sm placeholder:uppercase placeholder:tracking-[0.3em]"
                        autoComplete="off"
                    />
                    <button
                        onClick={onClose}
                        className="p-2 -mr-2 text-gray-400 hover:text-brandGold hover:rotate-90 transition-all duration-300"
                    >
                        <X className="w-8 h-8 stroke-1" />
                    </button>
                </div>

                {/* Results */}
                <div className="max-w-4xl mx-auto px-6 lg:px-12 py-6 max-h-[70vh] overflow-y-auto">
                    {/* No query state */}
                    {!query && (
                        <div className="py-8 text-center">
                            <p className="text-[11px] uppercase tracking-[0.4em] text-gray-400">
                                Search by name, material, or type
                            </p>
                            <div className="flex flex-wrap justify-center gap-3 mt-6">
                                {['Gold', 'Silver', 'Diamond', 'Rings', 'Necklaces', 'Bracelets', 'Earrings'].map(tag => (
                                    <button
                                        key={tag}
                                        onClick={() => setQuery(tag)}
                                        className="text-[10px] uppercase tracking-widest font-medium border border-gray-200 px-4 py-2 text-gray-500 hover:border-brandGold hover:text-brandGold transition-all"
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Query with no results */}
                    {query && results.length === 0 && (
                        <div className="py-12 text-center">
                            <p className="font-serif text-xl text-gray-400">No pieces found for &ldquo;{query}&rdquo;</p>
                            <p className="text-xs text-gray-400 mt-2 uppercase tracking-widest">Try a different search term</p>
                        </div>
                    )}

                    {/* Results list */}
                    {results.length > 0 && (
                        <>
                            <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-6">
                                {results.length} result{results.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
                            </p>
                            <ul className="space-y-3">
                                {results.map((product) => (
                                    <li key={product.id}>
                                        <Link
                                            to={`/products/${product.id}`}
                                            onClick={onClose}
                                            className="group flex items-center gap-6 p-4 bg-white border border-gray-100 hover:border-brandGold hover:shadow-md transition-all duration-300"
                                        >
                                            {/* Thumbnail */}
                                            <div className="w-16 h-16 flex-shrink-0 overflow-hidden bg-gray-50">
                                                <img
                                                    src={product.image_url}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                            </div>

                                            {/* Info */}
                                            <div className="flex-1 min-w-0">
                                                <p className="text-[10px] uppercase tracking-[0.3em] text-brandGold mb-1">
                                                    {product.category} · {product.type}
                                                </p>
                                                <h3 className="font-serif text-base text-luxuryBlack group-hover:text-brandGold transition-colors truncate">
                                                    {product.name}
                                                </h3>
                                            </div>

                                            {/* Price + Arrow */}
                                            <div className="flex items-center gap-4 flex-shrink-0">
                                                <span className="font-serif text-lg text-luxuryBlack">
                                                    ${product.price.toLocaleString()}
                                                </span>
                                                <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-brandGold group-hover:translate-x-1 transition-all" />
                                            </div>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SearchModal;
