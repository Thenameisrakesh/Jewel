import React from 'react';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartDrawer = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, isCartOpen, setIsCartOpen } = useCart();

    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] overflow-hidden">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={() => setIsCartOpen(false)}
            />

            <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
                <div className="w-screen max-w-md transform transition-transform duration-500 ease-in-out">
                    <div className="flex h-full flex-col bg-white shadow-2xl">
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-8 border-b border-gray-100">
                            <h2 className="text-xl font-serif text-luxuryBlack uppercase tracking-widest">Shopping Bag</h2>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="text-gray-400 hover:text-brandGold transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto px-6 py-8">
                            {cart.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full space-y-6 text-center">
                                    <ShoppingBag className="w-12 h-12 text-gray-200" />
                                    <div>
                                        <p className="font-serif text-lg text-gray-500 mb-2">Your bag is empty</p>
                                        <p className="text-xs text-gray-400 uppercase tracking-widest">Discover something truly extraordinary</p>
                                    </div>
                                    <button
                                        onClick={() => setIsCartOpen(false)}
                                        className="btn-primary"
                                    >
                                        Shop The Collection
                                    </button>
                                </div>
                            ) : (
                                <ul className="space-y-8">
                                    {cart.map((item) => (
                                        <li key={`${item.id}-${item.purchaseType}`} className="flex gap-4">
                                            <div className="h-24 w-20 flex-shrink-0 overflow-hidden border border-gray-100">
                                                <img
                                                    src={item.image_url}
                                                    alt={item.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>

                                            <div className="flex flex-1 flex-col">
                                                <div className="flex justify-between text-sm font-serif text-luxuryBlack">
                                                    <h3>
                                                        <Link
                                                            to={`/products/${item.id}`}
                                                            onClick={() => setIsCartOpen(false)}
                                                            className="hover:text-brandGold transition-colors"
                                                        >
                                                            {item.name}
                                                        </Link>
                                                    </h3>
                                                    <p className="ml-4">${(item.price * item.quantity).toLocaleString()}</p>
                                                </div>
                                                <p className="mt-1 text-[10px] uppercase tracking-widest text-brandGold">
                                                    {item.purchaseType === 'subscription' ? 'Jewel Club Member' : 'One-Time Purchase'}
                                                </p>

                                                <div className="flex flex-1 items-end justify-between text-xs">
                                                    <div className="flex items-center border border-gray-100">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.purchaseType, -1)}
                                                            className="p-1 hover:text-brandGold transition-colors"
                                                        >
                                                            <Minus className="w-3 h-3" />
                                                        </button>
                                                        <span className="px-3 py-1 text-[10px] font-medium">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.purchaseType, 1)}
                                                            className="p-1 hover:text-brandGold transition-colors"
                                                        >
                                                            <Plus className="w-3 h-3" />
                                                        </button>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() => removeFromCart(item.id, item.purchaseType)}
                                                        className="font-medium text-gray-400 hover:text-red-500 transition-colors"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="border-t border-gray-100 px-6 py-8 space-y-6">
                                <div className="flex justify-between text-base font-serif text-luxuryBlack">
                                    <p>Subtotal</p>
                                    <p>${cartTotal.toLocaleString()}</p>
                                </div>
                                <p className="text-[10px] text-gray-400 uppercase tracking-widest text-center italic">
                                    Shipping & taxes calculated at checkout
                                </p>
                                <button className="w-full btn-primary bg-luxuryBlack py-4 flex items-center justify-between group">
                                    <span>SECURE CHECKOUT</span>
                                    <span className="opacity-70 group-hover:opacity-100 transition-opacity">→</span>
                                </button>
                                <button
                                    onClick={() => setIsCartOpen(false)}
                                    className="w-full text-center text-[10px] uppercase tracking-[0.2em] text-gray-400 hover:text-luxuryBlack transition-colors"
                                >
                                    Continue Shopping
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartDrawer;
