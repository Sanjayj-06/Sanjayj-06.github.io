import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { homeConfig } from './data/homeConfig';
import { fetchAllPortfolioSheets } from './services/googleSheetService';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ExperienceSection from './components/ExperienceSection';
import LeadershipSection from './components/LeadershipSection';
import ResearchSection from './components/ResearchSection';
import ProfessionalEngagementSection from './components/ProfessionalEngagementSection';
import EducationSection from './components/EducationSection';
import TestimonialsSection from './components/TestimonialsSection';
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
  'professional-engagement',
  'education',
  'testimonials',
  'talks',
  'gallery',
  'contact',
];

const INITIAL_SHEETS = {
  experiences: [],
  leadership: [],
  research: [],
  professionalEngagement: [],
  education: [],
  testimonials: [],
  projects: [],
  talks: [],
  gallery: [],
};

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [sheetData, setSheetData] = useState(INITIAL_SHEETS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let mounted = true;

    fetchAllPortfolioSheets()
      .then((data) => {
        if (mounted) {
          setSheetData(data);
          setError(false);
        }
      })
      .catch(() => {
        if (mounted) {
          setError(true);
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);

      const offset = 150;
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
        home={homeConfig}
        activeSection={activeSection}
        isScrolled={isScrolled}
      />

      <HeroSection home={homeConfig} />
      <ExperienceSection
        experiences={sheetData.experiences}
        loading={loading}
        error={error}
      />
      <LeadershipSection
        leadership={sheetData.leadership}
        loading={loading}
        error={error}
      />
      <ResearchSection
        research={sheetData.research}
        loading={loading}
        error={error}
      />
      <ProjectsSection
        projects={sheetData.projects}
        loading={loading}
        error={error}
      />
      <ProfessionalEngagementSection
        engagements={sheetData.professionalEngagement}
        loading={loading}
        error={error}
      />
      <EducationSection
        education={sheetData.education}
        loading={loading}
        error={error}
      />
      <TestimonialsSection
        testimonials={sheetData.testimonials}
        loading={loading}
        error={error}
      />
      <TalksSection
        talks={sheetData.talks}
        loading={loading}
        error={error}
      />
      <GallerySection
        gallery={sheetData.gallery}
        loading={loading}
        error={error}
      />
      <ContactSection home={homeConfig} />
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
