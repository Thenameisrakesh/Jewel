import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <Link to={`/products/${product.id}`} className="group block">
            <div className="relative overflow-hidden aspect-[4/5] bg-gray-100 mb-4">
                <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />

                {/* Quick View Overlay (Visual only) */}
                <div className="absolute bottom-4 left-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="bg-white/90 backdrop-blur-sm text-center py-3 text-[10px] uppercase tracking-widest text-luxuryBlack font-semibold">
                        Discover Details
                    </div>
                </div>
            </div>

            <div className="space-y-1 text-center">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">{product.category}</p>
                <h3 className="font-serif text-base text-luxuryBlack group-hover:text-brandGold transition-colors">{product.name}</h3>
                <p className="font-serif text-sm text-luxuryBlack">${product.price.toLocaleString()}</p>
            </div>
        </Link>
    );
};

export default ProductCard;
