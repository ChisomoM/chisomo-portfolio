import React from 'react';
import {
  HeroSection,
  ToolMarquee,
  HelpSection,
  ProjectsSection,
  LeadershipSection,
  ExperienceSection,
  ContactSection,
} from '../sections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const HomePage: React.FC = () => {
  useDocumentTitle();
  return (
    <>
      <HeroSection />
      <ToolMarquee />
      <HelpSection />
      <ProjectsSection />
      <LeadershipSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
};
