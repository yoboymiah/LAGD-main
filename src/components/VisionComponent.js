import React from 'react';

const VisionComponent = () => {
  const objectives = [
    {
      title: "National Benchmark",
      description: "Establishing ourselves as Zambia's definitive standard for premium aluminium fabrication and advanced interior architectural engineering."
    },
    {
      title: "Market Expansion",
      description: "Expanding our strategic footprint and infrastructure beyond Lusaka to efficiently serve large-scale commercial developers nationwide."
    },
    {
      title: "Process Innovation",
      description: "Continually investing in modern production technology to refine design accuracy, increase efficiency, and elevate quality control."
    },
    {
      title: "Architectural Synergy",
      description: "Shaping the skylines and interior environments of tomorrow with structural solutions that seamlessly unify form, function, and absolute safety."
    }
  ];

  return (
    <section className="bg-white py-16 px-6 md:py-24 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Left Side: Image Grid (Flipped for layout variety on the page) */}
        <div className="grid grid-cols-12 gap-4 h-[450px] md:h-[500px] order-last lg:order-first">
          {/* Main Top Left Image */}
          <div className="col-span-8 row-span-2 relative overflow-hidden rounded-2xl bg-slate-200 shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" 
              alt="Modern commercial architectural skyline" 
              className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 hover:scale-105"
            />
          </div>
          {/* Top Right Small Image */}
          <div className="col-span-4 relative overflow-hidden rounded-2xl bg-slate-200 shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=400&q=80" 
              alt="Advanced interior architectural engineering" 
              className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 hover:scale-105"
            />
          </div>
          {/* Bottom Right Tall Image */}
          <div className="col-span-4 relative overflow-hidden rounded-2xl bg-slate-200 shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=400&q=80" 
              alt="Modern construction and engineering" 
              className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase">
              Our Horizon
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              Our Vision
            </h2>
            <p className="text-lg leading-relaxed text-slate-600">
              To establish Ludaz Aluminium General Dealers as the definitive benchmark for premium aluminium fabrication and advanced interior architectural engineering across Zambia, becoming the most sought-after partner for large-scale commercial developers, architectural firms, and discerning homeowners.
            </p>
          </div>

          <hr className="border-slate-200" />

          {/* Core Objectives Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {objectives.map((objective, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center space-x-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-600">
                    0{index + 1}
                  </span>
                  <h3 className="text-base font-semibold text-slate-800">
                    {objective.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-500 pl-9">
                  {objective.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default VisionComponent;