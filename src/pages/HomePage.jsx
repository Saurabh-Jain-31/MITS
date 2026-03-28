import Hero from '../components/Hero';
import About from '../components/About';
import Dashboard from '../components/Dashboard';
import Academics from '../components/Academics';
import Departments from '../components/Departments';
import Announcements from '../components/Announcements';
import Resources from '../components/Resources';
import Timeline from '../components/Timeline';
import CGPACalculator from '../components/CGPACalculator';
import CampusNavigator from '../components/CampusNavigator';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Dashboard />
      <Academics />
      <Departments />
      <Announcements />
      <Resources />
      <Timeline />
      <CGPACalculator />
      <CampusNavigator />
      <Contact />
    </>
  );
}
