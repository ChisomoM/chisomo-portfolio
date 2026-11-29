import { ThemeProvider } from './theme';
import { AppShell } from './components/layout';
import {
  HeroSection,
  ToolMarquee,
  HelpSection,
  ProjectsSection,
  LeadershipSection,
  ExperienceSection,
  ContactSection,
} from './sections';
import './App.css';

function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <AppShell>
        <HeroSection />
        <ToolMarquee />
        <HelpSection />
        <ProjectsSection />
        <LeadershipSection />
        <ExperienceSection />
        <ContactSection />
      </AppShell>
    </ThemeProvider>
  );
}

export default App;
