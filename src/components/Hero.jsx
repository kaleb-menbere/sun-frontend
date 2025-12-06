import React from 'react';
// Import the shared company data
import { COMPANY_DATA } from '../data/constants';

const Hero = () => {
    const { name, motto } = COMPANY_DATA;

    return (
        <section id="home" className="relative bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
                <div className="lg:grid lg:grid-cols-12 lg:gap-8">
                    
                    {/* Text Content */}
                    <div className="md:col-span-6 lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
                        <h1 className="mt-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white sm:mt-5 sm:text-6xl lg:mt-6 xl:text-7xl">
                            <span className="block">{name}</span>
                            <span className="block text-indigo-600 dark:text-indigo-400">Pioneering Eye Care.</span>
                        </h1>
                        <p className="mt-3 text-base text-gray-500 dark:text-gray-300 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl">
                            {motto}
                        </p>
                        
                        {/* Call to Action Buttons */}
                        <div className="mt-10 sm:flex sm:justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
                            <a 
                                href="#products"
                                className="w-full sm:w-auto flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-xl shadow-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300 transform hover:scale-105"
                            >
                                Explore Products
                            </a>
                            <a 
                                href="#contact"
                                className="w-full sm:w-auto flex items-center justify-center px-8 py-3 border border-indigo-200 text-base font-medium rounded-xl shadow-lg text-indigo-700 bg-white hover:bg-gray-50 dark:bg-gray-700 dark:text-indigo-300 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300 transform hover:scale-105"
                            >
                                Get in Touch
                            </a>
                        </div>
                    </div>

                    {/* Image Placeholder */}
                    <div className="mt-12 lg:mt-0 md:col-span-6 lg:col-span-5">
                        <div className="rounded-2xl shadow-2xl overflow-hidden bg-indigo-500/10 dark:bg-indigo-900/10 p-4">
                            {/* Placeholder for a relevant image */}
                            <img
                                className="w-full h-auto object-cover rounded-xl"
                                src="https://placehold.co/800x600/6366f1/ffffff?text=Advanced+Optics"
                                alt="Advanced Optical Technology illustration"
                                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/800x600/4f46e5/ffffff?text=Visionary+Solutions" }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// MANDATORY FIX: Export the component as the default export
export default Hero;