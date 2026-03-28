import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import FloatingActions from './components/FloatingActions';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AcademicsPage from './pages/AcademicsPage';
import DepartmentsPage from './pages/DepartmentsPage';
import DepartmentDetailPage from './pages/DepartmentDetailPage';
import AdmissionsPage from './pages/AdmissionsPage';
import ResearchPage from './pages/ResearchPage';
import PlacementsPage from './pages/PlacementsPage';
import StudentLifePage from './pages/StudentLifePage';
import NoticesPage from './pages/NoticesPage';
import ContactPage from './pages/ContactPage';

import './App.css';

function Layout({ children }) {
  return (
    <div className="app">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <ChatBot />
      <FloatingActions />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout><HomePage /></Layout>} />
          <Route path="/about" element={<Layout><AboutPage /></Layout>} />
          <Route path="/academics" element={<Layout><AcademicsPage /></Layout>} />
          <Route path="/departments" element={<Layout><DepartmentsPage /></Layout>} />
          <Route path="/departments/:id" element={<Layout><DepartmentDetailPage /></Layout>} />
          <Route path="/admissions" element={<Layout><AdmissionsPage /></Layout>} />
          <Route path="/research" element={<Layout><ResearchPage /></Layout>} />
          <Route path="/placements" element={<Layout><PlacementsPage /></Layout>} />
          <Route path="/student-life" element={<Layout><StudentLifePage /></Layout>} />
          <Route path="/notices" element={<Layout><NoticesPage /></Layout>} />
          <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
