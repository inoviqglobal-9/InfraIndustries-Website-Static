import SEO from '../components/common/SEO';
import HeroSlider from '../components/home/HeroSlider';
import AboutPreview from '../components/home/AboutPreview';
import ServicesPreview from '../components/home/ServicesPreview';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Statistics from '../components/home/Statistics';
import FeaturedProjects from '../components/home/FeaturedProjects';
import WorkingProcess from '../components/home/WorkingProcess';
import IndustriesSection from '../components/home/IndustriesSection';
import CTASection from '../components/home/CTASection';

export default function Home() {
  return (
    <>
      <SEO
        path="/"
        description="Explore Kirti Industries infrastructure factors and engineered rubber product solutions across Bridges, Roads & Highways, Buildings, Tunnels, and Industrial applications."
      />
      <HeroSlider />
      <AboutPreview />
      <ServicesPreview />
      <WhyChooseUs />
      <Statistics />
      <FeaturedProjects />
      <WorkingProcess />
      <IndustriesSection />
      <CTASection />
    </>
  );
}
