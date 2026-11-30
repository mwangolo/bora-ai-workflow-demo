import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Lead, Workflow, Task, ExecutionLog, Integration, BusinessSettings, BusinessType } from '../types';
import { INITIAL_USER, SAMPLE_LEADS, INITIAL_WORKFLOWS, INITIAL_TASKS, INITIAL_LOGS, INITIAL_INTEGRATIONS } from '../data/mockData';

interface AppContextType {
  user: User | null;
  leads: Lead[];
  workflows: Workflow[];
  tasks: Task[];
  logs: ExecutionLog[];
  integrations: Integration[];
  settings: BusinessSettings;
  activeTab: string;
  isLoggedIn: boolean;
  onboardingCompleted: boolean;
  setActiveTab: (tab: string) => void;
  login: (email: string, role?: string, businessType?: BusinessType, companyName?: string) => void;
  logout: () => void;
  completeOnboarding: (companyName: string, businessType: BusinessType, currency: string) => void;
  
  // Lead operations
  addLead: (lead: Omit<Lead, 'id' | 'createdAt'>) => void;
  updateLead: (id: string, lead: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  analyzeLeadWithAi: (leadId: string) => Promise<void>;

  // Workflow operations
  toggleWorkflow: (id: string) => void;
  addWorkflow: (workflow: Omit<Workflow, 'id' | 'runCount' | 'successRate'>) => void;
  deleteWorkflow: (id: string) => void;
  runWorkflowTest: (workflowId: string, leadId?: string) => Promise<void>;

  // Task operations
  addTask: (task: Omit<Task, 'id'>) => void;
  toggleTaskStatus: (id: string) => void;
  deleteTask: (id: string) => void;

  // Integration operations
  toggleIntegration: (id: string) => void;
  updateSettings: (newSettings: Partial<BusinessSettings>) => void;

  // Submission portal test trigger
  submitPublicEnquiry: (data: { customerName: string; email: string; phone: string; businessType: BusinessType; serviceRequested: string; budget: number; notes: string }) => Promise<Lead>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('bora_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('bora_logged_in') !== 'false';
  });

  const [onboardingCompleted, setOnboardingCompleted] = useState<boolean>(() => {
    return localStorage.getItem('bora_onboarding_completed') === 'true' || true;
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('bora_leads');
    return saved ? JSON.parse(saved) : SAMPLE_LEADS;
  });

