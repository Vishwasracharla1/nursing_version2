import React, { useState, useRef, lazy, Suspense } from 'react';

const OutPatientView = lazy(() => import('./OutPatientView'));
const OutPatientKPI = lazy(() => import('./OutPatientKPI'));
const OutPatientAudit = lazy(() => import('./OutPatientAudit'));
const OutPatientBusinessLaw = lazy(() => import('./OutPatientBusinessLaw'));
const OutPatientAgentCreator = lazy(() => import('./OutPatientAgentCreator'));
const OperatingRoomWorkflow = lazy(() => import('./OperatingRoomWorkflow'));
const ORBTConsole = lazy(() => import('./ORBTConsole'));
const OREventSimulator = lazy(() => import('./OREventSimulator'));
const DHAssistantEngine = lazy(() => import('./DHAssistantEngine'));
const EDNurseWorkflow = lazy(() => import('./EDNurseWorkflow'));
const EDQualityDashboard = lazy(() => import('./EDQualityDashboard'));
const EDAuditConsole = lazy(() => import('./EDAuditConsole'));
const EDMeaningLayer = lazy(() => import('./EDMeaningLayer'));
const EDEntityView = lazy(() => import('./EDEntityView'));
const EDEventStream = lazy(() => import('./EDEventStream'));
const IPEventStream = lazy(() => import('./IPEventStream'));
const OPEventStream = lazy(() => import('./OPEventStream'));
const OREventStream = lazy(() => import('./OREventStream'));
const AgentMonitoring = lazy(() => import('./AgentMonitoring'));
const IPMedicationManagement = lazy(() => import('./IPMedicationManagement'));
const IPVitalSignsHub = lazy(() => import('./IPVitalSignsHub'));
const IPPatientAssessment = lazy(() => import('./IPPatientAssessment'));
const IPHandoffAssistant = lazy(() => import('./IPHandoffAssistant'));
const IPTaskManager = lazy(() => import('./IPTaskManager'));
const IPDischargePlanning = lazy(() => import('./IPDischargePlanning'));
const IPSafetyPrevention = lazy(() => import('./IPSafetyPrevention'));
const IPLabDiagnostics = lazy(() => import('./IPLabDiagnostics'));
const OPAppointmentFlow = lazy(() => import('./OPAppointmentFlow'));
const OPTriageVitals = lazy(() => import('./OPTriageVitals'));
const OPProviderAssistant = lazy(() => import('./OPProviderAssistant'));
const OPMedicationScripts = lazy(() => import('./OPMedicationScripts'));
const OPPatientEducation = lazy(() => import('./OPPatientEducation'));
const OPChronicCareManager = lazy(() => import('./OPChronicCareManager'));
const ORPreOpChecklist = lazy(() => import('./ORPreOpChecklist'));
const ORTimeOutProtocol = lazy(() => import('./ORTimeOutProtocol'));
const ORSurgicalCountManager = lazy(() => import('./ORSurgicalCountManager'));
const ORAnesthesiaMonitor = lazy(() => import('./ORAnesthesiaMonitor'));
const ORIntraOpDocumentation = lazy(() => import('./ORIntraOpDocumentation'));
const ORPostOpTransfer = lazy(() => import('./ORPostOpTransfer'));
const ORImplantTracker = lazy(() => import('./ORImplantTracker'));
const ORSchedulingBoard = lazy(() => import('./ORSchedulingBoard'));
const EDTriageCommandCenter = lazy(() => import('./EDTriageCommandCenter'));
const EDSepsisDeterioration = lazy(() => import('./EDSepsisDeterioration'));
const EDMedicationSTAT = lazy(() => import('./EDMedicationSTAT'));
const EDProceduresInterventions = lazy(() => import('./EDProceduresInterventions'));
const EDDispositionManager = lazy(() => import('./EDDispositionManager'));
const EDTraumaResuscitation = lazy(() => import('./EDTraumaResuscitation'));
const EDBedBoard = lazy(() => import('./EDBedBoard'));
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  MessageSquare,
  Shield,
  TrendingUp,
  User,
  Bot,
  ChevronRight,
  ChevronDown,
  Eye,
  X,
  Search,
  Zap,
  Bell,
  Settings,
  Sparkles,
} from 'lucide-react';
import KPIDashboard from './KPIDashboard';
import AuditConsole from './AuditConsole';
import Navigation from './Navigation';
import TaskCard from './TaskCard';

