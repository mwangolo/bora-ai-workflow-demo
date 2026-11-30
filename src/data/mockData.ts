import { Lead, Workflow, Task, ExecutionLog, Integration, User } from '../types';

export const INITIAL_USER: User = {
  id: 'user_1',
  name: 'Alexandra Vance',
  email: 'alexandra@borasystems.ai',
  role: 'Admin',
  companyName: 'Bora Grand Hotel & Spa',
  businessType: 'Hotel',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256',
  token: 'jwt_mock_token_9841289471'
};

export const SAMPLE_LEADS: Lead[] = [
  {
    id: 'lead_1',
    customerName: 'Marcus Sterling',
    email: 'marcus.sterling@globalholdings.com',
    phone: '+1 (555) 382-9102',
    businessType: 'Real Estate',
    serviceRequested: 'Penthouse Suite Reservation & Private Viewing',
    budget: 15000,
    notes: 'Interested in booking the presidential penthouse for corporate executive retreat during Q3.',
    status: 'Qualified',
    aiClassification: 'Hot Lead',
    aiPriority: 'High',
    aiRequirements: ['Penthouse suite 5 nights', 'Catering service included', 'VIP airport pickup'],
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
  },
  {
    id: 'lead_2',
    customerName: 'Dr. Helena Rostova',
    email: 'helena.rostova@biohealth.org',
    phone: '+1 (555) 492-1188',
    businessType: 'Consulting',
    serviceRequested: 'AI Automation Strategy Workshop',
    budget: 8500,
    notes: 'Wants to automate patient triage and booking workflows for 12 medical clinics.',
    status: 'Proposal',
    aiClassification: 'High Intent',
    aiPriority: 'High',
    aiRequirements: ['Multi-location HIPAA compliant workflow', 'WhatsApp bot integration', 'Staff training session'],
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString()
  },
  {
    id: 'lead_3',
    customerName: 'Chef Julian Dupont',
    email: 'julian@lepetitbistro.fr',
    phone: '+1 (555) 902-3341',
    businessType: 'Restaurant',
    serviceRequested: 'Private Dining Room & Wine Pairing Event',
    budget: 4500,
    notes: 'Looking to host 35 VIP guests with 7-course chef tasting menu next Friday.',
    status: 'New',
    aiClassification: 'Warm Lead',
    aiPriority: 'Medium',
    aiRequirements: ['Private dining room', 'Vegetarian menu options for 5 guests', 'Sommelier wine pairing'],
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: 'lead_4',
    customerName: 'Sophia Chen',
    email: 'sophia.chen@retailnova.com',
    phone: '+1 (555) 771-9920',
    businessType: 'Retail',
    serviceRequested: 'Omnichannel Inventory & Order Routing Sync',
    budget: 12000,
    notes: 'Needs automated webhook sync between Shopify store and warehouse management system.',
    status: 'Contacted',
    aiClassification: 'Qualified',
    aiPriority: 'High',
    aiRequirements: ['Shopify API integration', 'Real-time stock alerts', 'Automated customer shipping updates'],
    createdAt: new Date(Date.now() - 3600000 * 36).toISOString()
  },
  {
    id: 'lead_5',
    customerName: 'David Kincaid',
    email: 'david@kincaidlaw.com',
    phone: '+1 (555) 233-8819',
    businessType: 'Services',
    serviceRequested: 'Automated Client Intake & Document Verification',
    budget: 6000,
    notes: 'Wants zero-touch intake form that classifies incoming legal cases and drafts retainer agreement.',
    status: 'Won',
    aiClassification: 'Hot Lead',
    aiPriority: 'High',
    aiRequirements: ['Secure document upload', 'PDF auto-generation', 'Calendar scheduling link'],
    createdAt: new Date(Date.now() - 3600000 * 72).toISOString()
  }
];

