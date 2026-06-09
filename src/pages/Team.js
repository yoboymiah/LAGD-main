import React from 'react';

const Team = () => {
    return (
        <div id="team" className="bg-gray-100 py-12">
            <section data-aos="zoom-in-down">
                <div className="my-4 py-4">
                    <h2 className="my-2 text-center text-3xl text-blue-900 uppercase font-bold">Our Team</h2>
                    
                    <div className='flex justify-center'>
                        <div className='w-24 border-b-4 border-blue-900'></div>
                    </div>
                    <h2 className="mt-4 mx-12 text-center text-xl lg:text-2xl font-semibold text-blue-900">Meet the experts behind Ludaz Aluminium General Dealers</h2>
                </div>

                <div className="px-12" data-aos="fade-down" data-aos-delay="600">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        
                        <div className="bg-white transition-all ease-in-out duration-400 overflow-hidden text-gray-700 hover:bg-gray-500 hover:text-white rounded-lg shadow-2xl p-3 group">
                            <div className="m-2 text-justify text-sm">
                                <img 
                                    alt="team member" 
                                    className="rounded-t group-hover:scale-[1.15] transition duration-1000 ease-in-out" 
                                    src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png" 
                                    style={{width: '120px', height: '120px', objectFit: 'contain'}}
                                />
                                <h2 className="font-semibold my-4 text-2xl text-center">John Mukosa</h2>
                                <p className="text-md font-medium text-blue-600">Founder & CEO</p>
                                <p className="text-md font-medium">
                                    Leading the company with 15+ years of experience in aluminium fabrication and structural fittings. Passionate about delivering quality craftsmanship.
                                </p>
                            </div>
                        </div>

                        <div className="bg-white transition-all ease-in-out duration-400 overflow-hidden text-gray-700 hover:bg-gray-500 hover:text-white rounded-lg shadow-2xl p-3 group">
                            <div className="m-2 text-justify text-sm">
                                <img 
                                    alt="team member" 
                                    className="rounded-t group-hover:scale-[1.15] transition duration-1000 ease-in-out" 
                                    src="https://cdn-icons-png.flaticon.com/512/4140/4140049.png" 
                                    style={{width: '120px', height: '120px', objectFit: 'contain'}}
                                />
                                <h2 className="font-semibold my-4 text-2xl text-center">Sarah Chambitta</h2>
                                <p className="text-md font-medium text-blue-600">Operations Manager</p>
                                <p className="text-md font-medium">
                                    Expert in project management and quality control. Ensures every installation meets our high standards and client expectations.
                                </p>
                            </div>
                        </div>

                        <div className="bg-white transition-all ease-in-out duration-400 overflow-hidden text-gray-700 hover:bg-gray-500 hover:text-white rounded-lg shadow-2xl p-3 group">
                            <div className="m-2 text-justify text-sm">
                                <img 
                                    alt="team member" 
                                    className="rounded-t group-hover:scale-[1.15] transition duration-1000 ease-in-out" 
                                    src="https://cdn-icons-png.flaticon.com/512/4140/4140051.png" 
                                    style={{width: '120px', height: '120px', objectFit: 'contain'}}
                                />
                                <h2 className="font-semibold my-4 text-2xl text-center">David Phiri</h2>
                                <p className="text-md font-medium text-blue-600">Master Fabricator</p>
                                <p className="text-md font-medium">
                                    Skilled craftsman specializing in custom aluminium fabrication. Expert in sliding doors, window systems, and precision tile fitting.
                                </p>
                            </div>
                        </div>

                        <div className="bg-white transition-all ease-in-out duration-400 overflow-hidden text-gray-700 hover:bg-gray-500 hover:text-white rounded-lg shadow-2xl p-3 group">
                            <div className="m-2 text-justify text-sm">
                                <img 
                                    alt="team member" 
                                    className="rounded-t group-hover:scale-[1.15] transition duration-1000 ease-in-out" 
                                    src="https://cdn-icons-png.flaticon.com/512/4140/4140037.png" 
                                    style={{width: '120px', height: '120px', objectFit: 'contain'}}
                                />
                                <h2 className="font-semibold my-4 text-2xl text-center">Grace Nkhoma</h2>
                                <p className="text-md font-medium text-blue-600">Installation Specialist</p>
                                <p className="text-md font-medium">
                                    Specializes in professional installation of glass shower cubicles, office partitioning, and PVC ceiling installation. Client-focused approach.
                                </p>
                            </div>
                        </div>                    
                    </div>
                </div>
            </section>

            <section>
                <div className="m-auto max-w-6xl p-2 md:p-12 h-5/6">
                    <div className="flex flex-col-reverse lg:flex-row py-8 justify-between lg:text-left" data-aos="zoom-out">
                        <div className="lg:w-1/2 flex flex-col lg:mx-4 justify-center">
                            <div className='text-blue-900 mb-4'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 24 24" className='fill-current'><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"></path></svg>
                            </div>
                            <h3 className="text-3xl text-blue-900 font-bold">Why Work With <span className='font-black'>Us</span></h3>
                            <div>
                                <p className='my-3 text-xl text-gray-600 font-semibold'>
                                    Our team combines expertise in fabrication, installation, and project management to deliver exceptional results. We're committed to quality craftsmanship, customer satisfaction, and maintaining the highest standards in aluminium and interior structural fittings across Zambia.
                                </p>
                            </div>
                        </div>
                        <div className="lg:w-1/2 flex flex-col lg:mx-4 justify-center">
                            <div className='text-blue-900 mb-4'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 24 24" className='fill-current'><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"></path></svg>
                            </div>
                            <h3 className="text-3xl text-blue-900 font-bold">Our <span className='font-black'>Commitment</span></h3>
                            <div>
                                <p className='my-3 text-xl text-gray-600 font-semibold'>
                                    At Ludaz Aluminium General Dealers, we believe our team is our greatest strength. Each member brings unique expertise and dedication to every project. We maintain open communication, collaborate effectively with clients, and ensure every installation reflects our commitment to excellence.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Team;