const IP_STEPS = [
  {
    activity_id: 'IP-ADM-01a',
    process: 'Admission & Planning (IP)',
    sub_step: 'ID check, allergy',
    activity_detail: 'Verify patient identity and apply allergy band',
    human_performer: 'Nurse',
    dh_agent: 'WardFlow, AuditTrailX',
    dh_function: 'Admission checklist orchestration; immutable evidence logging',
    timing: 'On arrival/bed assignment',
    evidence: 'Scanned ID, wristband applied, audit hash',
    kpi: 'Audit trail compliance',
    alerts: 'Bridge if ID mismatch or unclear allergy',
    orchestration: 'Orchestrated',
    expected_outcome: 'All ID/allergy checks complete, evidence stored',
  },
  {
    activity_id: 'IP-ADM-01b',
    process: 'Admission & Planning (IP)',
    sub_step: 'Vitals, risk scores',
    activity_detail: 'Record baseline vitals and complete risk scores (falls, pressure injury)',
    human_performer: 'Nurse',
    dh_agent: 'VitalGuard',
    dh_function: 'Auto-ingest vitals; EWS/risk flagging',
    timing: 'Within 30 minutes of arrival',
    evidence: 'Device/EHR timestamps, risk form completion',
    kpi: 'Vitals compliance',
    alerts: 'Bridge for abnormal EWS',
    orchestration: 'Assisted',
    expected_outcome: 'Vitals recorded; risk tools completed',
  },
  {
    activity_id: 'IP-ADM-01c',
    process: 'Admission & Planning (IP)',
    sub_step: 'Med reconciliation',
    activity_detail: 'Conduct medication history and reconcile with orders',
    human_performer: 'Nurse',
    dh_agent: 'DocuNurse',
    dh_function: 'Draft admission note and med recon section',
    timing: 'During admission interview',
    evidence: 'Dual-source verification, reconciliation status',
    kpi: 'Med accuracy',
    alerts: 'Bridge to pharmacist for conflicts',
    orchestration: 'Assisted',
    expected_outcome: 'Recon status marked completed',
  },
  {
    activity_id: 'IP-INT-02a',
    process: 'Intervention & Monitoring (IP)',
    sub_step: 'BCMA',
    activity_detail: 'Scan med + patient; verify five rights, administer',
    human_performer: 'Nurse',
    dh_agent: 'MediCheck',
    dh_function: 'BCMA enforcement; dual-RN for high-alert',
    timing: 'Per MAR schedule',
    evidence: 'Scan logs, override reasons',
    kpi: 'Med accuracy',
    alerts: 'Non-scan block; second sign-off for high-alert',
    orchestration: 'Assisted',
    expected_outcome: 'All five rights verified and scanned',
  },
  {
    activity_id: 'IP-INT-02b',
    process: 'Intervention & Monitoring (IP)',
    sub_step: 'Pump setup, dual RN',
    activity_detail: 'Set infusion limits; double-check high-alert meds',
    human_performer: 'Nurse',
    dh_agent: 'WardFlow',
    dh_function: 'Checklist & attestation capture',
    timing: 'Before infusion start',
    evidence: 'Dual-sign attestation',
    kpi: 'Med accuracy',
    alerts: 'Hard-stop for missing dual RN',
    orchestration: 'Orchestrated',
    expected_outcome: 'Attestation saved; limits within range',
  },
  {
    activity_id: 'IP-INT-02c',
    process: 'Intervention & Monitoring (IP)',
    sub_step: 'I/O charting',
    activity_detail: 'Record intake/output per policy',
    human_performer: 'Nurse',
    dh_agent: 'VitalGuard',
    dh_function: 'Reminders; schedule nudges',
    timing: 'Per policy schedule',
    evidence: 'Completed I/O entries',
    kpi: 'Vitals compliance',
    alerts: 'Escalate if overdue',
    orchestration: 'Assisted',
    expected_outcome: 'All scheduled I/O entries complete',
  },
  {
    activity_id: 'IP-INT-02d',
    process: 'Intervention & Monitoring (IP)',
    sub_step: 'Wound/skin care',
    activity_detail: 'Assess/cleanse/dress; document stage and photos per policy',
    human_performer: 'Nurse',
    dh_agent: 'DocuNurse',
    dh_function: 'Template; secure media intake',
    timing: 'Per protocol',
    evidence: 'Structured note, photo ref if policy allows',
    kpi: 'Plan-task sync',
    alerts: 'Prompt for missing fields',
    orchestration: 'Assisted',
    expected_outcome: 'Template fields complete',
  },
  {
    activity_id: 'IP-DOC-03a',
    process: 'Documentation & Handoff (IP)',
    sub_step: 'Progress notes',
    activity_detail: 'Compose structured progress note (ISBAR-aligned)',
    human_performer: 'Nurse',
    dh_agent: 'DocuNurse, RoundMate',
    dh_function: 'Draft note; rounds packet prep',
    timing: 'Per shift and condition change',
    evidence: 'Documentation time; Plan-task sync',
    kpi: 'Documentation time',
    alerts: 'Highlight missing sections',
    orchestration: 'Assisted',
    expected_outcome: 'Note finalized; completeness true',
  },
  {
    activity_id: 'IP-DOC-03b',
    process: 'Documentation & Handoff (IP)',
    sub_step: 'ISBAR handoff',
    activity_detail: 'Generate packet; send; get acknowledgement',
    human_performer: 'Nurse',
    dh_agent: 'Bridge, DocuNurse',
    dh_function: 'Packet generation; delivery & receipt tracking',
    timing: 'Shift change/transfer',
    evidence: 'Closed-loop comms',
    kpi: 'SBAR completeness',
    alerts: 'Block finalize until complete',
    orchestration: 'Orchestrated',
    expected_outcome: 'Ack received; ISBAR fields filled',
  },
  {
    activity_id: 'IP-DIS-04a',
    process: 'Discharge & Follow-up (IP)',
    sub_step: 'Readiness & final vitals',
    activity_detail: 'Assess readiness; capture final vitals',
    human_performer: 'Nurse',
    dh_agent: 'VitalGuard',
    dh_function: 'Readiness checklist; vitals prompt',
    timing: 'On discharge order',
    evidence: 'Discharge before noon',
    kpi: 'Discharge before noon',
    alerts: 'Escalate if delays jeopardize target',
    orchestration: 'Orchestrated',
    expected_outcome: 'Readiness met and recorded',
  },
  {
    activity_id: 'IP-DIS-04b',
    process: 'Discharge & Follow-up (IP)',
    sub_step: 'Education & teach-back',
    activity_detail: 'Deliver education; record teach-back',
    human_performer: 'Nurse',
    dh_agent: 'EduCoach, DocuNurse',
    dh_function: 'Education checklist; teach-back capture',
    timing: 'Prior to discharge',
    evidence: 'Education completion record',
    kpi: 'Education completion',
    alerts: 'Prevent discharge if incomplete',
    orchestration: 'Assisted',
    expected_outcome: 'Education completed; teach-back verified',
  },
];

