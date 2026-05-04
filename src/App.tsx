import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import ManualBuilder from './pages/ManualBuilder';
import ModuleLibrary from './pages/ModuleLibrary';
import TransactionDetail from './pages/TransactionDetail';
import UseCaseDetail from './pages/UseCaseDetail';
import ApprovalGateways from './pages/ApprovalGateways';
import RoleSetup from './pages/RoleSetup';
import RoadmapGenerator from './pages/RoadmapGenerator';
import ManualPreview from './pages/ManualPreview';
import SharedManual from './pages/SharedManual';
import ProjectTracker from './pages/ProjectTracker';
import IssuesTracker from './pages/IssuesTracker';
import Settings from './pages/Settings';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/manual-builder" element={<ManualBuilder />} />
          <Route path="/module-library" element={<ModuleLibrary />} />
          <Route path="/transactions/:id" element={<TransactionDetail />} />
          <Route path="/use-cases/:id" element={<UseCaseDetail />} />
          <Route path="/approval-gateways" element={<ApprovalGateways />} />
          <Route path="/role-setup" element={<RoleSetup />} />
          <Route path="/roadmap-generator" element={<RoadmapGenerator />} />
          <Route path="/manual-preview" element={<ManualPreview />} />
          <Route path="/shared/:token" element={<SharedManual />} />
          <Route path="/project-tracker" element={<ProjectTracker />} />
          <Route path="/issues-tracker" element={<IssuesTracker />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
