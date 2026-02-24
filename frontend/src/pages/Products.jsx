import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');
    const [loading, setLoading] = useState(true);

    const categories = ['All', 'Gold', 'Silver', 'Diamond'];

    useEffect(() => {
        axios.get('http://localhost:5000/api/products')
            .then(res => {
                setProducts(res.data);
                setFilteredProducts(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        if (activeCategory === 'All') {
            setFilteredProducts(products);
        } else {
            setFilteredProducts(products.filter(p => p.category === activeCategory));
        }
    }, [activeCategory, products]);

    return (
        <div className="min-h-screen pt-32 pb-24 px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">
                <header className="text-center mb-16">
                    <p className="text-[11px] uppercase tracking-[0.4em] text-brandGold mb-4">Maison Jewel</p>
                    <h1 className="text-4xl lg:text-5xl font-serif text-luxuryBlack mb-8">The Collection</h1>

                    {/* Category Filter Toggle */}
                    <div className="flex flex-wrap justify-center gap-4 lg:gap-12 border-y border-gray-100 py-6">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`text-[11px] uppercase tracking-[0.2em] transition-all relative pb-2 ${activeCategory === cat
                                    ? 'text-luxuryBlack font-bold'
                                    : 'text-gray-400 hover:text-luxuryBlack'
                                    }`}
                            >
                                {cat}
                                {activeCategory === cat && (
                                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-brandGold" />
                                )}
                            </button>
                        ))}
                    </div>
                </header>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-brandGold"></div>
                    </div>
                ) : (
                    <>
                        <div className="flex justify-between items-center mb-10">
                            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">
                                Showing {filteredProducts.length} masterpieces
                            </span>
                            <select className="bg-transparent text-[10px] uppercase tracking-widest text-luxuryBlack border-none focus:ring-0 cursor-pointer">
                                <option>Sort By: Default</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        {filteredProducts.length === 0 && (
                            <div className="text-center py-32">
                                <p className="font-serif text-xl text-gray-400">No products found in this category.</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Products;
