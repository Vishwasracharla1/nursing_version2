import React, { useState, useEffect } from 'react';
import {
  Bot,
  Clock,
  Shield,
  Hash,
  Syringe,
  Package,
  ClipboardCheck,
  CheckCircle2,
  AlertTriangle,
  MessageSquare,
  Camera,
  FileText,
  Timer,
  Bell,
  Eye,
  HelpCircle,
  Lightbulb,
  XCircle,
  Activity,
} from 'lucide-react';

type AgentRole =
  | 'timeout_guide'
  | 'sterility_sentinel'
  | 'count_copilot'
  | 'antibiotic_timer'
  | 'implant_labeling'
  | 'transfer_coach';

type MessageType = 'nudge' | 'warning' | 'question' | 'suggestion' | 'validation' | 'refusal';

interface DHMessage {
  id: string;
  agent: AgentRole;
  type: MessageType;
  message: string;
  timestamp: number;
  bl_rule?: string;
  requires_response?: boolean;
  suggested_actions?: string[];
  evidence_type?: 'photo' | 'scan' | 'voice' | 'witness';
}

interface Timer {
  id: string;
  agent: AgentRole;
  label: string;
  duration_minutes: number;
  started_at: number;
  status: 'active' | 'completed' | 'expired';
}

interface ValidationCheck {
  id: string;
  agent: AgentRole;
  step: string;
  status: 'pending' | 'validated' | 'failed';
  bl_rule: string;
  timestamp?: number;
}

interface AgentConfig {
  role: AgentRole;
  name: string;
  icon: React.ElementType;
  color: string;
  description: string;
  primary_functions: string[];
  refusal_rules: string[];
}

const agentConfigs: AgentConfig[] = [
  {
    role: 'timeout_guide',
    name: 'Time-Out Guide',
    icon: Timer,
    color: 'bg-blue-500',
    description: 'Guides surgical time-out process and team verification',
    primary_functions: [
      'Initiate time-out checklist',
      'Verify team member participation',
      'Confirm patient identity and procedure',
      'Ensure all verbal confirmations received',
    ],
    refusal_rules: [
      'Cannot skip time-out procedure',
      'Cannot mark time-out complete without all team confirmations',
      'Cannot proceed without documented consent',
    ],
  },
  {
    role: 'sterility_sentinel',
    name: 'Sterility Sentinel',
    icon: Shield,
    color: 'bg-emerald-500',
    description: 'Monitors sterile field integrity and breach detection',
    primary_functions: [
      'Monitor sterile field boundaries',
      'Detect potential breaches',
      'Suggest corrective actions',
      'Request evidence capture of violations',
    ],
    refusal_rules: [
      'Can flag surgeon bypass but cannot block surgeon',
      'Cannot auto-correct sterile violations',
      'Must respect emergency override decisions',
    ],
  },
  {
    role: 'count_copilot',
    name: 'Count Co-Pilot',
    icon: Hash,
    color: 'bg-amber-500',
    description: 'Assists with surgical counts and discrepancy resolution',
    primary_functions: [
      'Track instrument additions/removals',
      'Remind for count milestones',
      'Detect discrepancies',
      'Guide dual verification process',
    ],
    refusal_rules: [
      'Cannot auto-mark count as correct',
      'Cannot bypass dual nurse verification',
      'Cannot close case with count discrepancy',
    ],
  },
  {
    role: 'antibiotic_timer',
    name: 'Antibiotic & Med Timer',
    icon: Syringe,
    color: 'bg-purple-500',
    description: 'Manages medication timing and allergy checks',
    primary_functions: [
      'Monitor antibiotic timing windows',
      'Check allergy contraindications',
      'Remind for time-sensitive medications',
      'Validate dosage calculations',
    ],
    refusal_rules: [
      'Cannot administer medications',
      'Cannot override allergy warnings',
      'Must require human verification for high-risk meds',
    ],
  },
  {
    role: 'implant_labeling',
    name: 'Implant & Specimen Co-Labeling',
    icon: Package,
    color: 'bg-pink-500',
    description: 'Ensures proper implant tracking and specimen labeling',
    primary_functions: [
      'Verify implant lot numbers',
      'Generate specimen labels',
      'Confirm dual sign-off requirements',
      'Track implant documentation',
    ],
    refusal_rules: [
      'Cannot label specimens without surgeon verification',
      'Cannot open implants without barcode scan',
      'Must enforce dual sign-off for specimens',
    ],
  },
  {
    role: 'transfer_coach',
    name: 'Transfer Checklist Coach',
    icon: ClipboardCheck,
    color: 'bg-cyan-500',
    description: 'Guides PACU handoff and transfer procedures',
    primary_functions: [
      'Generate ISBAR report',
      'Verify transfer criteria met',
      'Confirm PACU readiness',
      'Ensure documentation complete',
    ],
    refusal_rules: [
      'Cannot approve transfer with unstable vitals',
      'Cannot skip handoff communication',
      'Must verify receiving nurse acknowledgment',
    ],
  },
];

