import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaUserFriends, FaCog, FaGasPump, FaWhatsapp } from 'react-icons/fa';

const VehicleCard = ({ vehicle }) => {
    const [duration, setDuration] = useState(1);
    const [pickupDate, setPickupDate] = useState('');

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
        <div className="bg-white rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 group flex flex-col h-full relative shadow-md hover:shadow-xl border border-slate-100">
            <Link to={`/vehicle/${vehicle.id}`} className="relative h-56 overflow-hidden block">
                <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur text-blue-700 px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                    {formatPrice(vehicle.pricePerDay)} / Day
                </div>
            </Link>

            <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <Link to={`/vehicle/${vehicle.id}`}>
                        <h3 className="text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors">{vehicle.name}</h3>
                    </Link>
                    <Link
                        to={`/vehicle/${vehicle.id}`}
                        className="text-blue-600 font-bold text-xs hover:underline uppercase tracking-wider"
                    >
                        Details
                    </Link>
                </div>
                <p className="text-slate-500 text-sm mb-5 flex-grow line-clamp-2">{vehicle.description}</p>

                <div className="grid grid-cols-3 gap-2 mb-6 text-sm text-slate-700">
                    <div className="flex flex-col items-center p-2 rounded-lg bg-slate-50 border border-slate-100">
                        <FaCog className="text-blue-500 mb-1" />
                        <span className="text-xs font-medium">{vehicle.transmission}</span>
                    </div>
                    <div className="flex flex-col items-center p-2 rounded-lg bg-slate-50 border border-slate-100">
                        <FaUserFriends className="text-blue-500 mb-1" />
                        <span className="text-xs font-medium">{vehicle.capacity} Seats</span>
                    </div>
                    <div className="flex flex-col items-center p-2 rounded-lg bg-slate-50 border border-slate-100">
                        <FaGasPump className="text-blue-500 mb-1" />
                        <span className="text-xs font-medium">{vehicle.fuelType}</span>
                    </div>
                </div>

                <div className="border-t border-slate-100 pt-4 mt-auto">
                    <div className="grid grid-cols-2 gap-3 mb-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 mb-1">Duration (Days)</label>
                            <input
                                type="number"
                                min="1"
                                max="30"
                                value={duration}
                                onChange={(e) => setDuration(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-lg px-3 py-2 outline-none focus:border-blue-500 text-sm transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 mb-1">Pickup Date</label>
                            <input
                                type="date"
                                value={pickupDate}
                                onChange={(e) => setPickupDate(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-lg px-3 py-2 outline-none focus:border-blue-500 text-sm transition-colors"
                            />
                        </div>
                    </div>

                    <button
                        onClick={handleBookWhatsApp}
                        className="w-full py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-bold flex items-center justify-center gap-2 transition-colors shadow-[0_4px_10px_rgba(34,197,94,0.3)] hover:shadow-[0_6px_15px_rgba(34,197,94,0.4)]"
                    >
                        <FaWhatsapp className="text-xl" />
                        Book via WhatsApp
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VehicleCard;
