import React from 'react';
import { FaCheckCircle, FaMapMarkedAlt, FaCar, FaUsers } from 'react-icons/fa';

const About = () => {
    return (
        <div className="bg-slate-50 min-h-screen text-slate-700">
            {/* Hero Section */}
            <section className="relative h-[40vh] flex items-center justify-center overflow-hidden bg-blue-900 w-full rounded-b-[40px] shadow-sm">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=2000"
                        alt="About Us Background"
                        className="w-full h-full object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900 to-blue-900/50"></div>
                </div>
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">About <span className="text-blue-300">Us</span></h1>
                    <p className="text-xl max-w-2xl mx-auto text-blue-100">Get to know the team dedicated to making your journey extraordinary.</p>
                </div>
            </section>

            {/* Overview Section */}
            <section className="py-20">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="md:w-1/2">
                            <h2 className="text-sm uppercase tracking-widest text-blue-600 font-bold mb-2">Company Overview</h2>
                            <h3 className="text-3xl font-extrabold text-slate-900 mb-6">Garuda Rental</h3>
                            <p className="mb-4 leading-relaxed text-lg text-slate-600">
                                Established in 2020, Garuda Rental has quickly grown to become one of Indonesia's most trusted car and motorcycle rental providers. We believe that transportation should be reliable, comfortable, and accessible to everyone.
                            </p>
                            <p className="leading-relaxed text-lg text-slate-600">
                                Our fleet is constantly updated and meticulously maintained to ensure your safety and comfort on the road. From compact city cars to luxury SUVs and premium motorcycles, we have the perfect vehicle for every occasion.
                            </p>

                            <div className="grid grid-cols-2 gap-6 mt-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center shrink-0">
                                        <FaCar className="text-3xl text-blue-600" />
                                    </div>
                                    <div>
                                        <h4 className="text-slate-900 font-extrabold text-2xl">50+</h4>
                                        <p className="text-sm font-medium text-slate-500">Premium Vehicles</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center shrink-0">
                                        <FaUsers className="text-3xl text-green-600" />
                                    </div>
                                    <div>
                                        <h4 className="text-slate-900 font-extrabold text-2xl">10k+</h4>
                                        <p className="text-sm font-medium text-slate-500">Happy Customers</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2">
                            <div className="relative">
                                <div className="absolute inset-4 bg-blue-200/50 blur-[60px] rounded-full z-0"></div>
                                <img
                                    src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800"
                                    alt="Our Office"
                                    className="rounded-2xl shadow-xl relative z-10 border-4 border-white"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-20 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="bg-slate-50 p-10 rounded-2xl border-t-4 border-blue-500 shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-2xl font-extrabold text-slate-900 mb-4">Our Vision</h3>
                            <p className="text-lg leading-relaxed text-slate-600">
                                To be the leading and most trusted mobility partner in Indonesia, setting the standard for quality, reliability, and customer service in the vehicle rental industry.
                            </p>
                        </div>
                        <div className="bg-slate-50 p-10 rounded-2xl border-t-4 border-green-500 shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-2xl font-extrabold text-slate-900 mb-4">Our Mission</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <FaCheckCircle className="text-green-500 mt-1 shrink-0 text-xl" />
                                    <span className="text-slate-700">Provide a modern, meticulously maintained fleet of vehicles.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <FaCheckCircle className="text-green-500 mt-1 shrink-0 text-xl" />
                                    <span className="text-slate-700">Deliver exceptional customer service with a primary focus on satisfaction.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <FaCheckCircle className="text-green-500 mt-1 shrink-0 text-xl" />
                                    <span className="text-slate-700">Ensure transparent pricing and a seamless booking experience.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Areas */}
            <section className="py-20 pb-32">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <FaMapMarkedAlt className="text-4xl text-blue-600" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-slate-900 mb-6">Our Service Areas</h2>
                    <p className="text-xl mb-10 text-slate-600">
                        Currently, we proudly serve Major cities and tourist destinations across Indonesia. We are continually expanding our reach to serve you better.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        {['Jakarta', 'Bali', 'Surabaya', 'Bandung', 'Yogyakarta', 'Medan'].map((city, idx) => (
                            <span key={idx} className="px-6 py-3 rounded-full border border-slate-200 bg-white text-slate-700 font-bold hover:border-blue-500 hover:text-blue-600 cursor-pointer transition-colors shadow-sm">
                                {city}
                            </span>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
