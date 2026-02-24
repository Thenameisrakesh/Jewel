import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen pt-32 pb-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                    {/* Contact Info */}
                    <div>
                        <p className="text-brandGold text-[11px] uppercase tracking-[0.4em] mb-6">Connect With Us</p>
                        <h1 className="text-5xl font-serif text-luxuryBlack mb-10">We'd love to <br /> hear from you.</h1>
                        <p className="text-gray-500 mb-12 max-w-md">
                            Whether you're looking for a bespoke creation or have a question about our existing collections, our artisans are here to assist.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 bg-white border border-gray-100 flex items-center justify-center shadow-sm">
                                    <MapPin className="w-5 h-5 text-brandGold" />
                                </div>
                                <div>
                                    <h4 className="font-serif text-lg text-luxuryBlack">Flagship Atelier</h4>
                                    <p className="text-xs text-gray-500">12 Place Vendôme, Paris, France</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 bg-white border border-gray-100 flex items-center justify-center shadow-sm">
                                    <Phone className="w-5 h-5 text-brandGold" />
                                </div>
                                <div>
                                    <h4 className="font-serif text-lg text-luxuryBlack">Inquiries</h4>
                                    <p className="text-xs text-gray-500">+33 (0) 1 42 60 34 00</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 bg-white border border-gray-100 flex items-center justify-center shadow-sm">
                                    <Mail className="w-5 h-5 text-brandGold" />
                                </div>
                                <div>
                                    <h4 className="font-serif text-lg text-luxuryBlack">Email</h4>
                                    <p className="text-xs text-gray-500">concierge@jewel-atelier.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-10 lg:p-16 border border-gray-100 shadow-xl relative overflow-hidden">
                        {submitted ? (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-fade-in">
                                <div className="w-20 h-20 rounded-full bg-brandGold/10 flex items-center justify-center">
                                    <Send className="w-8 h-8 text-brandGold" />
                                </div>
                                <h3 className="text-2xl font-serif text-luxuryBlack">Message Sent</h3>
                                <p className="text-xs text-gray-500 max-w-xs">Thank you for reaching out. Our concierge team will respond within 24 hours.</p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="text-[10px] uppercase tracking-widest text-brandGold font-bold border-b border-brandGold pb-1"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Name</label>
                                        <input
                                            required
                                            type="text"
                                            className="w-full bg-transparent border-b border-gray-200 py-2 focus:border-brandGold focus:outline-none transition-colors text-sm"
                                            placeholder="Your name"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Email</label>
                                        <input
                                            required
                                            type="email"
                                            className="w-full bg-transparent border-b border-gray-200 py-2 focus:border-brandGold focus:outline-none transition-colors text-sm"
                                            placeholder="email@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Inquiry Type</label>
                                    <select className="w-full bg-transparent border-b border-gray-200 py-2 focus:border-brandGold focus:outline-none transition-colors text-sm">
                                        <option>Product Question</option>
                                        <option>Bespoke Request</option>
                                        <option>Order Status</option>
                                        <option>Other</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Message</label>
                                    <textarea
                                        required
                                        rows="4"
                                        className="w-full bg-transparent border-b border-gray-200 py-2 focus:border-brandGold focus:outline-none transition-colors text-sm resize-none"
                                        placeholder="Tell us about your request..."
                                    ></textarea>
                                </div>

                                <button type="submit" className="w-full btn-primary">
                                    Send Inquiry
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
