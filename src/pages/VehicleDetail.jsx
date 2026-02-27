import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaChevronLeft, FaCog, FaUserFriends, FaGasPump, FaWhatsapp, FaShieldAlt, FaCheckCircle } from 'react-icons/fa';
import { vehicles } from '../data/vehicles';

const VehicleDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [vehicle, setVehicle] = useState(null);
    const [duration, setDuration] = useState(1);
    const [pickupDate, setPickupDate] = useState('');

    useEffect(() => {
        const foundVehicle = vehicles.find(v => v.id === id);
        if (foundVehicle) {
            setVehicle(foundVehicle);
        } else {
            // Handle vehicle not found - maybe redirect to home or show error
        }
    }, [id]);

    if (!vehicle) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-slate-800 mb-4">Vehicle not found</h2>
                    <Link to="/" className="text-blue-600 font-semibold hover:underline">Back to Home</Link>
                </div>
            </div>
        );
    }

    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(price);
    };

    const handleBookWhatsApp = (e) => {
        e.preventDefault();
        if (!pickupDate) {
            alert('Please select a pickup date before booking.');
            return;
        }

        const message = `Hello Garuda Rental,\nI would like to book:\n\nVehicle: ${vehicle.name}\nRental Duration: ${duration} Days\nPickup Date: ${pickupDate}\n\nPlease provide availability details. Thank you.`;
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/6281234567890?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-20">
            <div className="container mx-auto px-4 max-w-7xl pt-8">
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors mb-8 font-medium"
                >
                    <FaChevronLeft /> Back to List
                </button>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left Side: Image and Specs */}
                    <div className="lg:w-2/3">
                        <div className="bg-white p-2 rounded-3xl shadow-xl shadow-slate-200/50 border border-white relative overflow-hidden mb-8">
                            <img
                                src={vehicle.image}
                                alt={vehicle.name}
                                className="w-full h-auto max-h-[500px] object-cover rounded-2xl"
                            />
                            <div className="absolute top-6 left-6 bg-blue-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                                {vehicle.type === 'car' ? 'Premium Car' : 'Premium Bike'}
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-8">
                            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">{vehicle.name}</h1>
                            <div className="flex items-center gap-2 mb-6 text-blue-600 font-bold text-2xl">
                                {formatPrice(vehicle.pricePerDay)} <span className="text-slate-400 text-sm font-normal">/ Day</span>
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-4">Description</h3>
                            <p className="text-slate-600 text-lg leading-relaxed mb-8">
                                {vehicle.description} Our {vehicle.name} is meticulously maintained to provide you with the best experience.
                                Whether it's for business or pleasure, this vehicle offers the perfect blend of performance, style, and reliability.
                            </p>

                            <h3 className="text-xl font-bold text-slate-900 mb-4">General Specifications</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                                <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center border border-slate-100">
                                    <FaCog className="text-blue-600 text-2xl mb-2" />
                                    <p className="text-xs text-slate-500 uppercase font-bold mb-1">Transmission</p>
                                    <p className="text-slate-900 font-bold">{vehicle.transmission}</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center border border-slate-100">
                                    <FaUserFriends className="text-blue-600 text-2xl mb-2" />
                                    <p className="text-xs text-slate-500 uppercase font-bold mb-1">Capacity</p>
                                    <p className="text-slate-900 font-bold">{vehicle.capacity} Seats</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center border border-slate-100">
                                    <FaGasPump className="text-blue-600 text-2xl mb-2" />
                                    <p className="text-xs text-slate-500 uppercase font-bold mb-1">Fuel Type</p>
                                    <p className="text-slate-900 font-bold">{vehicle.fuelType}</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center border border-slate-100">
                                    <FaShieldAlt className="text-blue-600 text-2xl mb-2" />
                                    <p className="text-xs text-slate-500 uppercase font-bold mb-1">Insurance</p>
                                    <p className="text-slate-900 font-bold">Fully Covered</p>
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-4">Rental Includes</h3>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {[
                                    'Clean & Sanitized Vehicle',
                                    'Emergency Roadside Support',
                                    'Basic Maintenance',
                                    'Registration Papers (STNK)',
                                    'Full Fuel on Delivery',
                                    '24/7 Hotline Support'
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-slate-700">
                                        <FaCheckCircle className="text-green-500 shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right Side: Booking Card */}
                    <div className="lg:w-1/3">
                        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 sticky top-32">
                            <h3 className="text-2xl font-bold text-slate-900 mb-6">Book This Vehicle</h3>

                            <div className="space-y-6 mb-8">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Select Duration (Days)</label>
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => setDuration(Math.max(1, duration - 1))}
                                            className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-xl font-bold hover:bg-slate-50 transition-colors"
                                        >
                                            -
                                        </button>
                                        <input
                                            type="number"
                                            min="1"
                                            max="30"
                                            value={duration}
                                            onChange={(e) => setDuration(parseInt(e.target.value) || 1)}
                                            className="w-20 text-center text-2xl font-bold text-slate-900 outline-none"
                                        />
                                        <button
                                            onClick={() => setDuration(Math.min(30, duration + 1))}
                                            className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-xl font-bold hover:bg-slate-50 transition-colors"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Pickup Date</label>
                                    <input
                                        type="date"
                                        value={pickupDate}
                                        onChange={(e) => setPickupDate(e.target.value)}
                                        className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors font-medium"
                                    />
                                </div>

                                <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-slate-600 font-medium">Rental Cost</span>
                                        <span className="text-slate-900 font-bold">{formatPrice(vehicle.pricePerDay)} x {duration}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-lg border-t border-blue-200 pt-2 mt-2">
                                        <span className="text-slate-900 font-extrabold uppercase text-xs tracking-wider">Estimated Total</span>
                                        <span className="text-blue-700 font-extrabold text-xl">{formatPrice(vehicle.pricePerDay * duration)}</span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handleBookWhatsApp}
                                className="w-full py-4 rounded-2xl bg-green-500 hover:bg-green-600 text-white font-bold text-lg flex items-center justify-center gap-3 transition-colors shadow-[0_8px_20px_rgba(34,197,94,0.3)] hover:shadow-[0_10px_25px_rgba(34,197,94,0.4)]"
                            >
                                <FaWhatsapp className="text-2xl" /> Book via WhatsApp
                            </button>
                            <p className="text-center text-slate-400 text-xs mt-4">
                                No upfront payment required. Confirm availability first.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VehicleDetail;
