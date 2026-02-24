import React, { useState } from 'react';
import { Check } from 'lucide-react';

const PurchaseSelection = ({ product, onAddToCart }) => {
    const [purchaseType, setPurchaseType] = useState('one-time');

    const subscriptionPrice = 50;
    const isSelected = (type) => purchaseType === type;

    const handleAddToCart = () => {
        onAddToCart(purchaseType);
    };

    return (
        <div className="w-full max-w-md space-y-6">
            <div className="space-y-4">
                {/* One-Time Purchase Option */}
                <div
                    onClick={() => setPurchaseType('one-time')}
                    className={`cursor-pointer p-4 border transition-all duration-300 ${isSelected('one-time')
                        ? 'border-brandGold shadow-sm bg-white'
                        : 'border-gray-200 bg-offWhite/50'
                        }`}
                >
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected('one-time') ? 'border-brandGold' : 'border-gray-300'}`}>
                                {isSelected('one-time') && <div className="w-2 h-2 rounded-full bg-brandGold" />}
                            </div>
                            <span className="font-semibold text-luxuryBlack">One-Time Purchase</span>
                        </div>
                        <span className="font-serif text-lg">${product.price}</span>
                    </div>
                </div>

                {/* Subscription Option */}
                <div
                    onClick={() => setPurchaseType('subscription')}
                    className={`relative cursor-pointer p-4 border transition-all duration-300 ${isSelected('subscription')
                        ? 'border-brandGold shadow-md bg-white'
                        : 'border-gray-200 bg-offWhite/50'
                        }`}
                >
                    {/* Recommended Badge */}
                    <div className="absolute -top-3 right-4">
                        <span className="bg-brandGold text-white text-[10px] uppercase tracking-widest px-3 py-1 font-bold shadow-sm">
                            Best Value
                        </span>
                    </div>

                    <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 mt-1 rounded-full border flex items-center justify-center ${isSelected('subscription') ? 'border-brandGold' : 'border-gray-300'}`}>
                                {isSelected('subscription') && <div className="w-2 h-2 rounded-full bg-brandGold" />}
                            </div>
                            <div>
                                <span className="font-semibold text-luxuryBlack block">Jewel Club Subscription</span>
                                <span className="text-xs text-gray-500">Subscribe & Save</span>
                            </div>
                        </div>
                        <span className="font-serif text-lg text-brandGold">${subscriptionPrice}<span className="text-xs text-gray-500 font-sans">/mo</span></span>
                    </div>

                    {/* Benefits List */}
                    <ul className="space-y-2 ml-7">
                        <li className="flex items-center gap-2 text-xs text-gray-600">
                            <Check className="w-3 h-3 text-brandGold" />
                            <span>Includes free monthly cleaning</span>
                        </li>
                        <li className="flex items-center gap-2 text-xs text-gray-600">
                            <Check className="w-3 h-3 text-brandGold" />
                            <span>10% off future orders</span>
                        </li>
                        <li className="flex items-center gap-2 text-xs text-gray-600">
                            <Check className="w-3 h-3 text-brandGold" />
                            <span>Insured shipping on every order</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Add To Cart Button */}
            <button
                onClick={handleAddToCart}
                className="w-full btn-primary flex justify-between items-center group"
            >
                <span>
                    {purchaseType === 'one-time' ? 'ADD TO BAG' : 'JOIN THE CLUB'}
                </span>
                <span className="text-xs opacity-70 group-hover:opacity-100 transition-opacity">
                    | {purchaseType === 'one-time' ? `$${product.price}` : `$${subscriptionPrice}/mo`}
                </span>
            </button>

            <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest">
                Free secure shipping & 30-day returns
            </p>
        </div>
    );
};

export default PurchaseSelection;
