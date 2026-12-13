import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ExperienceSection from './components/ExperienceSection';
import LeadershipSection from './components/LeadershipSection';
import ResearchSection from './components/ResearchSection';
import ProjectsSection from './components/ProjectsSection';
import TalksSection from './components/TalksSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';

const SECTION_IDS = [
  'home',
  'experience',
  'leadership',
  'research',
  'projects',
  'talks',
  'gallery',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const offset = 160;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <View style={styles.root}>
      <Navbar
        profile={portfolioData.profile}
        activeSection={activeSection}
        isScrolled={isScrolled}
      />

      <HeroSection profile={portfolioData.profile} />
      <ExperienceSection experiences={portfolioData.experiences} />
      <LeadershipSection leadership={portfolioData.leadership} />
      <ResearchSection research={portfolioData.research} />
      <ProjectsSection projects={portfolioData.projects} />
      <TalksSection talks={portfolioData.talks} />
      <GallerySection gallery={portfolioData.gallery} />
      <ContactSection
        profile={portfolioData.profile}
        contact={portfolioData.contact}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    minHeight: '100vh',
    backgroundColor: '#FFFFFF',
  },
});
