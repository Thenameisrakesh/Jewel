import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import PurchaseSelection from '../components/PurchaseSelection';
import { ChevronLeft, Shield, Truck, RefreshCw } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        axios.get(`http://localhost:5000/api/products/${id}`)
            .then(res => {
                setProduct(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    const handleAddToCart = async (purchaseType) => {
        // Still notify backend for analytics/mock processing
        try {
            axios.post('http://localhost:5000/api/cart', {
                productId: product.id,
                purchaseType: purchaseType
            });
        } catch (err) {
            console.error('Backend sync failed', err);
        }

        // Update global state
        addToCart(product, purchaseType);
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brandGold"></div>
        </div>
    );

    if (!product) return (
        <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
            <h2 className="text-2xl font-serif">Product Not Found</h2>
            <Link to="/products" className="text-brandGold hover:underline">Return to Collection</Link>
        </div>
    );

    return (
        <div className="min-h-screen pt-32 pb-24 px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">
                <Link to="/products" className="inline-flex items-center text-[10px] uppercase tracking-widest text-gray-500 hover:text-luxuryBlack mb-12 transition-colors">
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Back to Collection
                </Link>



                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Product Image */}
                    <div className="bg-white p-4 lg:p-12 border border-gray-100 shadow-sm">
                        <div className="aspect-[4/5] overflow-hidden">
                            <img
                                src={product.image_url}
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                            />
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col">
                        <div className="mb-10 pb-10 border-b border-gray-100">
                            <p className="text-brandGold text-[11px] uppercase tracking-[0.4em] mb-4">{product.category}</p>
                            <h1 className="text-4xl lg:text-5xl font-serif text-luxuryBlack mb-6">{product.name}</h1>
                            <p className="text-gray-600 leading-relaxed max-w-lg mb-8 italic">
                                &ldquo;{product.description}&rdquo;
                            </p>
                            <div className="flex items-baseline space-x-4">
                                <span className="text-2xl font-serif text-luxuryBlack">${product.price.toLocaleString()}</span>
                                {product.stock_quantity < 5 && (
                                    <span className="text-[10px] text-red-500 uppercase tracking-widest font-bold">Limited: Only {product.stock_quantity} remaining</span>
                                )}
                            </div>
                        </div>

                        {/* Purchase Options Component */}
                        <div className="mb-12">
                            <PurchaseSelection product={product} onAddToCart={handleAddToCart} />
                        </div>

                        {/* Product Meta */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-8 border-t border-gray-100">
                            <div className="flex flex-col items-center text-center space-y-3">
                                <Shield className="w-5 h-5 text-gray-400" />
                                <span className="text-[9px] uppercase tracking-widest text-gray-500">Lifetime Warranty</span>
                            </div>
                            <div className="flex flex-col items-center text-center space-y-3">
                                <Truck className="w-5 h-5 text-gray-400" />
                                <span className="text-[9px] uppercase tracking-widest text-gray-500">Insured Shipping</span>
                            </div>
                            <div className="flex flex-col items-center text-center space-y-3">
                                <RefreshCw className="w-5 h-5 text-gray-400" />
                                <span className="text-[9px] uppercase tracking-widest text-gray-500">Conflict-Free</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
