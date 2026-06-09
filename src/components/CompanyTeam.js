import React from 'react';
import image2 from '../images/2.jpeg';
import image3 from '../images/3.jpeg';
import image4 from '../images/4.jpeg';

const CompanyTeam = () => {
    const teamMembers = [
        {
            name: 'Joshua Sichombwe',
            role: 'Chief Executive Officer',
            image: image2
        },
        {
            name: 'Daimon Mlauli',
            role: 'Chief Fabricator',
            image: image3
        },
        {
            name: 'Lucas Zulu',
            role: 'Marketing',
            image: image4
        }
    ];

    return (
        <>
            <div className="my-4 py-4" id='company-team'>
                <h2 className="my-2 text-center text-3xl text-blue-900 uppercase font-bold">Company Team</h2>
                <div className='flex justify-center'>
                    <div className='w-24 border-b-4 border-blue-900 mb-8'></div>
                </div>

                <div className="px-4" data-aos="fade-down" data-aos-delay="600">
                    {/* Added items-stretch to make all columns equal height */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                        {teamMembers.map((member, index) => (
                            /* Added flex flex-col h-full to ensure cards occupy uniform height */
                            <div key={index} className="flex flex-col h-full bg-white transition-all ease-in-out duration-400 overflow-hidden text-gray-700 hover:scale-105 rounded-lg shadow-2xl p-3">
                                <div className="m-2 text-center text-sm flex flex-col flex-grow">
                                    
                                    {/* Fixed height container with hidden overflow */}
                                    <div className="w-full h-72 rounded-lg mb-4 overflow-hidden">
                                        <img 
                                            src={member.image} 
                                            alt={member.name}
                                            /* Changed to h-full and object-cover to force uniform card shapes */
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    
                                    {/* Text content elements */}
                                    <h4 className="font-semibold my-2 text-lg md:text-2xl text-center mb-2">{member.name}</h4>
                                    <p className="text-blue-900 font-medium text-md md:text-lg text-center mb-2">{member.role}</p>
                                    
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default CompanyTeam;