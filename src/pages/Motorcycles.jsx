import React from 'react';
import VehicleCard from '../components/VehicleCard';
import { vehicles } from '../data/vehicles';

const Motorcycles = () => {
    const motorcycles = vehicles.filter(v => v.type === 'motorcycle');

    return (
        <div className="bg-slate-50 min-h-screen pb-24 pt-10">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Our Premium <span className="gradient-text">Motorcycles</span></h1>
                    <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
                        Beat the traffic and enjoy the breeze with our fleet of reliable scooters and motorcycles. Perfect for quick urban mobility and scenic tours.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {motorcycles.map(motorcycle => (
                        <VehicleCard key={motorcycle.id} vehicle={motorcycle} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Motorcycles;
