import React from 'react';
import { Link } from 'react-router-dom';
import { FaShieldAlt, FaHeadset, FaRegClock, FaMoneyBillWave, FaWhatsapp } from 'react-icons/fa';
import VehicleCard from '../components/VehicleCard';
import { vehicles } from '../data/vehicles';

const Home = () => {
    const featuredVehicles = vehicles.slice(0, 3);

    const features = [
        { icon: <FaShieldAlt />, title: "Fully Insured", desc: "All our vehicles come with comprehensive insurance covering damages and accidents." },
        { icon: <FaHeadset />, title: "24/7 Support", desc: "Our customer service team is always ready to help you anytime, anywhere." },
        { icon: <FaRegClock />, title: "Flexible Time", desc: "Daily, weekly, or monthly rentals available to suit your specific needs." },
        { icon: <FaMoneyBillWave />, title: "Best Prices", desc: "We guarantee the most competitive rates with no hidden fees." }
    ];

    const steps = [
        { num: "01", title: "Choose Vehicle", desc: "Browse our extensive fleet of premium cars and motorcycles." },
        { num: "02", title: "Select Dates", desc: "Pick your rental duration and pickup date." },
        { num: "03", title: "Book via WhatsApp", desc: "Confirm your booking directly with our team via WhatsApp." },
    ];

    return (
        <div className="bg-slate-50">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-50 via-white to-blue-50"></div>
                <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-blue-100/50 rounded-full blur-[100px] z-0 pointer-events-none"></div>

                <div className="container mx-auto px-4 z-10 max-w-7xl relative">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        <div className="lg:w-1/2">
                            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-slate-900">
                                Reliable Ride <br />
                                <span className="gradient-text">Anytime, Anywhere</span>
                            </h1>
                            <p className="text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
                                Experience the ultimate comfort and freedom with Garuda Rental. Premium vehicles, competitive prices, and exceptional service for your journey in Indonesia.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <a
                                    href="https://wa.me/6281234567890"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="gradient-btn px-8 py-4 rounded-full text-white font-semibold text-center text-lg hover:-translate-y-1 transition-transform flex items-center justify-center gap-2 shadow-[0_10px_20px_rgba(37,99,235,0.2)]"
                                >
                                    <FaWhatsapp className="text-2xl" /> Let's Talk
                                </a>
                                <Link to="/cars" className="bg-white hover:bg-slate-50 border-2 border-slate-200 px-8 py-4 rounded-full text-slate-800 font-semibold text-center text-lg hover:-translate-y-1 transition-all shadow-sm">
                                    Browse Vehicles
                                </Link>
                            </div>
                        </div>

                        <div className="lg:w-1/2 relative w-full">
                            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10 border border-white/50 bg-white p-2">
                                <img
                                    src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1200"
                                    alt="Premium Rental Car"
                                    className="rounded-xl w-full h-[400px] object-cover"
                                />
                                <div className="absolute bottom-6 right-6 glass-card px-6 py-4 rounded-xl flex items-center gap-4 bg-white/90">
                                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">5.0</div>
                                    <div>
                                        <p className="text-slate-900 font-bold">Top Rated</p>
                                        <p className="text-slate-500 text-sm">By 10k+ Customers</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Vehicles */}
            <section className="py-24 bg-white relative">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="text-sm uppercase tracking-widest text-blue-600 font-bold mb-2">Top Picks</h2>
                        <h3 className="text-4xl font-bold text-slate-900 mb-4">Featured Vehicles</h3>
                        <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredVehicles.map((vehicle) => (
                            <VehicleCard key={vehicle.id} vehicle={vehicle} />
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <Link to="/cars" className="inline-block text-blue-600 font-semibold hover:text-blue-700 transition-colors border-b-2 border-blue-600 hover:border-blue-700 pb-1">
                            View All Vehicles &rarr;
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-1/2">
                            <h2 className="text-sm uppercase tracking-widest text-blue-600 font-bold mb-2">Our Benefits</h2>
                            <h3 className="text-4xl font-bold text-slate-900 mb-6">Why Choose Garuda Rental?</h3>
                            <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                                We go above and beyond to ensure your journey is smooth and memorable. From our meticulously maintained fleet to our dedicated customer support, every detail is tailored for your satisfaction.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {features.map((feature, idx) => (
                                    <div key={idx} className="flex gap-4 p-4 rounded-xl hover:bg-white transiton-colors hover:shadow-sm">
                                        <div className="text-blue-600 text-3xl shrink-0">
                                            {feature.icon}
                                        </div>
                                        <div>
                                            <h4 className="text-slate-900 font-bold mb-2 text-lg">{feature.title}</h4>
                                            <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:w-1/2 relative">
                            <div className="absolute inset-0 bg-blue-200/50 blur-[80px] rounded-full"></div>
                            <img
                                src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800"
                                alt="Why choose us"
                                className="rounded-2xl shadow-2xl relative z-10 border-4 border-white"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-24 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="text-sm uppercase tracking-widest text-blue-600 font-bold mb-2">Simple Process</h2>
                        <h3 className="text-4xl font-bold text-slate-900 mb-4">How It Works</h3>
                        <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                        {/* Connecting Line */}
                        <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] bg-slate-200 z-0"></div>

                        {steps.map((step, idx) => (
                            <div key={idx} className="bg-slate-50 border border-slate-100 rounded-2xl p-8 relative z-10 text-center flex flex-col items-center group hover:-translate-y-2 transition-transform shadow-sm hover:shadow-md">
                                <div className="w-20 h-20 rounded-full bg-white border-4 border-slate-50 shadow-sm flex items-center justify-center text-2xl font-bold text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    {step.num}
                                </div>
                                <h4 className="text-2xl font-bold text-slate-900 mb-4">{step.title}</h4>
                                <p className="text-slate-600">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden bg-blue-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503376713431-7b3f9dc4d3e8?auto=format&fit=crop&q=80&w=2000')] opacity-10 object-cover bg-center"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/30 blur-[150px] rounded-full z-0 pointer-events-none"></div>

                <div className="container mx-auto px-4 max-w-4xl relative z-10 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready for your next adventure?</h2>
                    <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                        Book your ideal vehicle today and experience the difference with Garuda Rental. Fast, easy, and secure booking via WhatsApp.
                    </p>
                    <a
                        href="https://wa.me/6281234567890?text=Hello%20Garuda%20Rental,%20I%20would%20like%20to%20send%20a%20message."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white text-blue-600 hover:bg-blue-50 inline-block px-10 py-5 rounded-full font-bold text-xl shadow-xl hover:-translate-y-2 transition-transform shadow-blue-900/50"
                    >
                        Send us a message
                    </a>
                </div>
            </section>
        </div>
    );
};

export default Home;