const sampleMessages: DHMessage[] = [
  {
    id: 'msg-001',
    agent: 'timeout_guide',
    type: 'nudge',
    message: 'Ready for time-out. All team members present.',
    timestamp: Date.now() - 300000,
    suggested_actions: ['Initiate time-out', 'Verify team'],
  },
  {
    id: 'msg-002',
    agent: 'antibiotic_timer',
    type: 'warning',
    message: 'Antibiotics due in 5 minutes. Cefazolin 2g ordered.',
    timestamp: Date.now() - 180000,
    bl_rule: 'BL-MED-001: Antibiotics within 60 min of incision',
    suggested_actions: ['Prepare medication', 'Verify allergy'],
  },
  {
    id: 'msg-003',
    agent: 'sterility_sentinel',
    type: 'question',
    message: 'Movement near sterile field. Was drape touched?',
    timestamp: Date.now() - 120000,
    requires_response: true,
    suggested_actions: ['Confirm sterility', 'Replace drape', 'Continue'],
  },
];

export default function DHAssistantEngine() {
  const [messages, setMessages] = useState<DHMessage[]>(sampleMessages);
  const [activeAgents, setActiveAgents] = useState<AgentRole[]>(['timeout_guide', 'antibiotic_timer', 'sterility_sentinel']);
  const [selectedAgent, setSelectedAgent] = useState<AgentRole | null>('timeout_guide');
  const [timers, setTimers] = useState<Timer[]>([
    {
      id: 'timer-001',
      agent: 'antibiotic_timer',
      label: 'Antibiotic Window',
      duration_minutes: 60,
      started_at: Date.now() - 300000,
      status: 'active',
    },
  ]);
  const [validations, setValidations] = useState<ValidationCheck[]>([
    {
      id: 'val-001',
      agent: 'timeout_guide',
      step: 'Patient identity verified',
      status: 'validated',
      bl_rule: 'BL-ID-001',
      timestamp: Date.now() - 600000,
    },
    {
      id: 'val-002',
      agent: 'timeout_guide',
      step: 'Surgical site marked and confirmed',
      status: 'pending',
      bl_rule: 'BL-SITE-001',
    },
  ]);
  const [showFlowMap, setShowFlowMap] = useState(false);

  const selectedConfig = agentConfigs.find(a => a.role === selectedAgent);

  const addMessage = (agent: AgentRole, type: MessageType, message: string) => {
    const newMessage: DHMessage = {
      id: `msg-${Date.now()}`,
      agent,
      type,
      message,
      timestamp: Date.now(),
    };
    setMessages([...messages, newMessage]);
  };

  const handleAgentAction = (agent: AgentRole, action: string) => {
    switch (action) {
      case 'nudge_timeout':
        addMessage(agent, 'nudge', 'Next: Confirm procedure with surgeon verbally.');
        break;
      case 'check_sterility':
        addMessage(agent, 'validation', 'Sterile field integrity confirmed. Proceed.');
        break;
      case 'count_reminder':
        addMessage(agent, 'nudge', 'Instrument count due before closure.');
        break;
      case 'med_warning':
        addMessage(agent, 'warning', 'Antibiotic window closing in 10 minutes.');
        break;
      case 'request_evidence':
        addMessage(agent, 'suggestion', 'Capture photo of implant lot number for records.');
        break;
      case 'smart_note':
        addMessage(agent, 'suggestion', 'Auto-note: "Patient transferred to PACU at 14:45, stable, all counts correct."');
        break;
      default:
        break;
    }
  };

  const respondToMessage = (messageId: string, response: 'yes' | 'no') => {
    const updatedMessages = messages.map(msg => {
      if (msg.id === messageId && msg.requires_response) {
        return { ...msg, requires_response: false };
      }
      return msg;
    });
    setMessages(updatedMessages);

    addMessage('sterility_sentinel', 'validation', response === 'yes' ? 'Noted. Field maintained.' : 'Breach logged. Please replace drape.');
  };

  const getMessageIcon = (type: MessageType) => {
    switch (type) {
      case 'nudge': return Lightbulb;
      case 'warning': return AlertTriangle;
      case 'question': return HelpCircle;
      case 'suggestion': return MessageSquare;
      case 'validation': return CheckCircle2;
      case 'refusal': return XCircle;
      default: return MessageSquare;
    }
  };

  const getMessageColor = (type: MessageType) => {
    switch (type) {
      case 'nudge': return 'bg-blue-50 border-blue-200 text-blue-700';
      case 'warning': return 'bg-amber-50 border-amber-200 text-amber-700';
      case 'question': return 'bg-purple-50 border-purple-200 text-purple-700';
      case 'suggestion': return 'bg-green-50 border-green-200 text-green-700';
      case 'validation': return 'bg-emerald-50 border-emerald-200 text-emerald-700';
      case 'refusal': return 'bg-red-50 border-red-200 text-red-700';
      default: return 'bg-gray-50 border-gray-200 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">DH Assistant Engine</h1>
                <p className="text-sm text-gray-500">Intelligent OR Support with 6 Specialized Agents</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFlowMap(!showFlowMap)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                  showFlowMap
                    ? 'bg-purple-100 text-purple-700 border border-purple-300'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Activity className="w-4 h-4" />
                Flow Maps
              </button>
            </div>
          </div>

          {/* Active Agents */}
          <div className="mt-6">
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
              Active Agents ({activeAgents.length}/6)
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {agentConfigs.map(config => {
                const isActive = activeAgents.includes(config.role);
                const Icon = config.icon;

                return (
                  <button
                    key={config.role}
                    onClick={() => setSelectedAgent(config.role)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
                      selectedAgent === config.role
                        ? `${config.color} text-white border-transparent`
                        : isActive
                        ? 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                        : 'bg-gray-100 text-gray-400 border-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{config.name}</span>
                    {isActive && (
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-6 p-6">
        {/* Left: Agent Details */}
        <div className="col-span-1 space-y-4">
          {selectedConfig && (
            <>
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    {React.createElement(selectedConfig.icon, {
                      className: `w-6 h-6 ${selectedConfig.color.replace('bg-', 'text-')}`,
                    })}
                    <h2 className="text-lg font-semibold text-gray-900">{selectedConfig.name}</h2>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      Description
                    </div>
                    <div className="text-sm text-gray-900">{selectedConfig.description}</div>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      Primary Functions
                    </div>
                    <ul className="space-y-2">
                      {selectedConfig.primary_functions.map((func, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          {func}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="w-5 h-5 text-red-600" />
                      <h3 className="text-base font-semibold text-gray-900">Safety Refusal Rules</h3>
                    </div>
                    <ul className="space-y-2">
                      {selectedConfig.refusal_rules.map((rule, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 p-2 bg-red-50 rounded-lg text-sm text-red-700"
                        >
                          <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                          {rule}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Actions</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => handleAgentAction(selectedConfig.role, 'nudge_timeout')}
                    className="w-full px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-medium rounded-lg transition-colors text-left"
                  >
                    Send Nudge
                  </button>
                  <button
                    onClick={() => handleAgentAction(selectedConfig.role, 'check_sterility')}
                    className="w-full px-3 py-2 bg-green-50 hover:bg-green-100 text-green-700 text-sm font-medium rounded-lg transition-colors text-left"
                  >
                    Validate Step
                  </button>
                  <button
                    onClick={() => handleAgentAction(selectedConfig.role, 'request_evidence')}
                    className="w-full px-3 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 text-sm font-medium rounded-lg transition-colors text-left"
                  >
                    Request Evidence
                  </button>
                  <button
                    onClick={() => handleAgentAction(selectedConfig.role, 'smart_note')}
                    className="w-full px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-700 text-sm font-medium rounded-lg transition-colors text-left"
                  >
                    Generate Smart Note
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Center: Message Stream */}
        <div className="col-span-1 space-y-4">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-gray-700" />
                <h2 className="text-lg font-semibold text-gray-900">Message Stream</h2>
                <span className="ml-auto text-xs text-gray-500">{messages.length} messages</span>
              </div>
            </div>

            <div className="p-4 space-y-3 max-h-[calc(100vh-280px)] overflow-y-auto">
              {messages.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-8">
                  No messages yet. Agents will communicate here during procedures.
                </p>
              ) : (
                messages.slice().reverse().map(msg => {
                  const agentConfig = agentConfigs.find(a => a.role === msg.agent);
                  const MessageIcon = getMessageIcon(msg.type);

                  return (
                    <div
                      key={msg.id}
                      className={`p-4 rounded-lg border ${getMessageColor(msg.type)}`}
                    >
                      <div className="flex items-start gap-3 mb-2">
                        {agentConfig && React.createElement(agentConfig.icon, {
                          className: 'w-5 h-5 flex-shrink-0',
                        })}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-semibold uppercase">
                              {agentConfig?.name}
                            </span>
                            <MessageIcon className="w-3 h-3" />
                            <span className="text-xs opacity-75 capitalize">{msg.type}</span>
                          </div>
                          <div className="text-sm font-medium">{msg.message}</div>
                          {msg.bl_rule && (
                            <div className="mt-2 text-xs font-mono opacity-75">{msg.bl_rule}</div>
                          )}
                        </div>
                      </div>

                      {msg.suggested_actions && msg.suggested_actions.length > 0 && (
                        <div className="mt-3 flex gap-2 flex-wrap">
                          {msg.suggested_actions.map((action, idx) => (
                            <button
                              key={idx}
                              className="px-2 py-1 bg-white hover:bg-opacity-80 text-xs font-medium rounded transition-colors"
                            >
                              {action}
                            </button>
                          ))}
                        </div>
                      )}

                      {msg.requires_response && (
                        <div className="mt-3 flex gap-2">
                          <button
                            onClick={() => respondToMessage(msg.id, 'yes')}
                            className="flex-1 px-3 py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-lg transition-colors"
                          >
                            Yes
                          </button>
                          <button
                            onClick={() => respondToMessage(msg.id, 'no')}
                            className="flex-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transition-colors"
                          >
                            No
                          </button>
                        </div>
                      )}

                      <div className="mt-2 text-xs opacity-60">
                        {new Date(msg.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right: Timers & Validations */}
        <div className="col-span-1 space-y-4">
          {/* Active Timers */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gray-700" />
                <h2 className="text-base font-semibold text-gray-900">Active Timers</h2>
              </div>
            </div>

            <div className="p-4 space-y-3">
              {timers.map(timer => {
                const agentConfig = agentConfigs.find(a => a.role === timer.agent);
                const elapsed = Math.floor((Date.now() - timer.started_at) / 60000);
                const remaining = timer.duration_minutes - elapsed;
                const progress = (elapsed / timer.duration_minutes) * 100;

                return (
                  <div key={timer.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {agentConfig && React.createElement(agentConfig.icon, {
                          className: 'w-4 h-4 text-gray-600',
                        })}
                        <span className="text-sm font-medium text-gray-900">{timer.label}</span>
                      </div>
                      <span className={`text-xs font-semibold ${
                        remaining > 10 ? 'text-green-600' :
                        remaining > 5 ? 'text-amber-600' :
                        'text-red-600'
                      }`}>
                        {remaining > 0 ? `${remaining} min` : 'EXPIRED'}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          remaining > 10 ? 'bg-green-500' :
                          remaining > 5 ? 'bg-amber-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Validation Checks */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-gray-700" />
                <h2 className="text-base font-semibold text-gray-900">Validation Checks</h2>
              </div>
            </div>

            <div className="p-4 space-y-2">
              {validations.map(validation => {
                const agentConfig = agentConfigs.find(a => a.role === validation.agent);

                return (
                  <div
                    key={validation.id}
                    className={`p-3 rounded-lg border ${
                      validation.status === 'validated'
                        ? 'bg-green-50 border-green-200'
                        : validation.status === 'failed'
                        ? 'bg-red-50 border-red-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {validation.status === 'validated' ? (
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : validation.status === 'failed' ? (
                        <XCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <Clock className="w-4 h-4 text-gray-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900 mb-1">
                          {validation.step}
                        </div>
                        <div className="text-xs font-mono text-gray-500">{validation.bl_rule}</div>
                        {agentConfig && (
                          <div className="text-xs text-gray-600 mt-1">{agentConfig.name}</div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Behavior Guidelines */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-xl shadow-sm p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Eye className="w-4 h-4 text-purple-600" />
              DH Behavior Principles
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                <span>Suggest, never enforce final clinical action</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                <span>Use cognitive-load-saving language (short, clear)</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                <span>Respect sterile field rules absolutely</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                <span>Ask clarifying questions if uncertain</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                <span>Flag surgeon bypass but never block</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Flow Maps Modal */}
      {showFlowMap && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Agent Flow Maps & Handler Stubs</h2>
              <button
                onClick={() => setShowFlowMap(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <XCircle className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              {agentConfigs.map(config => {
                const Icon = config.icon;

                return (
                  <div key={config.role} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 ${config.color} rounded-lg flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">{config.name}</h3>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Flow Map:</h4>
                        <div className="bg-gray-50 p-4 rounded-lg font-mono text-xs">
                          <div className="text-gray-600">
                            {config.role === 'timeout_guide' && (
                              <>
                                1. TRIGGER: Pre-incision phase detected<br />
                                2. CHECK: All team members present?<br />
                                3. NUDGE: "Ready for time-out. Start checklist?"<br />
                                4. VALIDATE: Patient ID, procedure, site<br />
                                5. GATE: Cannot skip (BL-TIMEOUT-001)<br />
                                6. CONFIRM: All verbal confirmations received<br />
                                7. CREATE: BT entry with evidence<br />
                              </>
                            )}
                            {config.role === 'sterility_sentinel' && (
                              <>
                                1. MONITOR: Sterile field boundaries (continuous)<br />
                                2. DETECT: Movement, contact, breach potential<br />
                                3. ASSESS: Severity level (low/medium/high)<br />
                                4. QUESTION: "Was sterile field compromised?"<br />
                                5. SUGGEST: Replace drape / Continue<br />
                                6. FLAG: Surgeon override if bypassed<br />
                                7. CAPTURE: Evidence (photo/witness)<br />
                              </>
                            )}
                            {config.role === 'count_copilot' && (
                              <>
                                1. TRACK: Instrument additions/removals<br />
                                2. REMIND: Count milestones (initial, interim, final)<br />
                                3. DETECT: Discrepancy in count sheet<br />
                                4. ALERT: "Count mismatch: 1 sponge short"<br />
                                5. GUIDE: Search protocol, dual verification<br />
                                6. GATE: Cannot auto-mark count correct<br />
                                7. RESOLVE: Document resolution with evidence<br />
                              </>
                            )}
                            {config.role === 'antibiotic_timer' && (
                              <>
                                1. START: Timer at case scheduling<br />
                                2. CHECK: Allergy contraindications<br />
                                3. WARN: 15 min, 10 min, 5 min reminders<br />
                                4. VALIDATE: Dosage based on weight<br />
                                5. SUGGEST: "Administer Cefazolin 2g IV now"<br />
                                6. CAPTURE: Scan medication barcode<br />
                                7. DOCUMENT: Administration time in BT<br />
                              </>
                            )}
                            {config.role === 'implant_labeling' && (
                              <>
                                1. TRIGGER: Implant requested by surgeon<br />
                                2. SCAN: Barcode for lot/serial number<br />
                                3. VERIFY: Size and type with surgeon<br />
                                4. GATE: Cannot open without scan (BL-IMPLANT-001)<br />
                                5. GENERATE: Documentation label<br />
                                6. REQUIRE: Dual sign-off (surgeon + nurse)<br />
                                7. CREATE: BT entry with full traceability<br />
                              </>
                            )}
                            {config.role === 'transfer_coach' && (
                              <>
                                1. TRIGGER: Closure complete, patient stable<br />
                                2. CHECK: Transfer criteria (vitals, counts)<br />
                                3. GENERATE: ISBAR report auto-draft<br />
                                4. VERIFY: PACU bed ready and staff available<br />
                                5. GUIDE: Handoff communication checklist<br />
                                6. REQUIRE: Receiving nurse acknowledgment<br />
                                7. COMPLETE: Transfer BT entry with signatures<br />
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Handler Stub:</h4>
                        <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                          <pre>{`async function handle_${config.role}(event: OREvent): Promise<DHResponse> {
  // 1. Validate context
  const context = await validateContext(event);

  // 2. Check BL rules
  const blChecks = await checkBusinessLaws(event.type);

  // 3. Generate message
  const message = generateCognitiveMessage(event, context);

  // 4. Safety gating
  if (requiresRefusal(event, blChecks)) {
    return {
      type: 'refusal',
      message: getRefusalReason(event),
      bl_rule: blChecks.failed[0].id
    };
  }

  // 5. Suggest action
  return {
    type: 'nudge',
    message: message,
    suggested_actions: getSuggestedActions(event),
    evidence_capture: shouldCaptureEvidence(event)
  };
}`}</pre>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
