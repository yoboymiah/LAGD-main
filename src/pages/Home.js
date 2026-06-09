import React from 'react';
import Clients from '../components/Clients';
import Cta from '../components/Cta';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Intro from '../components/Intro';
import CompanyTeam from '../components/CompanyTeam';
import Services from '../components/Services';
import MissionComponent from '../components/MissionComponent';
import VisionComponent from '../components/VisionComponent'; // 👈 Imported your Vision component here

const Home = () => {
    return (
        <>
            <Hero />
            <Intro />
            <MissionComponent />
            <VisionComponent /> {/* 👈 Added right under Mission for a seamless visual flow */}
            <Services />
            <CompanyTeam />
            <Clients />
            <Cta/>
            <Footer />
        </>
    )
}

export default Home;