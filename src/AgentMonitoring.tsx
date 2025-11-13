import React, { useState, useEffect } from 'react';
import {
  Radio,
  Bot,
  Activity,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Cpu,
  Zap,
  TrendingUp,
  Eye,
  Shield,
  Pill,
  Heart,
  User,
  FileCheck,
  Syringe,
  Package,
  ClipboardCheck,
  Hash,
  Search,
  RefreshCw,
  BarChart3,
  Settings,
  PlayCircle,
  PauseCircle,
  AlertCircle,
} from 'lucide-react';

type AgentStatus = 'active' | 'idle' | 'warning' | 'error' | 'offline';
type AgentModule = 'IP' | 'OP' | 'OR' | 'ED';

interface AgentMetrics {
  uptime: string;
  tasksProcessed: number;
  avgResponseTime: string;
  accuracy: number;
  activeAlerts: number;
  lastActivity: string;
}

interface Agent {
  id: string;
  name: string;
  module: AgentModule;
  type: string;
  status: AgentStatus;
  description: string;
  metrics: AgentMetrics;
  capabilities: string[];
  icon: any;
}

const agents: Agent[] = [
  {
    id: 'ip-001',
    name: 'WardFlow',
    module: 'IP',
    type: 'Workflow Orchestration',
    status: 'active',
    description: 'Admission checklist orchestration and immutable evidence logging',
    metrics: {
      uptime: '99.8%',
      tasksProcessed: 1247,
      avgResponseTime: '0.8s',
      accuracy: 98.5,
      activeAlerts: 0,
      lastActivity: '2 min ago',
    },
    capabilities: ['Task Orchestration', 'Evidence Logging', 'Checklist Management'],
    icon: Activity,
  },
  {
    id: 'ip-002',
    name: 'VitalGuard',
    module: 'IP',
    type: 'Vitals Monitoring',
    status: 'active',
    description: 'Auto-ingest vitals with EWS and risk flagging',
    metrics: {
      uptime: '99.9%',
      tasksProcessed: 3456,
      avgResponseTime: '0.3s',
      accuracy: 99.2,
      activeAlerts: 2,
      lastActivity: '30 sec ago',
    },
    capabilities: ['Vital Signs Monitoring', 'EWS Calculation', 'Risk Assessment'],
    icon: Heart,
  },
  {
    id: 'ip-003',
    name: 'DocuNurse',
    module: 'IP',
    type: 'Documentation Assistant',
    status: 'active',
    description: 'Draft admission notes and medication reconciliation',
    metrics: {
      uptime: '98.7%',
      tasksProcessed: 892,
      avgResponseTime: '1.2s',
      accuracy: 97.8,
      activeAlerts: 0,
      lastActivity: '5 min ago',
    },
    capabilities: ['Note Generation', 'Med Reconciliation', 'Documentation Templates'],
    icon: FileCheck,
  },
  {
    id: 'ip-004',
    name: 'MediCheck',
    module: 'IP',
    type: 'Medication Safety',
    status: 'active',
    description: 'BCMA enforcement and dual-RN verification for high-alert meds',
    metrics: {
      uptime: '99.9%',
      tasksProcessed: 2134,
      avgResponseTime: '0.5s',
      accuracy: 99.8,
      activeAlerts: 1,
      lastActivity: '1 min ago',
    },
    capabilities: ['BCMA Verification', 'Drug Interaction Check', 'Allergy Screening'],
    icon: Pill,
  },
  {
    id: 'ip-005',
    name: 'AuditTrailX',
    module: 'IP',
    type: 'Audit & Compliance',
    status: 'active',
    description: 'Immutable evidence logging and blockchain trace',
    metrics: {
      uptime: '100%',
      tasksProcessed: 8932,
      avgResponseTime: '0.2s',
      accuracy: 100,
      activeAlerts: 0,
      lastActivity: '10 sec ago',
    },
    capabilities: ['Evidence Capture', 'Chain of Custody', 'Compliance Tracking'],
    icon: Shield,
  },
  {
    id: 'op-001',
    name: 'RegistryGuard',
    module: 'OP',
    type: 'Patient Verification',
    status: 'active',
    description: 'Patient verification and EMR history fetch',
    metrics: {
      uptime: '99.5%',
      tasksProcessed: 567,
      avgResponseTime: '0.6s',
      accuracy: 98.9,
      activeAlerts: 0,
      lastActivity: '3 min ago',
    },
    capabilities: ['Identity Verification', 'EMR Integration', 'Eligibility Check'],
    icon: User,
  },
  {
    id: 'op-002',
    name: 'EligibilityCheck',
    module: 'OP',
    type: 'Insurance Verification',
    status: 'active',
    description: 'Real-time insurance eligibility validation',
    metrics: {
      uptime: '97.8%',
      tasksProcessed: 445,
      avgResponseTime: '1.5s',
      accuracy: 96.4,
      activeAlerts: 1,
      lastActivity: '7 min ago',
    },
    capabilities: ['Insurance Verification', 'Coverage Check', 'Pre-Authorization'],
    icon: Shield,
  },
  {
    id: 'op-003',
    name: 'ClinicFlow',
    module: 'OP',
    type: 'Workflow Management',
    status: 'active',
    description: 'Procedure prep checklists and workflow orchestration',
    metrics: {
      uptime: '98.9%',
      tasksProcessed: 678,
      avgResponseTime: '0.9s',
      accuracy: 97.5,
      activeAlerts: 0,
      lastActivity: '4 min ago',
    },
    capabilities: ['Procedure Checklists', 'Room Readiness', 'Equipment Tracking'],
    icon: ClipboardCheck,
  },
  {
    id: 'op-004',
    name: 'SafetyNet',
    module: 'OP',
    type: 'Medication Safety',
    status: 'warning',
    description: 'Medication safety checks and BCMA for outpatient procedures',
    metrics: {
      uptime: '95.2%',
      tasksProcessed: 334,
      avgResponseTime: '1.1s',
      accuracy: 98.1,
      activeAlerts: 3,
      lastActivity: '15 min ago',
    },
    capabilities: ['Med Safety', 'BCMA', 'Allergy Alerts'],
    icon: Pill,
  },
  {
    id: 'or-001',
    name: 'TimeoutGuard',
    module: 'OR',
    type: 'Surgical Safety',
    status: 'active',
    description: 'Surgical timeout verification and WHO checklist enforcement',
    metrics: {
      uptime: '99.9%',
      tasksProcessed: 234,
      avgResponseTime: '0.4s',
      accuracy: 99.6,
      activeAlerts: 0,
      lastActivity: '8 min ago',
    },
    capabilities: ['Timeout Verification', 'WHO Checklist', 'Team Attestation'],
    icon: ClipboardCheck,
  },
  {
    id: 'or-002',
    name: 'CountMaster',
    module: 'OR',
    type: 'Surgical Count',
    status: 'active',
    description: 'Real-time surgical count tracking and verification',
    metrics: {
      uptime: '100%',
      tasksProcessed: 189,
      avgResponseTime: '0.3s',
      accuracy: 100,
      activeAlerts: 0,
      lastActivity: '12 min ago',
    },
    capabilities: ['Instrument Count', 'Sponge Tracking', 'Discrepancy Alert'],
    icon: Hash,
  },
  {
    id: 'or-003',
    name: 'AnesthesiaAI',
    module: 'OR',
    type: 'Anesthesia Monitoring',
    status: 'active',
    description: 'Anesthesia documentation and medication tracking',
    metrics: {
      uptime: '99.7%',
      tasksProcessed: 198,
      avgResponseTime: '0.6s',
      accuracy: 98.9,
      activeAlerts: 1,
      lastActivity: '5 min ago',
    },
    capabilities: ['Med Dosing', 'Vital Monitoring', 'Anesthesia Records'],
    icon: Syringe,
  },
  {
    id: 'or-004',
    name: 'SpecimenTracker',
    module: 'OR',
    type: 'Specimen Management',
    status: 'active',
    description: 'Surgical specimen labeling and chain of custody',
    metrics: {
      uptime: '99.8%',
      tasksProcessed: 145,
      avgResponseTime: '0.5s',
      accuracy: 99.4,
      activeAlerts: 0,
      lastActivity: '18 min ago',
    },
    capabilities: ['Specimen Labeling', 'Chain of Custody', 'Pathology Integration'],
    icon: Package,
  },
  {
    id: 'or-005',
    name: 'ImplantRegistry',
    module: 'OR',
    type: 'Implant Tracking',
    status: 'active',
    description: 'Medical device implant tracking and documentation',
    metrics: {
      uptime: '99.6%',
      tasksProcessed: 87,
      avgResponseTime: '0.7s',
      accuracy: 99.1,
      activeAlerts: 0,
      lastActivity: '22 min ago',
    },
    capabilities: ['Device Tracking', 'UDI Scanning', 'Registry Submission'],
    icon: Package,
  },
  {
    id: 'or-006',
    name: 'AuditChain',
    module: 'OR',
    type: 'Audit & Evidence',
    status: 'active',
    description: 'Blockchain-based audit trail and evidence capture',
    metrics: {
      uptime: '100%',
      tasksProcessed: 467,
      avgResponseTime: '0.2s',
      accuracy: 100,
      activeAlerts: 0,
      lastActivity: '2 min ago',
    },
    capabilities: ['Blockchain Trace', 'Evidence Capture', 'Compliance Reports'],
    icon: Shield,
  },
  {
    id: 'ed-001',
    name: 'TriageBot',
    module: 'ED',
    type: 'Triage Assistant',
    status: 'active',
    description: 'AI-powered ESI calculation and early warning score monitoring',
    metrics: {
      uptime: '99.8%',
      tasksProcessed: 789,
      avgResponseTime: '0.4s',
      accuracy: 97.5,
      activeAlerts: 2,
      lastActivity: '1 min ago',
    },
    capabilities: ['ESI Calculation', 'Early Warning Scores', 'Triage Prioritization'],
    icon: Activity,
  },
  {
    id: 'ed-002',
    name: 'MedSafe-DH',
    module: 'ED',
    type: 'Medication Safety',
    status: 'active',
    description: 'Real-time medication verification, allergy checking, and interaction detection',
    metrics: {
      uptime: '99.9%',
      tasksProcessed: 1234,
      avgResponseTime: '0.3s',
      accuracy: 99.2,
      activeAlerts: 0,
      lastActivity: '45 sec ago',
    },
    capabilities: ['Drug Interaction', 'Allergy Check', 'Dose Calculation'],
    icon: Pill,
  },
  {
    id: 'ed-003',
    name: 'SepsisGuard',
    module: 'ED',
    type: 'Sepsis Detection',
    status: 'warning',
    description: 'Continuous sepsis screening using SIRS criteria and lactate monitoring',
    metrics: {
      uptime: '98.4%',
      tasksProcessed: 456,
      avgResponseTime: '0.8s',
      accuracy: 94.8,
      activeAlerts: 3,
      lastActivity: 'Just now',
    },
    capabilities: ['SIRS Monitoring', 'Lactate Tracking', 'Sepsis Alerts'],
    icon: AlertTriangle,
  },
  {
    id: 'ed-004',
    name: 'FlowOptimizer',
    module: 'ED',
    type: 'Patient Flow',
    status: 'active',
    description: 'ED patient flow optimization and bed management',
    metrics: {
      uptime: '97.9%',
      tasksProcessed: 567,
      avgResponseTime: '1.0s',
      accuracy: 96.7,
      activeAlerts: 1,
      lastActivity: '3 min ago',
    },
    capabilities: ['Flow Management', 'Bed Allocation', 'Wait Time Prediction'],
    icon: TrendingUp,
  },
];

