import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { JourneyPage } from './pages/JourneyPage';
import { StagePage } from './pages/StagePage';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { FrameworksPage } from './pages/FrameworksPage';
import { FinderPage } from './pages/FinderPage';
import { SimulationPage } from './pages/SimulationPage';
import { ConsultingPage } from './pages/ConsultingPage';
import { ToolsPage } from './pages/ToolsPage';
import { GlossaryPage } from './pages/GlossaryPage';
import { AssessmentsPage } from './pages/AssessmentsPage';
import { DashboardPage } from './pages/DashboardPage';
import { SearchPage } from './pages/SearchPage';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/journey" element={<JourneyPage />} />
        <Route path="/journey/:stageId" element={<StagePage />} />
        <Route path="/architecture" element={<ArchitecturePage />} />
        <Route path="/frameworks" element={<FrameworksPage />} />
        <Route path="/finder" element={<FinderPage />} />
        <Route path="/simulation" element={<SimulationPage />} />
        <Route path="/consulting" element={<ConsultingPage />} />
        <Route path="/tools" element={<ToolsPage />} />
        <Route path="/glossary" element={<GlossaryPage />} />
        <Route path="/assessments" element={<AssessmentsPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
