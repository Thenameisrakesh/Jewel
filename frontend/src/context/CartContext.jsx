import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem('jewel-cart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error('Failed to parse cart from localStorage', error);
            return [];
        }
    });
    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        try {
            localStorage.setItem('jewel-cart', JSON.stringify(cart));
        } catch (error) {
            console.error('Failed to save cart to localStorage', error);
        }
    }, [cart]);

    const addToCart = (product, purchaseType) => {
        setCart(prevCart => {
            const existingItemIndex = prevCart.findIndex(
                item => item.id === product.id && item.purchaseType === purchaseType
            );

            if (existingItemIndex > -1) {
                const newCart = [...prevCart];
                newCart[existingItemIndex].quantity += 1;
                return newCart;
            }

            const price = purchaseType === 'subscription' ? 50 : product.price;
            return [...prevCart, { ...product, purchaseType, price, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (productId, purchaseType) => {
        setCart(prevCart => prevCart.filter(item => !(item.id === productId && item.purchaseType === purchaseType)));
    };

    const updateQuantity = (productId, purchaseType, delta) => {
        setCart(prevCart => {
            return prevCart.map(item => {
                if (item.id === productId && item.purchaseType === purchaseType) {
                    const newQuantity = Math.max(1, item.quantity + delta);
                    return { ...item, quantity: newQuantity };
                }
                return item;
            });
        });
    };

    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            cartTotal,
            cartCount,
            isCartOpen,
            setIsCartOpen
        }}>
            {children}
        </CartContext.Provider>
    );
};