const BUSINESS_LAWS = [
  {
    id: 'BL.med.safety',
    title: 'Medication safety & BCMA',
    must: 'Scan for all administrations; dual RN for high-alert',
    enforcement: 'DH blocks non-scanned; override requires reason + second sign-off',
  },
  {
    id: 'BL.vitals.schedule',
    title: 'Vitals frequency by acuity',
    must: 'Record per frequency; escalate abnormal EWS',
    enforcement: 'DH timers and alerts',
  },
  {
    id: 'BL.handoff.quality',
    title: 'ISBAR completeness',
    must: 'All ISBAR fields complete before transfer/discharge',
    enforcement: 'DH prevents finalize until complete',
  },
];

type ActivityStatus = {
  completed: boolean;
  dhValidated: boolean;
  ohInputs: Record<string, any>;
  dhActions: Record<string, boolean>;
  startTime?: number;
  completionTime?: number;
};

type TraceRecord = {
  timestamp: number;
  activity_id: string;
  action: string;
  actor: 'human' | 'agent' | 'system';
  details: any;
  gating?: string;
};

type BEvEvent = {
  timestamp: number;
  activity_id: string;
  event: string;
  process: string;
};

function SwimlaneView() {
  const [activityStates, setActivityStates] = useState<Record<string, ActivityStatus>>(
    IP_STEPS.reduce((acc, step) => {
      acc[step.activity_id] = {
        completed: false,
        dhValidated: false,
        ohInputs: {},
        dhActions: {},
      };
      return acc;
    }, {} as Record<string, ActivityStatus>)
  );

  const [kpiPulse, setKpiPulse] = useState<Record<string, number>>({
    'Audit trail compliance': 0,
    'Vitals compliance': 0,
    'Med accuracy': 0,
    'Plan-task sync': 0,
    'Documentation time': 0,
    'SBAR completeness': 0,
    'Discharge before noon': 0,
    'Education completion': 0,
  });

  const [traceLog, setTraceLog] = useState<TraceRecord[]>([]);
  const [eventLog, setEventLog] = useState<BEvEvent[]>([]);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatQuery, setChatQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ role: 'user' | 'agent'; message: string }>>([]);
  const [highlightedLaw, setHighlightedLaw] = useState<string | null>(null);
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  const chatInputRef = useRef<HTMLInputElement>(null);

  const addTrace = (activity_id: string, action: string, actor: 'human' | 'agent' | 'system', details: any, gating?: string) => {
    const record: TraceRecord = {
      timestamp: Date.now(),
      activity_id,
      action,
      actor,
      details,
      gating,
    };
    setTraceLog((prev) => [...prev, record]);
  };

  const addEvent = (activity_id: string, event: string, process: string) => {
    const ev: BEvEvent = {
      timestamp: Date.now(),
      activity_id,
      event,
      process,
    };
    setEventLog((prev) => [...prev, ev]);
  };

  const getApplicableLaws = (step: typeof IP_STEPS[0]): typeof BUSINESS_LAWS => {
    const laws: typeof BUSINESS_LAWS = [];
    if (step.sub_step.toLowerCase().includes('bcma') || step.sub_step.toLowerCase().includes('pump')) {
      laws.push(BUSINESS_LAWS[0]);
    }
    if (step.sub_step.toLowerCase().includes('vitals') || step.sub_step.toLowerCase().includes('i/o')) {
      laws.push(BUSINESS_LAWS[1]);
    }
    if (step.sub_step.toLowerCase().includes('isbar')) {
      laws.push(BUSINESS_LAWS[2]);
    }
    return laws;
  };

  const canCompleteActivity = (step: typeof IP_STEPS[0]): { can: boolean; reason?: string } => {
    const state = activityStates[step.activity_id];
    const laws = getApplicableLaws(step);

    for (const law of laws) {
      if (law.id === 'BL.med.safety' && !state.dhValidated) {
        return { can: false, reason: 'BCMA scan validation required by DH agent' };
      }
      if (law.id === 'BL.vitals.schedule' && !state.dhActions['vitals_recorded']) {
        return { can: false, reason: 'Vitals must be recorded per schedule' };
      }
      if (law.id === 'BL.handoff.quality' && !state.dhActions['isbar_complete']) {
        return { can: false, reason: 'ISBAR fields must be complete' };
      }
    }

    return { can: true };
  };

  const handleDHAction = (activity_id: string, action: string) => {
    setActivityStates((prev) => {
      const newState = { ...prev };
      newState[activity_id] = {
        ...newState[activity_id],
        dhActions: { ...newState[activity_id].dhActions, [action]: true },
      };

      if (action === 'bcma_validated' || action === 'dual_rn_validated') {
        newState[activity_id].dhValidated = true;
      }

      return newState;
    });

    addTrace(activity_id, `DH action: ${action}`, 'agent', { action });
  };

  const handleOHInput = (activity_id: string, field: string, value: any) => {
    setActivityStates((prev) => {
      const newState = { ...prev };
      newState[activity_id] = {
        ...newState[activity_id],
        ohInputs: { ...newState[activity_id].ohInputs, [field]: value },
      };
      return newState;
    });

    addTrace(activity_id, `OH input: ${field}`, 'human', { field, value });
  };

  const completeActivity = (activity_id: string, process: string, kpi: string) => {
    const step = IP_STEPS.find((s) => s.activity_id === activity_id);
    if (!step) return;

    const validation = canCompleteActivity(step);
    if (!validation.can) {
      addTrace(activity_id, 'Completion blocked', 'system', { reason: validation.reason }, validation.reason);
      alert(`Cannot complete: ${validation.reason}`);
      return;
    }

    setActivityStates((prev) => {
      const newState = { ...prev };
      newState[activity_id] = {
        ...newState[activity_id],
        completed: true,
        completionTime: Date.now(),
      };
      return newState;
    });

    setKpiPulse((prev) => ({
      ...prev,
      [kpi]: (prev[kpi] || 0) + 1,
    }));

    const eventName = `EV.process.${activity_id}.completed`;
    addEvent(activity_id, eventName, process);
    addTrace(activity_id, 'Activity completed', 'human', { kpi, process });
  };

  const handleChatSubmit = () => {
    if (!chatQuery.trim()) return;

    setChatHistory((prev) => [...prev, { role: 'user', message: chatQuery }]);

    const query = chatQuery.toLowerCase();
    let response = '';

    if (query.includes('bl.med.safety') || query.includes('medication safety')) {
      setHighlightedLaw('BL.med.safety');
      response = 'Highlighting all steps governed by BL.med.safety (Medication Safety & BCMA). These include BCMA scanning and pump setup steps.';
    } else if (query.includes('bl.vitals') || query.includes('vitals')) {
      setHighlightedLaw('BL.vitals.schedule');
      response = 'Highlighting all steps governed by BL.vitals.schedule. These include vitals recording and I/O charting.';
    } else if (query.includes('bl.handoff') || query.includes('isbar')) {
      setHighlightedLaw('BL.handoff.quality');
      response = 'Highlighting all steps governed by BL.handoff.quality (ISBAR completeness).';
    } else if (query.includes('clear') || query.includes('reset')) {
      setHighlightedLaw(null);
      response = 'Cleared all highlights.';
    } else if (query.includes('kpi')) {
      const kpiSummary = Object.entries(kpiPulse)
        .filter(([_, count]) => count > 0)
        .map(([name, count]) => `${name}: ${count}`)
        .join(', ');
      response = kpiSummary || 'No KPIs have been incremented yet.';
    } else {
      response = 'I can help you highlight steps by business law. Try asking: "Highlight all steps governed by BL.med.safety" or "Show BL.vitals.schedule steps".';
    }

    setChatHistory((prev) => [...prev, { role: 'agent', message: response }]);
    setChatQuery('');
  };

  const groupedSteps = IP_STEPS.reduce((acc, step) => {
    if (!acc[step.process]) {
      acc[step.process] = [];
    }
    acc[step.process].push(step);
    return acc;
  }, {} as Record<string, typeof IP_STEPS>);

  const isHighlighted = (step: typeof IP_STEPS[0]) => {
    if (!highlightedLaw) return false;
    const laws = getApplicableLaws(step);
    return laws.some((law) => law.id === highlightedLaw);
  };

  return (
    <div className="min-h-screen bg-background-primary">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-900">Patient Care Workflow</h1>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 bg-primary-50 text-primary-600 text-xs font-medium rounded-full">
                Ward A
              </span>
              <span className="px-3 py-1.5 bg-teal-50 text-teal-600 text-xs font-medium rounded-full">
                Day Shift
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setChatOpen(!chatOpen)}
              className="relative flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-all shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              Ask Agent
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-gray-500" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-[1800px] mx-auto px-6 py-6">
        <div className="mb-5 grid grid-cols-4 gap-3">
          {Object.entries(kpiPulse).slice(0, 4).map(([kpi, count]) => (
            <div
              key={kpi}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-card hover:shadow-card-hover transition-all"
            >
              <div className="flex items-start justify-between mb-2">
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">{kpi}</span>
                <TrendingUp className="w-4 h-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{count}</div>
              <div className="mt-2 text-xs text-teal-600 font-medium">+{Math.round(count * 10)}% this week</div>
            </div>
          ))}
        </div>

        <div className="flex gap-6">
          <div className={`flex-1 transition-all duration-300 ${chatOpen ? 'mr-0' : 'mr-0'}`}>
            {Object.entries(groupedSteps).map(([processName, steps]) => (
              <div key={processName} className="mb-8">
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-semibold text-gray-900">{processName}</span>
                  </div>
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                </div>

                <div className="space-y-4">
                  {steps.map((step, idx) => {
                    const state = activityStates[step.activity_id];
                    const laws = getApplicableLaws(step);
                    const highlighted = isHighlighted(step);
                    const dimmed = highlightedLaw && !highlighted;
                    const validation = canCompleteActivity(step);

                    return (
                      <div
                        key={step.activity_id}
                        className={`transition-all duration-300 ${
                          dimmed ? 'opacity-30' : 'opacity-100'
                        } ${highlighted ? 'ring-2 ring-blue-400 rounded-2xl' : ''}`}
                      >
                        <TaskCard
                          step={step}
                          state={state}
                          laws={laws}
                          onComplete={() => completeActivity(step.activity_id, step.process, step.kpi)}
                          onAgentAction={(action) => handleDHAction(step.activity_id, action)}
                          canComplete={validation}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {chatOpen && (
            <div className="w-96 flex-shrink-0">
              <div className="bg-white border border-slate-200 rounded-lg shadow-lg sticky top-24 h-[calc(100vh-8rem)] flex flex-col">
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-gradient-to-r from-emerald-500 to-emerald-600">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-white" />
                    <h3 className="font-bold text-white">Ask the Agent</h3>
                  </div>
                  <button
                    onClick={() => setChatOpen(false)}
                    className="p-1 hover:bg-emerald-700 rounded transition-colors"
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {chatHistory.length === 0 && (
                    <div className="text-center py-8">
                      <Bot className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                      <p className="text-sm text-slate-500">
                        Ask me to highlight steps by business law or check KPI status
                      </p>
                      <div className="mt-4 space-y-2">
                        <button
                          onClick={() => setChatQuery('Highlight all steps governed by BL.med.safety')}
                          className="block w-full text-left px-3 py-2 bg-slate-50 hover:bg-slate-100 rounded text-xs text-slate-700 transition-colors"
                        >
                          Highlight medication safety steps
                        </button>
                        <button
                          onClick={() => setChatQuery('Show KPI summary')}
                          className="block w-full text-left px-3 py-2 bg-slate-50 hover:bg-slate-100 rounded text-xs text-slate-700 transition-colors"
                        >
                          Show KPI summary
                        </button>
                      </div>
                    </div>
                  )}

                  {chatHistory.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {msg.role === 'agent' && (
                        <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                          <Bot className="w-4 h-4 text-emerald-600" />
                        </div>
                      )}
                      <div
                        className={`px-3 py-2 rounded-lg max-w-[80%] ${
                          msg.role === 'user'
                            ? 'bg-blue-500 text-white'
                            : 'bg-slate-100 text-slate-900'
                        }`}
                      >
                        <p className="text-sm">{msg.message}</p>
                      </div>
                      {msg.role === 'user' && (
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-blue-600" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="p-4 border-t border-slate-200">
                  <div className="flex gap-2">
                    <input
                      ref={chatInputRef}
                      type="text"
                      value={chatQuery}
                      onChange={(e) => setChatQuery(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleChatSubmit()}
                      placeholder="Ask about business laws or KPIs..."
                      className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                    <button
                      onClick={handleChatSubmit}
                      className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors"
                    >
                      <Search className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 bg-white border border-slate-200 rounded-lg shadow-md p-4">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5 text-slate-600" />
            <h3 className="font-bold text-slate-900">Event Log (BEv)</h3>
            <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
              {eventLog.length}
            </span>
          </div>
          <div className="space-y-1 max-h-48 overflow-y-auto">
            {eventLog.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-4">No events yet</p>
            ) : (
              eventLog.map((ev, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-2 bg-slate-50 rounded text-xs font-mono"
                >
                  <span className="text-slate-500">{new Date(ev.timestamp).toLocaleTimeString()}</span>
                  <span className="text-emerald-600 font-bold">{ev.event}</span>
                  <span className="text-slate-600">{ev.activity_id}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {auditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-slate-600" />
                <h2 className="text-xl font-bold text-slate-900">Audit Trail (BT)</h2>
                <span className="px-2 py-0.5 bg-slate-200 text-slate-600 rounded-full text-xs font-bold">
                  {traceLog.length} records
                </span>
              </div>
              <button
                onClick={() => setAuditModalOpen(false)}
                className="p-2 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-2">
                {traceLog.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-8">No audit records yet</p>
                ) : (
                  traceLog.map((record, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg border ${
                        record.actor === 'human'
                          ? 'bg-blue-50 border-blue-200'
                          : record.actor === 'agent'
                          ? 'bg-purple-50 border-purple-200'
                          : 'bg-amber-50 border-amber-200'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {record.actor === 'human' ? (
                            <User className="w-4 h-4 text-blue-600" />
                          ) : record.actor === 'agent' ? (
                            <Bot className="w-4 h-4 text-purple-600" />
                          ) : (
                            <Shield className="w-4 h-4 text-amber-600" />
                          )}
                          <span className="text-xs font-bold text-slate-700">{record.action}</span>
                        </div>
                        <span className="text-xs text-slate-500">
                          {new Date(record.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 space-y-1">
                        <div>
                          <span className="font-semibold">Activity:</span> {record.activity_id}
                        </div>
                        <div>
                          <span className="font-semibold">Details:</span>{' '}
                          {JSON.stringify(record.details)}
                        </div>
                        {record.gating && (
                          <div className="mt-2 p-2 bg-red-100 border border-red-200 rounded">
                            <span className="font-semibold text-red-700">Gating:</span>{' '}
                            <span className="text-red-600">{record.gating}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PlaceholderView({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="min-h-screen bg-background-primary flex items-center justify-center">
      <div className="text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Activity className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
        <p className="text-lg text-gray-600 mb-8">{subtitle}</p>
        <div className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl shadow-card">
          <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-gray-700">Coming Soon</span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [currentView, setCurrentView] = useState<
    'swimlane' | 'kpi' | 'audit' |
    'ip-events' | 'ip-medication' | 'ip-vitals' | 'ip-assessment' | 'ip-handoff' | 'ip-discharge' | 'ip-safety' | 'ip-tasks' | 'ip-labs' |
    'op-workflow' | 'op-kpi' | 'op-audit' | 'op-bl' | 'op-agent-creator' | 'op-events' | 'op-appointment' | 'op-triage' | 'op-provider' | 'op-medication' | 'op-education' | 'op-chronic' |
    'or-workflow' | 'or-audit' | 'or-simulator' | 'or-dh-assistant' | 'or-events' | 'or-preop' | 'or-timeout' | 'or-count' | 'or-anesthesia' | 'or-intraop' | 'or-postop' | 'or-schedule' | 'or-implant' |
    'er-workflow' | 'er-kpi' | 'er-audit' | 'er-meaning' | 'er-entities' | 'er-events' | 'er-triage' | 'er-sepsis' | 'er-stroke' | 'er-trauma' | 'er-fast-track' | 'er-psych' | 'er-resus' | 'er-disposition' | 'er-transport'
  >('swimlane');
  const [currentModule, setCurrentModule] = useState<'ip' | 'op' | 'or' | 'er' | 'monitoring'>('ip');

  const renderContent = () => {
    if (currentModule === 'ip') {
      if (currentView === 'swimlane') {
        return <SwimlaneView />;
      } else if (currentView === 'kpi') {
        return <KPIDashboard />;
      } else if (currentView === 'audit') {
        return <AuditConsole />;
      } else if (currentView === 'ip-events') {
        return <IPEventStream />;
      } else if (currentView === 'ip-medication') {
        return <IPMedicationManagement />;
      } else if (currentView === 'ip-vitals') {
        return <IPVitalSignsHub />;
      } else if (currentView === 'ip-assessment') {
        return <IPPatientAssessment />;
      } else if (currentView === 'ip-handoff') {
        return <IPHandoffAssistant />;
      } else if (currentView === 'ip-discharge') {
        return <IPDischargePlanning />;
      } else if (currentView === 'ip-safety') {
        return <IPSafetyPrevention />;
      } else if (currentView === 'ip-tasks') {
        return <IPTaskManager />;
      } else if (currentView === 'ip-labs') {
        return <IPLabDiagnostics />;
      }
      return <SwimlaneView />;
    } else if (currentModule === 'op') {
      if (currentView === 'op-workflow') {
        return <OutPatientView />;
      } else if (currentView === 'op-kpi') {
        return <OutPatientKPI />;
      } else if (currentView === 'op-audit') {
        return <OutPatientAudit />;
      } else if (currentView === 'op-bl') {
        return <OutPatientBusinessLaw />;
      } else if (currentView === 'op-agent-creator') {
        return <OutPatientAgentCreator />;
      } else if (currentView === 'op-events') {
        return <OPEventStream />;
      } else if (currentView === 'op-appointment') {
        return <OPAppointmentFlow />;
      } else if (currentView === 'op-triage') {
        return <OPTriageVitals />;
      } else if (currentView === 'op-provider') {
        return <OPProviderAssistant />;
      } else if (currentView === 'op-medication') {
        return <OPMedicationScripts />;
      } else if (currentView === 'op-education') {
        return <OPPatientEducation />;
      } else if (currentView === 'op-chronic') {
        return <OPChronicCareManager />;
      }
      return <OutPatientView />;
    } else if (currentModule === 'or') {
      if (currentView === 'or-workflow') {
        return <OperatingRoomWorkflow />;
      } else if (currentView === 'or-audit') {
        return <ORBTConsole />;
      } else if (currentView === 'or-simulator') {
        return <OREventSimulator />;
      } else if (currentView === 'or-dh-assistant') {
        return <DHAssistantEngine />;
      } else if (currentView === 'or-events') {
        return <OREventStream />;
      } else if (currentView === 'or-preop') {
        return <ORPreOpChecklist />;
      } else if (currentView === 'or-timeout') {
        return <ORTimeOutProtocol />;
      } else if (currentView === 'or-count') {
        return <ORSurgicalCountManager />;
      } else if (currentView === 'or-anesthesia') {
        return <ORAnesthesiaMonitor />;
      } else if (currentView === 'or-intraop') {
        return <ORIntraOpDocumentation />;
      } else if (currentView === 'or-postop') {
        return <ORPostOpTransfer />;
      } else if (currentView === 'or-schedule') {
        return <ORSchedulingBoard />;
      } else if (currentView === 'or-implant') {
        return <ORImplantTracker />;
      }
      return <OperatingRoomWorkflow />;
    } else if (currentModule === 'er') {
      if (currentView === 'er-workflow') {
        return <EDNurseWorkflow />;
      } else if (currentView === 'er-kpi') {
        return <EDQualityDashboard />;
      } else if (currentView === 'er-audit') {
        return <EDAuditConsole />;
      } else if (currentView === 'er-meaning') {
        return <EDMeaningLayer />;
      } else if (currentView === 'er-entities') {
        return <EDEntityView />;
      } else if (currentView === 'er-events') {
        return <EDEventStream />;
      } else if (currentView === 'er-triage') {
        return <EDTriageCommandCenter />;
      } else if (currentView === 'er-sepsis') {
        return <EDSepsisDeterioration />;
      } else if (currentView === 'er-med-stat') {
        return <EDMedicationSTAT />;
      } else if (currentView === 'er-procedures') {
        return <EDProceduresInterventions />;
      } else if (currentView === 'er-disposition') {
        return <EDDispositionManager />;
      } else if (currentView === 'er-trauma') {
        return <EDTraumaResuscitation />;
      } else if (currentView === 'er-bed-board') {
        return <EDBedBoard />;
      }
      return <EDNurseWorkflow />;
    } else if (currentModule === 'monitoring') {
      return <AgentMonitoring />;
    }
    return null;
  };

  return (
    <div className="flex min-h-screen bg-background-primary">
      <Navigation
        currentView={currentView}
        currentModule={currentModule}
        onViewChange={setCurrentView}
        onModuleChange={setCurrentModule}
      />

      <div className="flex-1 ml-64">
        <Suspense fallback={
          <div className="min-h-screen bg-background-primary flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-sm text-gray-600">Loading...</p>
            </div>
          </div>
        }>
          {renderContent()}
        </Suspense>
      </div>
    </div>
  );
}
