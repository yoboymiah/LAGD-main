import React from 'react';

const MissionComponent = () => {
  const pillars = [
    {
      title: "Premium Materials",
      description: "Sourcing and utilizing only top-tier, industry-certified raw materials engineered to withstand environmental demands."
    },
    {
      title: "Expert Team",
      description: "Empowering a dedicated, highly trained team of technical specialists who strictly adhere to international engineering benchmarks."
    },
    {
      title: "Optimized Timelines",
      description: "Optimizing project management timelines to ensure seamless, turnkey installations delivered on budget, every single time."
    },
    {
      title: "Lifelong Relationships",
      description: "Cultivating lifelong client relationships built on transparent communication, mutual trust, and an uncompromising stance on structural integrity."
    }
  ];

  return (
    <section className="bg-slate-50 py-16 px-6 md:py-24 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Left Side: Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase">
              Our Purpose
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              Our Mission
            </h2>
            <p className="text-lg leading-relaxed text-slate-600">
              Our mission is to sustainably enhance the asset value, security, and aesthetic elegance of our clients' properties by providing flawlessly executed, end-to-end aluminium fabrication and interior fitting services.
            </p>
          </div>

          <hr className="border-slate-200" />

          {/* Strategic Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((pillar, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center space-x-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-600">
                    0{index + 1}
                  </span>
                  <h3 className="text-base font-semibold text-slate-800">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-500 pl-9">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Image Grid */}
        <div className="grid grid-cols-12 gap-4 h-[450px] md:h-[500px]">
          {/* Main Top Left Image */}
          <div className="col-span-8 row-span-2 relative overflow-hidden rounded-2xl bg-slate-200 shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" 
              alt="Modern architecture interior" 
              className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 hover:scale-105"
            />
          </div>
          {/* Top Right Small Image */}
          <div className="col-span-4 relative overflow-hidden rounded-2xl bg-slate-200 shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80" 
              alt="Aluminium fabrication work" 
              className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 hover:scale-105"
            />
          </div>
          {/* Bottom Right Tall Image */}
          <div className="col-span-4 relative overflow-hidden rounded-2xl bg-slate-200 shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&q=80" 
              alt="Premium interior fitting" 
              className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 hover:scale-105"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default MissionComponent;