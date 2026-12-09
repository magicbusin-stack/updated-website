import AIDigitalSection from '../components/Home/AIDigitalSection';
import AwardsShowcase from '../components/Home/AwardsShowcase';
import EventsCampaigns from '../components/Home/EventsCampaigns';
import FAQSection from '../components/Home/FAQSectiom';
import GetInvolvedSection from '../components/Home/GetInvolvedSection';
import HeroCarousel from '../components/Home/HeroCarousel';
import OurOutreachSection from '../components/Home/OurOutreachSection';
import PartnersShowcase from '../components/Home/PartnersShowcase';
import ProgrammesSlider from '../components/Home/ProgrammesSlider';
import SectionHeading from '../components/Home/SectionHeading';
import SuccessStories from '../components/Home/SuccessStories';
import Layout from '../components/Layout';
import JourneySequence from '../components/programmes/JourneySequence';
import { homefaq } from '../components/Home/faqItems';
import FaqSchema from '../components/seo/FaqSchema';

export default function Home() {
  return (
    <Layout>
        <FaqSchema faqs={homefaq} />
        <HeroCarousel />
        <JourneySequence heading={<SectionHeading title="Childhood to Livelihood Journey" accent="Livelihood Journey" />} />
        <ProgrammesSlider />
        <OurOutreachSection />
        <SuccessStories />
        <AIDigitalSection />
        <PartnersShowcase />
        <GetInvolvedSection />
        <FAQSection  items={homefaq} showTag={false} titleAccent="Questions" subtitle="" />
    </Layout>
  );
}