export default function AgentMonitoring() {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(agents[0]);
  const [filterModule, setFilterModule] = useState<AgentModule | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<AgentStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [autoRefresh, setAutoRefresh] = useState(true);

  const filteredAgents = agents.filter((agent) => {
    if (filterModule !== 'all' && agent.module !== filterModule) return false;
    if (filterStatus !== 'all' && agent.status !== filterStatus) return false;
    if (searchQuery && !agent.name.toLowerCase().includes(searchQuery.toLowerCase()) && !agent.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const getStatusColor = (status: AgentStatus) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'idle': return 'bg-blue-100 text-blue-700';
      case 'warning': return 'bg-amber-100 text-amber-700';
      case 'error': return 'bg-red-100 text-red-700';
      case 'offline': return 'bg-slate-100 text-slate-700';
    }
  };

  const getStatusIcon = (status: AgentStatus) => {
    switch (status) {
      case 'active': return CheckCircle2;
      case 'idle': return Clock;
      case 'warning': return AlertTriangle;
      case 'error': return XCircle;
      case 'offline': return AlertCircle;
    }
  };

  const getModuleColor = (module: AgentModule) => {
    switch (module) {
      case 'IP': return 'bg-blue-100 text-blue-700';
      case 'OP': return 'bg-emerald-100 text-emerald-700';
      case 'OR': return 'bg-purple-100 text-purple-700';
      case 'ED': return 'bg-rose-100 text-rose-700';
    }
  };

  const stats = {
    total: agents.length,
    active: agents.filter(a => a.status === 'active').length,
    warning: agents.filter(a => a.status === 'warning').length,
    error: agents.filter(a => a.status === 'error').length,
    offline: agents.filter(a => a.status === 'offline').length,
  };

  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(() => {
    }, 5000);
    return () => clearInterval(interval);
  }, [autoRefresh]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-500 rounded-lg">
                <Radio className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Agent Monitoring Dashboard</h1>
                <p className="text-sm text-slate-600">Real-time status and performance tracking for all DH agents</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  autoRefresh
                    ? 'bg-green-100 hover:bg-green-200 text-green-700'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {autoRefresh ? (
                  <>
                    <PlayCircle className="w-4 h-4" />
                    Auto-Refresh
                  </>
                ) : (
                  <>
                    <PauseCircle className="w-4 h-4" />
                    Paused
                  </>
                )}
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors text-sm font-medium">
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-4 mt-4">
            <div className="p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Total Agents</span>
                <Bot className="w-5 h-5 text-indigo-600" />
              </div>
              <div className="text-3xl font-bold text-slate-900">{stats.total}</div>
            </div>
            <div className="p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Active</span>
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-slate-900">{stats.active}</div>
            </div>
            <div className="p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Warning</span>
                <AlertTriangle className="w-5 h-5 text-amber-500" />
              </div>
              <div className="text-3xl font-bold text-slate-900">{stats.warning}</div>
            </div>
            <div className="p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Error</span>
                <XCircle className="w-5 h-5 text-red-600" />
              </div>
              <div className="text-3xl font-bold text-slate-900">{stats.error}</div>
            </div>
            <div className="p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Offline</span>
                <AlertCircle className="w-5 h-5 text-slate-400" />
              </div>
              <div className="text-3xl font-bold text-slate-900">{stats.offline}</div>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search agents by name or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <select
              value={filterModule}
              onChange={(e) => setFilterModule(e.target.value as AgentModule | 'all')}
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Modules</option>
              <option value="IP">In-Patient</option>
              <option value="OP">Out-Patient</option>
              <option value="OR">Operating Room</option>
              <option value="ED">Emergency</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as AgentStatus | 'all')}
              className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="idle">Idle</option>
              <option value="warning">Warning</option>
              <option value="error">Error</option>
              <option value="offline">Offline</option>
            </select>
          </div>
        </div>
      </header>

      <div className="max-w-[1800px] mx-auto px-6 py-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-5 bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-slate-900">Agents</h2>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-md">
                  {filteredAgents.length} of {agents.length}
                </span>
              </div>
            </div>

            <div className="overflow-y-auto" style={{ maxHeight: 'calc(100vh - 400px)' }}>
              <div className="p-4 space-y-2">
                {filteredAgents.map((agent) => {
                  const AgentIcon = agent.icon;
                  const StatusIcon = getStatusIcon(agent.status);
                  const isSelected = selectedAgent?.id === agent.id;

                  return (
                    <button
                      key={agent.id}
                      onClick={() => setSelectedAgent(agent)}
                      className={`w-full text-left transition-all rounded-lg ${
                        isSelected
                          ? 'ring-2 ring-blue-500 bg-blue-50'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="p-3 border border-slate-200 rounded-lg bg-white">
                      <div className="flex items-start gap-3">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${getModuleColor(agent.module)}`}>
                          <AgentIcon className="w-5 h-5" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <div>
                              <span className="text-sm font-semibold text-slate-900">{agent.name}</span>
                              <div className="flex items-center gap-2 mt-1">
                                <span className={`px-2 py-0.5 text-xs font-semibold rounded ${getModuleColor(agent.module)}`}>
                                  {agent.module}
                                </span>
                                <span className={`px-2 py-0.5 text-xs font-semibold rounded flex items-center gap-1 ${getStatusColor(agent.status)}`}>
                                  <StatusIcon className="w-3 h-3" />
                                  {agent.status.toUpperCase()}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="text-xs text-slate-600 mb-2">
                            {agent.type}
                          </div>

                          <div className="flex items-center gap-3 text-xs text-slate-500">
                            <div className="flex items-center gap-1">
                              <Cpu className="w-3 h-3" />
                              <span>{agent.metrics.tasksProcessed} tasks</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{agent.metrics.lastActivity}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

          <div className="col-span-7 space-y-4">
            {selectedAgent ? (
              <>
                <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {React.createElement(selectedAgent.icon, {
                        className: 'w-8 h-8 text-blue-600',
                      })}
                      <div>
                        <h2 className="text-xl font-bold text-slate-900">{selectedAgent.name}</h2>
                        <p className="text-sm text-slate-600">{selectedAgent.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1.5 text-xs font-semibold rounded-md ${getModuleColor(selectedAgent.module)}`}>
                        {selectedAgent.module}
                      </span>
                      <span className={`px-3 py-1.5 text-xs font-semibold rounded-md flex items-center gap-2 ${getStatusColor(selectedAgent.status)}`}>
                        {React.createElement(getStatusIcon(selectedAgent.status), {
                          className: 'w-4 h-4',
                        })}
                        {selectedAgent.status.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700">{selectedAgent.description}</p>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                    Performance Metrics
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 bg-white border border-slate-200 rounded-lg">
                      <div className="text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">Uptime</div>
                      <div className="text-2xl font-bold text-slate-900">{selectedAgent.metrics.uptime}</div>
                    </div>
                    <div className="p-3 bg-white border border-slate-200 rounded-lg">
                      <div className="text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">Tasks Processed</div>
                      <div className="text-2xl font-bold text-slate-900">{selectedAgent.metrics.tasksProcessed.toLocaleString()}</div>
                    </div>
                    <div className="p-3 bg-white border border-slate-200 rounded-lg">
                      <div className="text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">Avg Response</div>
                      <div className="text-2xl font-bold text-slate-900">{selectedAgent.metrics.avgResponseTime}</div>
                    </div>
                    <div className="p-3 bg-white border border-slate-200 rounded-lg">
                      <div className="text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">Accuracy</div>
                      <div className="text-2xl font-bold text-slate-900">{selectedAgent.metrics.accuracy}%</div>
                    </div>
                    <div className="p-3 bg-white border border-slate-200 rounded-lg">
                      <div className="text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">Active Alerts</div>
                      <div className="text-2xl font-bold text-slate-900">{selectedAgent.metrics.activeAlerts}</div>
                    </div>
                    <div className="p-3 bg-white border border-slate-200 rounded-lg">
                      <div className="text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">Last Activity</div>
                      <div className="text-lg font-bold text-slate-900">{selectedAgent.metrics.lastActivity}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-blue-600" />
                    Capabilities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedAgent.capabilities.map((capability, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm font-medium rounded-md"
                      >
                        {capability}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-blue-600" />
                    Actions
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-4 py-2 bg-green-100 text-green-700 text-sm font-medium rounded-lg hover:bg-green-200 transition-colors flex items-center gap-2">
                      <PlayCircle className="w-4 h-4" />
                      Start Agent
                    </button>
                    <button className="px-4 py-2 bg-amber-100 text-amber-700 text-sm font-medium rounded-lg hover:bg-amber-200 transition-colors flex items-center gap-2">
                      <PauseCircle className="w-4 h-4" />
                      Pause Agent
                    </button>
                    <button className="px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-lg hover:bg-blue-200 transition-colors flex items-center gap-2">
                      <RefreshCw className="w-4 h-4" />
                      Restart Agent
                    </button>
                    <button className="px-4 py-2 bg-purple-100 text-purple-700 text-sm font-medium rounded-lg hover:bg-purple-200 transition-colors flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      View Logs
                    </button>
                    <button className="px-4 py-2 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      Configure
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-full bg-white border border-slate-200 rounded-lg shadow-sm">
                <div className="text-center p-12">
                  <Radio className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">Select an agent to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
