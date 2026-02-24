import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { ArrowRight } from 'lucide-react';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5000/api/products')
            .then(res => setFeaturedProducts(res.data.slice(0, 4)))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="flex flex-col w-full">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=2600"
                        alt="Jewelry Hero"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-white">
                    <p className="text-[12px] uppercase tracking-[0.4em] mb-6 animate-fade-in">Established 1924</p>
                    <h1 className="text-5xl lg:text-7xl font-serif mb-8 max-w-2xl leading-tight">
                        The Art of <br /> Timeless <i className="font-serif italic font-normal">Splendor</i>
                    </h1>
                    <p className="max-w-md text-gray-200 mb-10 text-sm lg:text-base leading-relaxed">
                        Discover our latest collection of handcrafted masterpieces, where heritage meets contemporary design in its purest form.
                    </p>
                    <div className="flex space-x-6">
                        <Link to="/products" className="bg-white text-luxuryBlack px-10 py-4 text-[11px] uppercase tracking-[0.2em] font-bold transition-all hover:bg-brandGold hover:text-white">
                            Shop Collection
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Collection */}
            <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12 w-full">
                <div className="flex justify-between items-end mb-16">
                    <div>
                        <h2 className="text-3xl font-serif text-luxuryBlack mb-4">Featured Collection</h2>
                        <div className="h-1 w-20 bg-brandGold" />
                    </div>
                    <Link to="/products" className="group flex items-center space-x-2 text-[10px] uppercase tracking-[0.2em] font-bold text-luxuryBlack">
                        <span>View All</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* Curated Experience Section */}
            <section className="bg-luxuryBlack text-white py-24 px-6 lg:px-12">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative aspect-square lg:aspect-[4/3] overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1599643478518-a744c5b70446?auto=format&fit=crop&q=80&w=1200"
                            alt="Craftsmanship"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="space-y-8">
                        <p className="text-brandGold text-[11px] uppercase tracking-[0.4em]">Our Craft</p>
                        <h2 className="text-4xl font-serif leading-tight">Meticulously forged for the bold and the beautiful.</h2>
                        <p className="text-gray-400 leading-relaxed text-sm">
                            Each piece in our atelier is a testament to nearly a century of uncompromising dedication. Our master goldsmiths spend hundreds of hours on a single creation to ensure it meets our heritage standards.
                        </p>
                        <Link to="/about" className="inline-block border-b border-white pb-2 text-[10px] uppercase tracking-[0.3em] font-bold transition-all hover:text-brandGold hover:border-brandGold">
                            Our Heritage
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
