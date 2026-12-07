import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import AppLayout from './layouts/AppLayout';
import PortalHomePage from './pages/PortalHomePage';
import HomePage from './pages/HomePage';
import ModulesPage from './pages/ModulesPage';
import ProjectsPage from './pages/ProjectsPage';
import HackathonPage from './pages/HackathonPage';
import SkillLearnPage from './pages/SkillLearnPage';
import CareerPage from './pages/CareerPage';
import ExperimentDetailsPage from './pages/ExperimentDetailsPage';
import SubExperimentPage from './pages/SubExperimentPage';
import NotFoundPage from './pages/NotFoundPage';
import StudentProfileModal from './components/StudentProfileModal';
import StudentIDCardModal from './components/StudentIDCardModal';
import ToastContainer from './components/Toast';
import { useExperiments } from './hooks/useExperiments';
import { useStudentProfile } from './hooks/useStudentProfile';
import { useToast } from './hooks/useToast';
import { modulesData } from './data/modulesData';
import { cloudModulesData } from './data/cloudComputingData';

export default function App() {
  const dsLab = useExperiments('data-science');
  const ccLab = useExperiments('cloud-computing');
  const { profile, updateProfile } = useStudentProfile();
  const { toasts, addToast, removeToast } = useToast();

  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [idCardModalOpen, setIdCardModalOpen] = useState(false);

  const handleSaveProfile = (data: typeof profile) => {
    updateProfile(data);
    setProfileModalOpen(false);
    addToast('Profile updated successfully.');
  };

  const dsProps = {
    experiments: dsLab.experiments,
    profile,
    stats: dsLab.stats,
    onAdd: dsLab.addExperiment,
    onEdit: dsLab.updateExperiment,
    onDelete: dsLab.deleteExperiment,
    onEditProfile: () => setProfileModalOpen(true),
    onViewIdCard: () => setIdCardModalOpen(true),
    searchExperiments: dsLab.searchExperiments,
    addToast,
    subject: 'data-science' as const,
    modulesCount: modulesData.length,
  };

  const ccProps = {
    experiments: ccLab.experiments,
    profile,
    stats: ccLab.stats,
    onAdd: ccLab.addExperiment,
    onEdit: ccLab.updateExperiment,
    onDelete: ccLab.deleteExperiment,
    onEditProfile: () => setProfileModalOpen(true),
    onViewIdCard: () => setIdCardModalOpen(true),
    searchExperiments: ccLab.searchExperiments,
    addToast,
    subject: 'cloud-computing' as const,
    modulesCount: cloudModulesData.length,
  };

  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppLayout profile={profile} onEditProfile={() => setProfileModalOpen(true)}>
          <Routes>
            {/* Main Home Portal */}
            <Route
              path="/"
              element={
                <PortalHomePage
                  profile={profile}
                  dsStats={dsLab.stats}
                  ccStats={ccLab.stats}
                  dsModulesCount={modulesData.length}
                  ccModulesCount={cloudModulesData.length}
                  onEditProfile={() => setProfileModalOpen(true)}
                  onViewIdCard={() => setIdCardModalOpen(true)}
                />
              }
            />

            {/* Subject: DataScience (Experiments & Modules) */}
            <Route path="/data-science" element={<HomePage {...dsProps} />} />
            <Route path="/data-science/experiments" element={<HomePage {...dsProps} />} />
            <Route path="/data-science/modules" element={<ModulesPage subject="data-science" />} />
            <Route
              path="/data-science/experiment/:id"
              element={
                <ExperimentDetailsPage
                  experiments={dsLab.experiments}
                  subject="data-science"
                  basePath="/data-science"
                />
              }
            />
            <Route
              path="/data-science/experiment/:id/:sub"
              element={
                <SubExperimentPage
                  experiments={dsLab.experiments}
                  subject="data-science"
                  basePath="/data-science"
                />
              }
            />

            {/* Direct DataScience compatibility routes */}
            <Route path="/experiments" element={<HomePage {...dsProps} />} />
            <Route path="/modules" element={<ModulesPage subject="data-science" />} />
            <Route
              path="/experiment/:id"
              element={
                <ExperimentDetailsPage
                  experiments={dsLab.experiments}
                  subject="data-science"
                  basePath="/data-science"
                />
              }
            />
            <Route
              path="/experiment/:id/:sub"
              element={
                <SubExperimentPage
                  experiments={dsLab.experiments}
                  subject="data-science"
                  basePath="/data-science"
                />
              }
            />

            {/* Subject: CloudComputing (Experiments & Modules) */}
            <Route path="/cloud-computing" element={<HomePage {...ccProps} />} />
            <Route path="/cloud-computing/experiments" element={<HomePage {...ccProps} />} />
            <Route path="/cloud-computing/modules" element={<ModulesPage subject="cloud-computing" />} />
            <Route
              path="/cloud-computing/experiment/:id"
              element={
                <ExperimentDetailsPage
                  experiments={ccLab.experiments}
                  subject="cloud-computing"
                  basePath="/cloud-computing"
                />
              }
            />
            <Route
              path="/cloud-computing/experiment/:id/:sub"
              element={
                <SubExperimentPage
                  experiments={ccLab.experiments}
                  subject="cloud-computing"
                  basePath="/cloud-computing"
                />
              }
            />

            {/* Top-level Header Pages */}
            <Route path="/hackathon" element={<HackathonPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/skill-learn" element={<SkillLearnPage />} />
            <Route path="/career" element={<CareerPage />} />

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AppLayout>

        {/* Profile modal */}
        <StudentProfileModal
          isOpen={profileModalOpen}
          profile={profile}
          onSave={handleSaveProfile}
          onClose={() => setProfileModalOpen(false)}
          onError={msg => addToast(msg, 'error')}
        />

        {/* ID Card modal */}
        <StudentIDCardModal
          isOpen={idCardModalOpen}
          profile={profile}
          onClose={() => setIdCardModalOpen(false)}
          onEdit={() => {
            setIdCardModalOpen(false);
            setProfileModalOpen(true);
          }}
        />

        {/* Toast notifications */}
        <ToastContainer toasts={toasts} onRemove={removeToast} />
      </BrowserRouter>
    </ThemeProvider>
  );
}
