import React, { useEffect } from 'react'
import HeroSection from '../components/home/HeroSection'
import Banner from '../components/Banner'
import Products from './Shop';
import FeaturedProducts from '../components/home/FeaturedProducts';
import FrequentlyAskedQuestions from '../components/home/FrequentlyAskedQuestions';
import About from '../components/home/About';
import Contact from '../components/home/Contact';


const bannerItems = [
  { text: "Luxury Sofa is the best", image: "https://png.pngtree.com/png-clipart/20240310/original/pngtree-yellow-sofa-furniture-png-image_14552332.png" },
  { text: "Modern Chair", image: "https://img.freepik.com/free-psd/modern-wooden-sofa-with-natureinspired-design_191095-83780.jpg?semt=ais_incoming&w=740&q=80" },
  { text: "Wooden Table", image: "https://img.freepik.com/free-psd/modern-gray-armchair-with-wooden-frame-floor-lamp_632498-55774.jpg?semt=ais_incoming&w=740&q=80" },
  { text: "Luxury Sofa", image: "https://png.pngtree.com/png-clipart/20240310/original/pngtree-yellow-sofa-furniture-png-image_14552332.png" },
  { text: "Modern Chair", image: "https://img.freepik.com/free-psd/modern-wooden-sofa-with-natureinspired-design_191095-83780.jpg?semt=ais_incoming&w=740&q=80" },
  { text: "Wooden Table", image: "https://img.freepik.com/free-psd/modern-gray-armchair-with-wooden-frame-floor-lamp_632498-55774.jpg?semt=ais_incoming&w=740&q=80" },
];



const Home = () => {


  return (
    <div className='relative space-y-20 min-h-screen overflow-hidden md:px-10 '>
      <HeroSection />
      <Banner background='accentPrimary ' content={bannerItems} />
       <About />
      <FeaturedProducts />
    
      <FrequentlyAskedQuestions
        heading="Discover Our Latest Styles"
        image="/images/fashion.png"
        ctaText="Shop Our Collection"
        accordionItems={[
          { question: "What is your return policy?", answer: "You can return items within 30 days of purchase." },
          { question: "Do you ship internationally?", answer: "Yes, we ship worldwide with additional costs." },
          { question: "How can I track my order?", answer: "Once shipped, you’ll receive a tracking link via email." }
        ]}
      />


     <Contact />
    </div>
  )
}

export default Home