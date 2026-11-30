export type BusinessType = 'Restaurant' | 'Hotel' | 'Retail' | 'Real Estate' | 'Consulting' | 'Services' | 'Other';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Agent';
  companyName: string;
  businessType: BusinessType;
  avatar: string;
  token?: string;
}

export interface Lead {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  businessType: BusinessType;
  serviceRequested: string;
  budget: number;
  notes: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Won' | 'Lost';
  aiClassification?: string;
  aiPriority?: 'High' | 'Medium' | 'Low';
  aiRequirements?: string[];
  createdAt: string;
}

export interface WorkflowStep {
  id: string;
  type: 'trigger' | 'condition' | 'action';
  label: string;
  detail: string;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  trigger: string;
  condition: string;
  action: string;
  isActive: boolean;
  runCount: number;
  successRate: number;
  lastRun?: string;
  steps?: WorkflowStep[];
}

export interface Task {
  id: string;
  title: string;
  assignedTo: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'In Progress' | 'Completed';
  relatedLeadId?: string;
}

export interface ExecutionLog {
  id: string;
  timestamp: string;
  workflowName: string;
  triggerEvent: string;
  stepsExecuted: string[];
  status: 'Success' | 'Pending' | 'Error';
  durationMs: number;
}

export interface Integration {
  id: string;
  name: string;
  category: 'Database' | 'AI Model' | 'Messaging' | 'Communication';
  status: 'Connected' | 'Simulated' | 'Not Configured';
  description: string;
  lastSynced?: string;
  iconName: string;
}

export interface BusinessSettings {
  companyName: string;
  businessType: BusinessType;
  currency: string;
  autoAiProcessing: boolean;
  emailNotifications: boolean;
  whatsappWebhookUrl: string;
}