  const [workflows, setWorkflows] = useState<Workflow[]>(() => {
    const saved = localStorage.getItem('bora_workflows');
    return saved ? JSON.parse(saved) : INITIAL_WORKFLOWS;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('bora_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [logs, setLogs] = useState<ExecutionLog[]>(() => {
    const saved = localStorage.getItem('bora_logs');
    return saved ? JSON.parse(saved) : INITIAL_LOGS;
  });

  const [integrations, setIntegrations] = useState<Integration[]>(() => {
    const saved = localStorage.getItem('bora_integrations');
    return saved ? JSON.parse(saved) : INITIAL_INTEGRATIONS;
  });

  const [settings, setSettings] = useState<BusinessSettings>(() => {
    const saved = localStorage.getItem('bora_settings');
    return saved ? JSON.parse(saved) : {
      companyName: 'Bora Grand Hotel & Spa',
      businessType: 'Hotel',
      currency: 'USD ($)',
      autoAiProcessing: true,
      emailNotifications: true,
      whatsappWebhookUrl: 'https://api.whatsapp.com/webhook/bora-flow'
    };
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('bora_user', JSON.stringify(user));
    localStorage.setItem('bora_logged_in', isLoggedIn.toString());
    localStorage.setItem('bora_onboarding_completed', onboardingCompleted.toString());
    localStorage.setItem('bora_leads', JSON.stringify(leads));
    localStorage.setItem('bora_workflows', JSON.stringify(workflows));
    localStorage.setItem('bora_tasks', JSON.stringify(tasks));
    localStorage.setItem('bora_logs', JSON.stringify(logs));
    localStorage.setItem('bora_integrations', JSON.stringify(integrations));
    localStorage.setItem('bora_settings', JSON.stringify(settings));
  }, [user, isLoggedIn, onboardingCompleted, leads, workflows, tasks, logs, integrations, settings]);

  const login = (email: string, role?: string, businessType?: BusinessType, companyName?: string) => {
    const newUser: User = {
      id: 'user_' + Date.now(),
      name: email.split('@')[0].replace('.', ' ').replace(/^./, str => str.toUpperCase()),
      email,
      role: (role as any) || 'Admin',
      companyName: companyName || settings.companyName,
      businessType: businessType || settings.businessType,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256',
      token: 'jwt_mock_token_' + Math.random().toString(36).substring(7)
    };
    setUser(newUser);
    setIsLoggedIn(true);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  const completeOnboarding = (companyName: string, businessType: BusinessType, currency: string) => {
    setSettings(prev => ({ ...prev, companyName, businessType, currency }));
    if (user) {
      setUser({ ...user, companyName, businessType });
    }
    setOnboardingCompleted(true);
  };

  const addLead = (leadData: Omit<Lead, 'id' | 'createdAt'>) => {
    const newLead: Lead = {
      ...leadData,
      id: 'lead_' + Date.now(),
      createdAt: new Date().toISOString()
    };
    setLeads(prev => [newLead, ...prev]);

    // Add execution log for automation trigger
    const newLog: ExecutionLog = {
      id: 'log_' + Date.now(),
      timestamp: 'Just now',
      workflowName: 'Instant VIP Lead Enrichment & Routing',
      triggerEvent: `New lead submitted (${newLead.customerName})`,
      stepsExecuted: ['Webhook Received', 'Lead Added to CRM', 'AI Classification Queued'],
      status: 'Success',
      durationMs: 180
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const updateLead = (id: string, updatedFields: Partial<Lead>) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, ...updatedFields } : l));
  };

  const deleteLead = (id: string) => {
    setLeads(prev => prev.filter(l => l.id !== id));
  };

