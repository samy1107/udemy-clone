import Navbar from '../components/Navbar'; 
import PromoCarousel from '../components/PromoCarousel';
import CarouselSection from '../components/CarouselSection.jsx';
import HeroAI from '../components/HeroAI.jsx';
import SkillsSection from '../components/SkillsSection.jsx';
import FooterLogos from '../components/Footer.jsx';

export default function Home(){
    return(
        <div>
            <Navbar></Navbar>
            <PromoCarousel />
            <CarouselSection/>
            <HeroAI/>
            <SkillsSection/>
            <FooterLogos/>

        </div>
    )
}