import React from 'react';
import VehicleCard from '../components/VehicleCard';
import { vehicles } from '../data/vehicles';

const Cars = () => {
    const cars = vehicles.filter(v => v.type === 'car');

    return (
        <div className="bg-slate-50 min-h-screen pb-24 pt-10">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Our Premium <span className="gradient-text">Cars</span></h1>
                    <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
                        Choose from our diverse range of meticulously maintained cars. Whether you need a compact city drive or a spacious family SUV, we have the perfect ride for you.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {cars.map(car => (
                        <VehicleCard key={car.id} vehicle={car} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Cars;
