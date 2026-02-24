import React from 'react';

const About = () => {
    return (
        <div className="min-h-screen pt-32 pb-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                {/* Story Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
                    <div>
                        <p className="text-brandGold text-[11px] uppercase tracking-[0.4em] mb-6">Our Heritage</p>
                        <h1 className="text-5xl font-serif text-luxuryBlack mb-10 leading-tight">A Century of Pure Craftsmanship</h1>
                        <div className="space-y-6 text-gray-600 text-sm leading-relaxed">
                            <p>
                                Founded in 1924 by master artisan Elias Vance, Jewel Atelier was born from a singular vision: to create jewelry that doesn't just decorate, but defines. What began as a small boutique in the heart of Paris has evolved into a global symbol of refined luxury.
                            </p>
                            <p>
                                For three generations, we have maintained our commitment to ethical sourcing and manual perfection. Every stone is hand-selected, and every setting is forged by our in-house master smiths who carry decades of institutional knowledge.
                            </p>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="aspect-[4/5] bg-gray-100 overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1611085583191-a3b130a8b17e?auto=format&fit=crop&q=80&w=1200"
                                alt="Workshop"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-offWhite p-8 hidden lg:block border border-gray-100 shadow-xl">
                            <p className="font-serif italic text-luxuryBlack text-lg mb-4">"Jewelry is the exclamation point of a woman's outfit."</p>
                            <p className="text-[10px] uppercase tracking-widest text-brandGold">- Elias Vance</p>
                        </div>
                    </div>
                </div>

                {/* Philosophy Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-gray-100 pt-20">
                    <div className="text-center space-y-4">
                        <h3 className="font-serif text-xl text-luxuryBlack">Ethical Sourcing</h3>
                        <p className="text-gray-500 text-xs leading-relaxed">We only use conflict-free diamonds and recycled precious metals to ensure our beauty never comes at a cost to the earth.</p>
                    </div>
                    <div className="text-center space-y-4">
                        <h3 className="font-serif text-xl text-luxuryBlack">Manual Precision</h3>
                        <p className="text-gray-500 text-xs leading-relaxed">No mass production. Each piece is individually crafted, ensuring that no two items are ever exactly the same.</p>
                    </div>
                    <div className="text-center space-y-4">
                        <h3 className="font-serif text-xl text-luxuryBlack">Lifetime Care</h3>
                        <p className="text-gray-500 text-xs leading-relaxed">Our relationship doesn't end at checkout. We provide lifetime cleaning and inspection services for every piece sold.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
