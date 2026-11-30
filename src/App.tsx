/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { LoginScreen } from './components/LoginScreen';
import { DashboardView } from './components/DashboardView';
import { CrmView } from './components/CrmView';
import { WorkflowBuilderView } from './components/WorkflowBuilderView';
import { AiAssistantView } from './components/AiAssistantView';
import { TaskManagementView } from './components/TaskManagementView';
import { LogsView } from './components/LogsView';
import { AnalyticsView } from './components/AnalyticsView';
import { IntegrationsView } from './components/IntegrationsView';
import { SettingsView } from './components/SettingsView';
import { CustomerEnquiryModal } from './components/CustomerEnquiryModal';
import { ReadmeModal } from './components/ReadmeModal';

function MainApp() {
  const { isLoggedIn, activeTab } = useApp();
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [isReadmeOpen, setIsReadmeOpen] = useState(false);

  if (!isLoggedIn) {
    return <LoginScreen />;
  }

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView onOpenEnquiryModal={() => setIsEnquiryModalOpen(true)} />;
      case 'crm': return <CrmView />;
      case 'workflows': return <WorkflowBuilderView />;
      case 'ai-assistant': return <AiAssistantView />;
      case 'tasks': return <TaskManagementView />;
      case 'logs': return <LogsView />;
      case 'analytics': return <AnalyticsView />;
      case 'integrations': return <IntegrationsView />;
      case 'settings': return <SettingsView />;
      default: return <DashboardView onOpenEnquiryModal={() => setIsEnquiryModalOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Sidebar */}
      <Sidebar 
        onOpenEnquiryModal={() => setIsEnquiryModalOpen(true)} 
        onOpenReadme={() => setIsReadmeOpen(true)} 
      />

      {/* Main Content Area */}
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Navbar onOpenEnquiryModal={() => setIsEnquiryModalOpen(true)} />

        <main className="flex-1 p-8 pt-24 bg-slate-950 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {renderActiveTab()}
          </div>
        </main>
      </div>

      {/* Modals */}
      <CustomerEnquiryModal 
        isOpen={isEnquiryModalOpen} 
        onClose={() => setIsEnquiryModalOpen(false)} 
      />

      <ReadmeModal 
        isOpen={isReadmeOpen} 
        onClose={() => setIsReadmeOpen(false)} 
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
