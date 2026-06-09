import React from 'react';
import img from '../images/5.jpeg'; 
import { Link } from 'react-router-dom';

const Intro = () => {
    return (
        <section className="bg-white py-16 px-6 md:py-24 md:px-12 lg:px-24" id="about">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center" data-aos="fade-up">
                
                {/* Left Side: Image Layout with Accent Effects */}
                <div className="relative group">
                    <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 opacity-10 blur-lg group-hover:opacity-15 transition duration-500"></div>
                    <div className="relative overflow-hidden rounded-2xl bg-slate-100 shadow-xl border border-slate-100">
                        <img 
                            alt="Ludaz Aluminium Workshop and Showcase" 
                            className="w-full h-[400px] md:h-[500px] object-cover object-center transition duration-500 hover:scale-105" 
                            src={img} 
                        />
                    </div>
                </div>

                {/* Right Side: Copywriting & Content */}
                <div className="space-y-6" data-aos="zoom-in" data-aos-delay="300">
                    <div className="space-y-3">
                        <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase">
                            Who We Are
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
                            Ludaz Aluminium General Dealers
                        </h2>
                    </div>

                    <p className="text-lg leading-relaxed text-slate-700 font-medium border-l-4 border-blue-600 pl-4">
                        A premier, registered Zambian enterprise specializing in the fabrication, supply, and professional installation of high-quality aluminium and interior structural fittings.
                    </p>
                    
                    <div className="space-y-4 text-base leading-relaxed text-slate-600">
                        <p>
                            Under the strategic leadership of Founder and CEO, <strong>Joshua Sichombwe</strong>, the company has built a solid reputation for delivering durable, precise, and aesthetically superior structural solutions to residential, commercial, and institutional clients across Lusaka and surrounding regions.
                        </p>
                        <p>
                            Operating from our strategic base on <strong>Chitanda Road in Chunga, Lusaka</strong>, Ludaz Aluminium has grown from a local contractor into a trusted enterprise capable of handling large-scale commercial office fit-outs, luxury residential shower enclosures, and secure, modern sliding door systems. Our history is anchored on a single, unchanging promise: doing the job right the first time.
                        </p>
                    </div>

                    <div className="pt-4">
                        <Link 
                            to="/contact" 
                            className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-blue-600 hover:bg-blue-700 transition duration-200 shadow-lg shadow-blue-600/20 rounded-xl w-full sm:w-auto group"
                        >
                            Contact us
                            <svg 
                                className="w-4 h-4 ml-2 transform transition-transform duration-200 group-hover:translate-x-1" 
                                xmlns="http://www.w3.org/2000/svg" 
                                viewBox="0 0 20 20" 
                                fill="currentColor"
                            >
                                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path>
                            </svg>
                        </Link>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Intro;