  const analyzeLeadWithAi = async (leadId: string) => {
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;

    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enquiryText: lead.notes,
          customerName: lead.customerName,
          businessType: lead.businessType,
          serviceRequested: lead.serviceRequested
        })
      });
      const data = await res.json();
      if (data.success) {
        updateLead(leadId, {
          aiClassification: data.classification || 'Hot Lead',
          aiPriority: data.priority || 'High',
          aiRequirements: data.requirements || ['Client consultation required']
        });
      }
    } catch (err) {
      console.error("AI Analysis error:", err);
      // Fallback update
      updateLead(leadId, {
        aiClassification: 'Qualified',
        aiPriority: 'High',
        aiRequirements: [lead.serviceRequested, 'Budget verified']
      });
    }
  };

  const toggleWorkflow = (id: string) => {
    setWorkflows(prev => prev.map(w => w.id === id ? { ...w, isActive: !w.isActive } : w));
  };

  const addWorkflow = (workflowData: Omit<Workflow, 'id' | 'runCount' | 'successRate'>) => {
    const newWf: Workflow = {
      ...workflowData,
      id: 'wf_' + Date.now(),
      runCount: 0,
      successRate: 100,
      steps: [
        { id: 's1', type: 'trigger', label: workflowData.trigger, detail: 'Automated event listener' },
        { id: 's2', type: 'condition', label: workflowData.condition, detail: 'Rule filter check' },
        { id: 's3', type: 'action', label: workflowData.action, detail: 'Execution handler' }
      ]
    };
    setWorkflows(prev => [...prev, newWf]);
  };

  const deleteWorkflow = (id: string) => {
    setWorkflows(prev => prev.filter(w => w.id !== id));
  };

  const runWorkflowTest = async (workflowId: string, leadId?: string) => {
    const workflow = workflows.find(w => w.id === workflowId);
    if (!workflow) return;

    // Simulate run
    await new Promise(r => setTimeout(r, 600));

    setWorkflows(prev => prev.map(w => w.id === workflowId ? {
      ...w,
      runCount: w.runCount + 1,
      lastRun: 'Just now'
    } : w));

    const newLog: ExecutionLog = {
      id: 'log_' + Date.now(),
      timestamp: 'Just now',
      workflowName: workflow.name,
      triggerEvent: leadId ? `Test execution on lead ${leadId}` : 'Manual test run',
      stepsExecuted: workflow.steps?.map(s => s.label) || ['Trigger Event', 'Condition Rule', 'Action Handler'],
      status: 'Success',
      durationMs: Math.floor(Math.random() * 300) + 120
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const addTask = (taskData: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...taskData,
      id: 'tsk_' + Date.now()
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTaskStatus = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const newStatus = t.status === 'Completed' ? 'Pending' : 'Completed';
        return { ...t, status: newStatus, dueDate: newStatus === 'Completed' ? 'Completed' : 'Due Soon' };
      }
      return t;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const toggleIntegration = (id: string) => {
    setIntegrations(prev => prev.map(i => {
      if (i.id === id) {
        const nextStatus = i.status === 'Connected' ? 'Simulated' : 'Connected';
        return { ...i, status: nextStatus, lastSynced: 'Just now' };
      }
      return i;
    }));
  };

  const updateSettings = (newSettings: Partial<BusinessSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const submitPublicEnquiry = async (data: { customerName: string; email: string; phone: string; businessType: BusinessType; serviceRequested: string; budget: number; notes: string }): Promise<Lead> => {
    // Call server AI analyze first
    let aiClass = 'Hot Lead';
    let aiPriority: 'High' | 'Medium' | 'Low' = 'High';
    let aiReqs = [data.serviceRequested, `Budget: $${data.budget}`];

    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enquiryText: data.notes,
          customerName: data.customerName,
          businessType: data.businessType,
          serviceRequested: data.serviceRequested
        })
      });
      const aiData = await res.json();
      if (aiData.success) {
        aiClass = aiData.classification || 'Hot Lead';
        aiPriority = aiData.priority || 'High';
        aiReqs = aiData.requirements || aiReqs;
      }
    } catch (e) {
      console.error("Public enquiry AI error:", e);
    }

    const newLead: Lead = {
      id: 'lead_' + Date.now(),
      ...data,
      status: 'New',
      aiClassification: aiClass,
      aiPriority,
      aiRequirements: aiReqs,
      createdAt: new Date().toISOString()
    };

    setLeads(prev => [newLead, ...prev]);

    // Trigger active workflows
    const activeWfs = workflows.filter(w => w.isActive);
    activeWfs.forEach(wf => {
      setWorkflows(prev => prev.map(w => w.id === wf.id ? { ...w, runCount: w.runCount + 1, lastRun: 'Just now' } : w));
    });

    const newLog: ExecutionLog = {
      id: 'log_' + Date.now(),
      timestamp: 'Just now',
      workflowName: activeWfs[0]?.name || 'Standard Lead Ingestion Workflow',
      triggerEvent: `Public Web Form Received (${newLead.customerName})`,
      stepsExecuted: ['Form Submission Captured', 'Gemini AI Intent Analysis', 'CRM Record Created', 'Automated Notification Sent'],
      status: 'Success',
      durationMs: 245
    };
    setLogs(prev => [newLog, ...prev]);

    // Automatically create a follow-up task
    const newTask: Task = {
      id: 'tsk_' + Date.now(),
      title: `Follow up with ${newLead.customerName} regarding ${newLead.serviceRequested}`,
      assignedTo: user?.name || 'Alexandra Vance',
      dueDate: 'Today',
      priority: aiPriority,
      status: 'Pending',
      relatedLeadId: newLead.id
    };
    setTasks(prev => [newTask, ...prev]);

    return newLead;
  };

  return (
    <AppContext.Provider value={{
      user,
      leads,
      workflows,
      tasks,
      logs,
      integrations,
      settings,
      activeTab,
      isLoggedIn,
      onboardingCompleted,
      setActiveTab,
      login,
      logout,
      completeOnboarding,
      addLead,
      updateLead,
      deleteLead,
      analyzeLeadWithAi,
      toggleWorkflow,
      addWorkflow,
      deleteWorkflow,
      runWorkflowTest,
      addTask,
      toggleTaskStatus,
      deleteTask,
      toggleIntegration,
      updateSettings,
      submitPublicEnquiry
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
