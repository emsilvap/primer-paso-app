import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { WizardPage } from './pages/WizardPage';
import { ResultsPage } from './pages/ResultsPage';
import { CenterDetailPage } from './pages/CenterDetailPage';
import { MapPage } from './pages/MapPage';
import { CommunityPage } from './pages/CommunityPage';
import { TelehealthPage } from './pages/TelehealthPage';
import { AssessmentPage } from './pages/AssessmentPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="wizard" element={<WizardPage />} />
        <Route path="results" element={<ResultsPage />} />
        <Route path="center/:id" element={<CenterDetailPage />} />
        <Route path="map" element={<MapPage />} />
        <Route path="community" element={<CommunityPage />} />
        <Route path="telehealth" element={<TelehealthPage />} />
        <Route path="assessment" element={<AssessmentPage />} />
      </Route>
    </Routes>
  );
}

export default App;
