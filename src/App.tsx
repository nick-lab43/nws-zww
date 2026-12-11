import { Routes, Route } from 'react-router';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ITConsulting from './pages/ITConsulting';
import ManagedIT from './pages/ManagedIT';
import BusinessSolutions from './pages/BusinessSolutions';
import WebSolutions from './pages/WebSolutions';
import StartupServices from './pages/StartupServices';
import DataAnalytics from './pages/DataAnalytics';
import OfficeInfrastructure from './pages/OfficeInfrastructure';
import Industries from './pages/Industries';
import Insights from './pages/Insights';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/it-consulting" element={<ITConsulting />} />
        <Route path="/services/managed-it" element={<ManagedIT />} />
        <Route path="/services/business-solutions" element={<BusinessSolutions />} />
        <Route path="/services/web-solutions" element={<WebSolutions />} />
        <Route path="/services/startup-services" element={<StartupServices />} />
        <Route path="/services/data-analytics" element={<DataAnalytics />} />
        <Route path="/services/office-infrastructure" element={<OfficeInfrastructure />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
