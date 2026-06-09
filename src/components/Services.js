import React from 'react';

const Services = () => {

    const serviceList = [
        {
            title: "Heavy-Duty Sliding Doors",
            description: "Custom engineering and flawless installation of heavy-duty sliding doors for luxury residential and commercial properties.",
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80"
        },
        {
            title: "Premium Window Systems",
            description: "High-quality custom window systems designed for modern construction demands, combining durability with aesthetic appeal.",
            image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=600&q=80"
        },
        {
            title: "Glass Shower Cubicles",
            description: "Customized glass shower cubicles for luxury residential and commercial bathrooms, featuring premium materials and precise installation.",
            image: "https://images.pexels.com/photos/6585623/pexels-photo-6585623.jpeg?auto=compress&cs=tinysrgb&w=600" // 👈 Swapped to a highly reliable, high-resolution direct image path
        },
        {
            title: "Office Partitioning & Retail",
            description: "Professional office partitioning and custom-built retail showcases for commercial transformations, plus PVC ceiling and precision tile fitting.",
            image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80"
        }
    ];

    return (
        <div id="services" className="bg-slate-50 py-16 px-6 md:py-24 md:px-12 lg:px-24">
            {/* Header Section */}
            <section data-aos="zoom-in-down" className="max-w-7xl mx-auto mb-16 text-center">
                <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase">
                    Our Expertise
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mt-2">
                    Our Core Services
                </h2>
                <div className='flex justify-center mt-3 mb-4'>
                    <div className='w-16 h-1 bg-blue-600 rounded-full'></div>
                </div>
                <p className="max-w-2xl mx-auto text-lg text-slate-600 font-medium">
                    Premier Aluminium &amp; Interior Structural Fittings across Zambia
                </p>
            </section>

            {/* Service Cards Grid */}
            <section className="max-w-7xl mx-auto mb-24" data-aos="fade-down" data-aos-delay="300">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {serviceList.map((service, index) => (
                        <div 
                            key={index} 
                            className="bg-white group overflow-hidden rounded-2xl shadow-md border border-slate-100 hover:bg-slate-900 transition-all duration-300 flex flex-col h-full"
                        >
                            {/* Card Image Frame */}
                            <div className="h-48 overflow-hidden bg-slate-200 relative">
                                <img 
                                    alt={service.title} 
                                    className="w-full h-full object-cover object-center group-hover:scale-110 transition duration-500 ease-in-out" 
                                    src={service.image} 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                            </div>
                            
                            {/* Card Body */}
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="font-bold text-xl text-slate-900 group-hover:text-white transition-colors duration-200 mb-3">
                                    {service.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-slate-600 group-hover:text-slate-300 transition-colors duration-200 font-medium">
                                    {service.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* "We Build & Collaborate" Secondary Layout */}
            <section className="max-w-7xl mx-auto border-t border-slate-200/80 pt-16" data-aos="zoom-out">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    
                    {/* Feature 1: We Build */}
                    <div className="space-y-4">
                        <div className="inline-flex p-3 rounded-xl bg-blue-50 text-blue-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" className='fill-current'>
                                <path d="M2 12h2a7.986 7.986 0 0 1 2.337-5.663 7.91 7.91 0 0 1 2.542-1.71 8.12 8.12 0 0 1 6.13-.041A2.488 2.488 0 0 0 17.5 7C18.886 7 20 5.886 20 4.5S18.886 2 17.5 2c-.689 0-1.312.276-1.763.725-2.431-.973-5.223-.958-7.635.059a9.928 9.928 0 0 0-3.18 2.139 9.92 9.92 0 0 0-2.14 3.179A10.005 10.005 0 0 0 2 12zm17.373 3.122c-.401.952-.977 1.808-1.71 2.541s-1.589 1.309-2.542 1.71a8.12 8.12 0 0 1-6.13.041A2.488 2.488 0 0 0 6.5 17C5.114 17 4 18.114 4 19.5S5.114 22 6.5 22c.689 0 1.312-.276 1.763-.725A9.965 9.965 0 0 0 12 22a9.983 9.983 0 0 0 9.217-6.102A9.992 9.992 0 0 0 22 12h-2a7.993 7.993 0 0 1-.627 3.122z"></path>
                                <path d="M12 7.462c-2.502 0-4.538 2.036-4.538 4.538S9.498 16.538 12 16.538s4.538-2.036 4.538-4.538S14.502 7.462 12 7.462zm0 7.076c-1.399 0-2.538-1.139-2.538-2.538S10.601 9.462 12 9.462s2.538 1.139 2.538 2.538-1.139 2.538-2.538 2.538z"></path>
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">
                          We <span className="text-blue-600 font-extrabold">Build</span>
                        </h3>
                        <p className="text-base leading-relaxed text-slate-600 font-medium">
                            Ludaz Aluminium General Dealers specializes in the fabrication, supply, and professional installation of high-quality aluminium and interior structural fittings. Our comprehensive suite of services is designed to meet the precise demands of modern construction and interior design. We focus on custom engineering and flawless production.
                        </p>
                    </div>

                    {/* Feature 2: We Collaborate */}
                    <div className="space-y-4">
                        <div className="inline-flex p-3 rounded-xl bg-blue-50 text-blue-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" className='fill-current'>
                                <path d="m7.375 16.781 1.25-1.562L4.601 12l4.024-3.219-1.25-1.562-5 4a1 1 0 0 0 0 1.562l5 4zm9.25-9.562-1.25 1.562L19.399 12l-4.024 3.219 1.25 1.562 5-4a1 1 0 0 0 0-1.562l-5-4zm-1.649-4.003-4 18-1.953-.434 4-18z"></path>
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">
                          We <span className="text-blue-600 font-extrabold">Collaborate</span>
                        </h3>
                        <p className="text-base leading-relaxed text-slate-600 font-medium">
                            Furthermore, we extend our expertise into commercial interior transformations, offering professional office partitioning, custom-built retail showcases, and high-end finishing services including PVC ceiling installation and precision tile fitting. Our approach ensures every project maps to structural architecture specifications.
                        </p>
                    </div>

                </div>
            </section>
        </div>
    );
};

export default Services;