export const INITIAL_WORKFLOWS: Workflow[] = [
  {
    id: 'wf_1',
    name: 'Instant VIP Lead Enrichment & Routing',
    description: 'Automatically analyzes incoming customer inquiries with Gemini AI, classifies intent, calculates budget score, and routes to senior managers.',
    trigger: 'New lead submitted',
    condition: 'Budget > $5,000 OR Priority = High',
    action: 'Classify lead via AI & Create urgent task',
    isActive: true,
    runCount: 142,
    successRate: 98.6,
    lastRun: '12 mins ago',
    steps: [
      { id: 's1', type: 'trigger', label: 'New Lead Submitted', detail: 'Webhook triggered from enquiry form' },
      { id: 's2', type: 'condition', label: 'Intent & Budget Check', detail: 'Evaluates service category and budget threshold' },
      { id: 's3', type: 'action', label: 'Gemini AI Analysis', detail: 'Extracts requirements and drafts personalized follow-up' },
      { id: 's4', type: 'action', label: 'Assign & Notify', detail: 'Creates CRM task and sends notification via WhatsApp' }
    ]
  },
  {
    id: 'wf_2',
    name: 'Smart Hotel Booking & Concierge Follow-up',
    description: 'Triggers personalized welcome package and reservation confirmation email within 5 minutes of booking request.',
    trigger: 'Form received',
    condition: 'Business Type = Hotel OR Restaurant',
    action: 'Prepare email & Update status to Contacted',
    isActive: true,
    runCount: 89,
    successRate: 100,
    lastRun: '45 mins ago',
    steps: [
      { id: 's1', type: 'trigger', label: 'Booking Inquiry Received', detail: 'Customer submits reservation form' },
      { id: 's2', type: 'condition', label: 'Availability Verification', detail: 'Check requested dates and party size' },
      { id: 's3', type: 'action', label: 'Draft AI Follow-up', detail: 'Generate bespoke concierge welcome message' }
    ]
  },
  {
    id: 'wf_3',
    name: 'Consulting Proposal Generator & Calendar Sync',
    description: 'Generates customized scope of work and books discovery call when prospect completes intake questionnaire.',
    trigger: 'Status changed to Qualified',
    condition: 'Service Requested contains Strategy OR Consulting',
    action: 'Generate AI summary & Create calendar task',
    isActive: false,
    runCount: 34,
    successRate: 94.1,
    lastRun: '2 days ago',
    steps: [
      { id: 's1', type: 'trigger', label: 'Status Updated to Qualified', detail: 'Lead qualification confirmed' },
      { id: 's2', type: 'action', label: 'Generate AI Scope', detail: 'Synthesize requirements into executive proposal outline' }
    ]
  }
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 'tsk_1',
    title: 'Send Penthouse Suite proposal to Marcus Sterling',
    assignedTo: 'Alexandra Vance',
    dueDate: 'Today, 4:00 PM',
    priority: 'High',
    status: 'In Progress',
    relatedLeadId: 'lead_1'
  },
  {
    id: 'tsk_2',
    title: 'Schedule AI Strategy demo with Dr. Helena Rostova',
    assignedTo: 'Devon Miller',
    dueDate: 'Tomorrow, 10:00 AM',
    priority: 'High',
    status: 'Pending',
    relatedLeadId: 'lead_2'
  },
  {
    id: 'tsk_3',
    title: 'Confirm wine pairing menu with Chef Julian',
    assignedTo: 'Sarah Jenkins',
    dueDate: 'Dec 2, 2026',
    priority: 'Medium',
    status: 'Pending',
    relatedLeadId: 'lead_3'
  },
  {
    id: 'tsk_4',
    title: 'Review Shopify webhook integration logs for Sophia Chen',
    assignedTo: 'Alexei V.',
    dueDate: 'Completed',
    priority: 'Low',
    status: 'Completed',
    relatedLeadId: 'lead_4'
  }
];

export const INITIAL_LOGS: ExecutionLog[] = [
  {
    id: 'log_1',
    timestamp: 'Today at 01:14 AM',
    workflowName: 'Instant VIP Lead Enrichment & Routing',
    triggerEvent: 'New lead submitted (Marcus Sterling)',
    stepsExecuted: ['Webhook Received', 'AI Intent Classification (Hot Lead)', 'Budget Threshold Passed ($15k)', 'CRM Record Saved', 'WhatsApp Alert Dispatched'],
    status: 'Success',
    durationMs: 342
  },
  {
    id: 'log_2',
    timestamp: 'Yesterday at 04:30 PM',
    workflowName: 'Smart Hotel Booking & Concierge Follow-up',
    triggerEvent: 'Form received (Dr. Helena Rostova)',
    stepsExecuted: ['Form Parsed', 'Gemini AI Summary Generated', 'Email Draft Prepared', 'Status Updated to Contacted'],
    status: 'Success',
    durationMs: 418
  },
  {
    id: 'log_3',
    timestamp: 'Nov 28, 2026 at 11:20 AM',
    workflowName: 'Consulting Proposal Generator',
    triggerEvent: 'Status changed to Qualified',
    stepsExecuted: ['Trigger Evaluated', 'Scope Synthesized', 'Calendar Link Dispatched'],
    status: 'Success',
    durationMs: 512
  }
];

export const INITIAL_INTEGRATIONS: Integration[] = [
  {
    id: 'int_1',
    name: 'Gemini AI Engine (v4 Hydrogen)',
    category: 'AI Model',
    status: 'Connected',
    description: 'Powers real-time lead classification, sentiment analysis, requirements extraction, and automated proposal drafting.',
    lastSynced: 'Active (Server-side proxy)',
    iconName: 'Sparkles'
  },
  {
    id: 'int_2',
    name: 'Firebase Firestore & Auth',
    category: 'Database',
    status: 'Simulated',
    description: 'Secure multi-tenant data storage and authentication-ready session management.',
    lastSynced: 'Browser Local Storage + Cloud Ready',
    iconName: 'Database'
  },
  {
    id: 'int_3',
    name: 'WhatsApp Business API',
    category: 'Messaging',
    status: 'Connected',
    description: 'Instant automated WhatsApp notifications and customer follow-up messaging.',
    lastSynced: 'Webhook Ready',
    iconName: 'MessageSquare'
  },
  {
    id: 'int_4',
    name: 'SMTP Email Gateway',
    category: 'Communication',
    status: 'Connected',
    description: 'Automated transactional emails and custom HTML proposal dispatches.',
    lastSynced: 'Configured (TLS Secure)',
    iconName: 'Mail'
  }
];
