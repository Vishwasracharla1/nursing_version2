import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  User,
  Bot,
  Shield,
  FileText,
  Heart,
  Pill,
  Syringe,
  FlaskConical,
  XRay,
  ClipboardCheck,
  BusFront,
  ChevronDown,
  ChevronRight,
  Camera,
  Mic,
  FileCheck,
  Users,
  Bell,
  TrendingUp,
  Zap,
} from 'lucide-react';

type PhaseType = 'Arrival' | 'Triage' | 'Assessment' | 'Orders' | 'Treatment' | 'Disposition';
type EventType = 'arrival' | 'triage_complete' | 'clinical_assessment' | 'orders_initiated' | 'intervention_done' | 'disposition_complete';
type StepStatus = 'pending' | 'oh_complete' | 'dh_complete' | 'complete';

interface EDStep {
  id: string;
  phase: PhaseType;
  step: string;
  OH: string;
  DH: string;
  BL: string[];
  event: EventType;
  output: string;
  status: StepStatus;
  expanded?: boolean;
  oh_checklist?: ChecklistItem[];
  dh_tasks?: DHTask[];
  evidence?: Evidence[];
}

interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
}

interface DHTask {
  id: string;
  label: string;
  status: 'pending' | 'running' | 'complete';
}

interface Evidence {
  type: 'photo' | 'voice' | 'scan' | 'witness';
  label: string;
  captured: boolean;
}

interface TriageAlert {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: number;
}

const initialSteps: EDStep[] = [
  {
    id: 'step-001',
    phase: 'Arrival',
    step: 'Patient arrival & triage ID generation',
    OH: 'Visual check, priority recognition, initial complaint capture',
    DH: 'Auto-create encounter, pull previous EMR, allergy alert',
    BL: ['ID match', 'Allergy check'],
    event: 'arrival',
    output: 'Encounter record, acuity pending',
    status: 'pending',
    oh_checklist: [
      { id: 'oh-1', label: 'Visual assessment performed', completed: false },
      { id: 'oh-2', label: 'Chief complaint documented', completed: false },
      { id: 'oh-3', label: 'Priority level noted', completed: false },
    ],
    dh_tasks: [
      { id: 'dh-1', label: 'Create encounter record', status: 'pending' },
      { id: 'dh-2', label: 'Retrieve previous EMR data', status: 'pending' },
      { id: 'dh-3', label: 'Flag known allergies', status: 'pending' },
    ],
    evidence: [
      { type: 'scan', label: 'Patient wristband', captured: false },
      { type: 'witness', label: 'Nurse signature', captured: false },
    ],
  },
  {
    id: 'step-002',
    phase: 'Triage',
    step: 'Vitals + ESI',
    OH: 'Vitals, pain scale, quick neuro, airway/breathing',
    DH: 'Auto-EWS, ESI suggestion, sepsis screen',
    BL: ['Mandatory vitals', 'Sepsis early warning'],
    event: 'triage_complete',
    output: 'ESI level assigned',
    status: 'pending',
    oh_checklist: [
      { id: 'oh-4', label: 'Blood pressure measured', completed: false },
      { id: 'oh-5', label: 'Heart rate recorded', completed: false },
      { id: 'oh-6', label: 'Temperature checked', completed: false },
      { id: 'oh-7', label: 'Pain scale documented', completed: false },
      { id: 'oh-8', label: 'Airway assessment done', completed: false },
    ],
    dh_tasks: [
      { id: 'dh-4', label: 'Calculate Early Warning Score', status: 'pending' },
      { id: 'dh-5', label: 'Suggest ESI level', status: 'pending' },
      { id: 'dh-6', label: 'Run sepsis screening', status: 'pending' },
    ],
    evidence: [
      { type: 'scan', label: 'Vitals monitor screenshot', captured: false },
      { type: 'voice', label: 'Pain scale recording', captured: false },
    ],
  },
  {
    id: 'step-003',
    phase: 'Assessment',
    step: 'Focused exam + documentation',
    OH: 'Primary survey (ABCD), secondary as time allows',
    DH: 'Auto-chart vitals, checklist prompts, risk flags',
    BL: ['Time-to-provider', 'Trauma ABCDE'],
    event: 'clinical_assessment',
    output: 'Assessment note, risk flags',
    status: 'pending',
    oh_checklist: [
      { id: 'oh-9', label: 'Airway patency confirmed', completed: false },
      { id: 'oh-10', label: 'Breathing assessed', completed: false },
      { id: 'oh-11', label: 'Circulation checked', completed: false },
      { id: 'oh-12', label: 'Disability/Neuro evaluated', completed: false },
    ],
    dh_tasks: [
      { id: 'dh-7', label: 'Auto-populate vitals in chart', status: 'pending' },
      { id: 'dh-8', label: 'Display ABCDE checklist', status: 'pending' },
      { id: 'dh-9', label: 'Flag deterioration risks', status: 'pending' },
    ],
    evidence: [
      { type: 'photo', label: 'Injury documentation', captured: false },
      { type: 'witness', label: 'Provider co-signature', captured: false },
    ],
  },
  {
    id: 'step-004',
    phase: 'Orders',
    step: 'Labs/Imaging/Medications',
    OH: 'Safety verify, initiate meds/labs',
    DH: 'Order set suggestions, BCMA prep, timer-based reminders',
    BL: ['Medication safety', 'Radiology contrast check'],
    event: 'orders_initiated',
    output: 'Orders executed',
    status: 'pending',
    oh_checklist: [
      { id: 'oh-13', label: 'Orders reviewed for accuracy', completed: false },
      { id: 'oh-14', label: 'Allergy check performed', completed: false },
      { id: 'oh-15', label: 'Lab specimens collected', completed: false },
      { id: 'oh-16', label: 'Medications prepared', completed: false },
    ],
    dh_tasks: [
      { id: 'dh-10', label: 'Suggest protocol order sets', status: 'pending' },
      { id: 'dh-11', label: 'Prep BCMA scanning', status: 'pending' },
      { id: 'dh-12', label: 'Set medication timers', status: 'pending' },
    ],
    evidence: [
      { type: 'scan', label: 'Medication barcode', captured: false },
      { type: 'scan', label: 'Lab specimen labels', captured: false },
    ],
  },
  {
    id: 'step-005',
    phase: 'Treatment',
    step: 'Administer treatments + monitor',
    OH: 'Meds, IV, airway support, reassess',
    DH: 'Dose calc, auto doc, alert if vitals deteriorate',
    BL: ['2 RN high-risk meds', 'Reassess frequency'],
    event: 'intervention_done',
    output: 'Stabilization progress',
    status: 'pending',
    oh_checklist: [
      { id: 'oh-17', label: 'Medication administered', completed: false },
      { id: 'oh-18', label: 'IV access established', completed: false },
      { id: 'oh-19', label: 'Patient reassessed', completed: false },
      { id: 'oh-20', label: 'Response documented', completed: false },
    ],
    dh_tasks: [
      { id: 'dh-13', label: 'Calculate dosages', status: 'pending' },
      { id: 'dh-14', label: 'Auto-document administration', status: 'pending' },
      { id: 'dh-15', label: 'Monitor vital trends', status: 'pending' },
    ],
    evidence: [
      { type: 'witness', label: 'Second RN verification', captured: false },
      { type: 'scan', label: 'Post-treatment vitals', captured: false },
    ],
  },
  {
    id: 'step-006',
    phase: 'Disposition',
    step: 'Admit/Discharge/Transfer',
    OH: 'Handoff, patient education',
    DH: 'Discharge packet, ISBAR template, bed mgmt',
    BL: ['ISBAR mandatory', 'Return precautions'],
    event: 'disposition_complete',
    output: 'Case closed or transitioned',
    status: 'pending',
    oh_checklist: [
      { id: 'oh-21', label: 'Disposition plan confirmed', completed: false },
      { id: 'oh-22', label: 'ISBAR handoff completed', completed: false },
      { id: 'oh-23', label: 'Patient education provided', completed: false },
      { id: 'oh-24', label: 'Discharge instructions given', completed: false },
    ],
    dh_tasks: [
      { id: 'dh-16', label: 'Generate discharge packet', status: 'pending' },
      { id: 'dh-17', label: 'Create ISBAR template', status: 'pending' },
      { id: 'dh-18', label: 'Check bed availability', status: 'pending' },
    ],
    evidence: [
      { type: 'witness', label: 'Receiving nurse signature', captured: false },
      { type: 'scan', label: 'Patient education materials', captured: false },
    ],
  },
];

const sampleAlerts: TriageAlert[] = [
  {
    id: 'alert-001',
    severity: 'critical',
    message: 'Sepsis alert: Temp 39.2°C + HR 115 + elevated lactate',
    timestamp: Date.now() - 120000,
  },
  {
    id: 'alert-002',
    severity: 'warning',
    message: 'Early Warning Score: 6 (reassess in 15 min)',
    timestamp: Date.now() - 60000,
  },
];

export default function EDNurseWorkflow() {
  const [steps, setSteps] = useState<EDStep[]>(initialSteps);
  const [alerts, setAlerts] = useState<TriageAlert[]>(sampleAlerts);
  const [selectedPatient] = useState('John Doe - ESI 2');

  const toggleExpand = (stepId: string) => {
    setSteps(steps.map(s =>
      s.id === stepId ? { ...s, expanded: !s.expanded } : s
    ));
  };

  const completeOH = (stepId: string) => {
    setSteps(steps.map(s => {
      if (s.id === stepId) {
        const allOHComplete = s.oh_checklist?.every(item => item.completed) || false;
        return {
          ...s,
          status: allOHComplete && s.status !== 'complete'
            ? (s.status === 'dh_complete' ? 'complete' : 'oh_complete')
            : s.status
        };
      }
      return s;
    }));
  };

  const runDH = (stepId: string) => {
    setSteps(steps.map(s => {
      if (s.id === stepId) {
        const updatedTasks = s.dh_tasks?.map(task => ({ ...task, status: 'complete' as const }));
        return {
          ...s,
          dh_tasks: updatedTasks,
          status: s.status === 'oh_complete' ? 'complete' : 'dh_complete'
        };
      }
      return s;
    }));
  };

  const toggleChecklistItem = (stepId: string, itemId: string) => {
    setSteps(steps.map(s => {
      if (s.id === stepId && s.oh_checklist) {
        return {
          ...s,
          oh_checklist: s.oh_checklist.map(item =>
            item.id === itemId ? { ...item, completed: !item.completed } : item
          )
        };
      }
      return s;
    }));
  };

  const captureEvidence = (stepId: string, evidenceType: string) => {
    setSteps(steps.map(s => {
      if (s.id === stepId && s.evidence) {
        return {
          ...s,
          evidence: s.evidence.map(ev =>
            ev.type === evidenceType ? { ...ev, captured: true } : ev
          )
        };
      }
      return s;
    }));
  };

  const getPhaseIcon = (phase: PhaseType) => {
    switch (phase) {
      case 'Arrival': return Users;
      case 'Triage': return Activity;
      case 'Assessment': return ClipboardCheck;
      case 'Orders': return FileText;
      case 'Treatment': return Syringe;
      case 'Disposition': return BusFront;
      default: return Activity;
    }
  };

  const getStatusColor = (status: StepStatus) => {
    switch (status) {
      case 'complete': return 'bg-green-50 border-green-300';
      case 'oh_complete': return 'bg-blue-50 border-blue-300';
      case 'dh_complete': return 'bg-purple-50 border-purple-300';
      default: return 'bg-white border-gray-200';
    }
  };

  const getAlertColor = (severity: TriageAlert['severity']) => {
    switch (severity) {
      case 'critical': return 'bg-red-50 border-red-300 text-red-700';
      case 'warning': return 'bg-amber-50 border-amber-300 text-amber-700';
      case 'info': return 'bg-blue-50 border-blue-300 text-blue-700';
    }
  };

  const phases: PhaseType[] = ['Arrival', 'Triage', 'Assessment', 'Orders', 'Treatment', 'Disposition'];

  const sendToAudit = () => {
    alert('ED workflow events sent to Audit Console for BT chain creation.');
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">ED Patient Flow — OH + DH Co-pilot</h1>
                <p className="text-sm text-gray-500">Emergency Department Nurse Workflow</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 bg-white border border-gray-300 rounded-lg">
                <div className="text-xs text-gray-500">Current Patient</div>
                <div className="text-sm font-semibold text-gray-900">{selectedPatient}</div>
              </div>
            </div>
          </div>

          {/* Alerts Bar */}
          {alerts.length > 0 && (
            <div className="mt-4 space-y-2">
              {alerts.map(alert => (
                <div
                  key={alert.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border ${getAlertColor(alert.severity)}`}
                >
                  <Bell className="w-5 h-5 flex-shrink-0 animate-pulse" />
                  <div className="flex-1">
                    <span className="text-sm font-semibold">{alert.message}</span>
                  </div>
                  <span className="text-xs opacity-75">
                    {Math.floor((Date.now() - alert.timestamp) / 60000)} min ago
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="p-6">
        {/* Phase Headers */}
        <div className="grid grid-cols-6 gap-4 mb-6">
          {phases.map(phase => {
            const Icon = getPhaseIcon(phase);
            return (
              <div key={phase} className="text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm">
                  <Icon className="w-5 h-5 text-gray-700" />
                  <span className="text-sm font-semibold text-gray-900">{phase}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Swimlanes */}
        <div className="space-y-6">
          {phases.map(phase => {
            const phaseSteps = steps.filter(s => s.phase === phase);

            return (
              <div key={phase} className="grid grid-cols-6 gap-4">
                {phaseSteps.map(step => (
                  <div key={step.id} className="col-span-6">
                    {/* Main Card */}
                    <div className={`rounded-xl border-2 shadow-sm transition-all ${getStatusColor(step.status)}`}>
                      <div className="p-5">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-base font-semibold text-gray-900 mb-2">{step.step}</h3>
                            <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                              <Clock className="w-3 h-3" />
                              <span className="font-mono">{step.event}</span>
                            </div>
                          </div>
                          <button
                            onClick={() => toggleExpand(step.id)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            {step.expanded ? (
                              <ChevronDown className="w-5 h-5 text-gray-600" />
                            ) : (
                              <ChevronRight className="w-5 h-5 text-gray-600" />
                            )}
                          </button>
                        </div>

                        {/* Swimlane Layout */}
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          {/* OH Lane */}
                          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                            <div className="flex items-center gap-2 mb-3">
                              <User className="w-5 h-5 text-blue-600" />
                              <span className="text-sm font-semibold text-blue-900">Organic Nurse (OH)</span>
                            </div>
                            <p className="text-sm text-gray-700 mb-3">{step.OH}</p>
                            <button
                              onClick={() => completeOH(step.id)}
                              disabled={step.status === 'oh_complete' || step.status === 'complete'}
                              className={`w-full px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                                step.status === 'oh_complete' || step.status === 'complete'
                                  ? 'bg-blue-200 text-blue-700 cursor-not-allowed'
                                  : 'bg-blue-500 hover:bg-blue-600 text-white'
                              }`}
                            >
                              {step.status === 'oh_complete' || step.status === 'complete' ? (
                                <span className="flex items-center justify-center gap-2">
                                  <CheckCircle2 className="w-4 h-4" />
                                  OH Complete
                                </span>
                              ) : (
                                'Complete OH'
                              )}
                            </button>
                          </div>

                          {/* DH Lane */}
                          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                            <div className="flex items-center gap-2 mb-3">
                              <Bot className="w-5 h-5 text-purple-600" />
                              <span className="text-sm font-semibold text-purple-900">AI Agent (DH)</span>
                            </div>
                            <p className="text-sm text-gray-700 mb-3">{step.DH}</p>
                            <button
                              onClick={() => runDH(step.id)}
                              disabled={step.status === 'dh_complete' || step.status === 'complete'}
                              className={`w-full px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                                step.status === 'dh_complete' || step.status === 'complete'
                                  ? 'bg-purple-200 text-purple-700 cursor-not-allowed'
                                  : 'bg-purple-500 hover:bg-purple-600 text-white'
                              }`}
                            >
                              {step.status === 'dh_complete' || step.status === 'complete' ? (
                                <span className="flex items-center justify-center gap-2">
                                  <CheckCircle2 className="w-4 h-4" />
                                  DH Complete
                                </span>
                              ) : (
                                'Run DH'
                              )}
                            </button>
                          </div>
                        </div>

                        {/* BL Rules */}
                        <div className="flex items-center gap-2 flex-wrap mb-4">
                          <Shield className="w-4 h-4 text-gray-600" />
                          <span className="text-xs font-medium text-gray-600">BL Rules:</span>
                          {step.BL.map((rule, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-md"
                            >
                              {rule}
                            </span>
                          ))}
                        </div>

                        {/* Output */}
                        <div className="flex items-center gap-2 text-sm">
                          <TrendingUp className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-600">Output:</span>
                          <span className="font-medium text-gray-900">{step.output}</span>
                        </div>

                        {/* Expanded Content */}
                        {step.expanded && (
                          <div className="mt-6 pt-6 border-t border-gray-300">
                            <div className="grid grid-cols-3 gap-6">
                              {/* OH Checklist */}
                              <div>
                                <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                  <User className="w-4 h-4 text-blue-600" />
                                  OH Checklist
                                </h4>
                                <div className="space-y-2">
                                  {step.oh_checklist?.map(item => (
                                    <label
                                      key={item.id}
                                      className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
                                    >
                                      <input
                                        type="checkbox"
                                        checked={item.completed}
                                        onChange={() => toggleChecklistItem(step.id, item.id)}
                                        className="w-4 h-4 text-blue-600 rounded"
                                      />
                                      <span className={`text-sm ${item.completed ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                                        {item.label}
                                      </span>
                                    </label>
                                  ))}
                                </div>
                              </div>

                              {/* DH Tasks */}
                              <div>
                                <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                  <Bot className="w-4 h-4 text-purple-600" />
                                  DH Tasks
                                </h4>
                                <div className="space-y-2">
                                  {step.dh_tasks?.map(task => (
                                    <div
                                      key={task.id}
                                      className={`p-2 rounded-lg border ${
                                        task.status === 'complete'
                                          ? 'bg-green-50 border-green-200'
                                          : task.status === 'running'
                                          ? 'bg-amber-50 border-amber-200'
                                          : 'bg-gray-50 border-gray-200'
                                      }`}
                                    >
                                      <div className="flex items-center gap-2">
                                        {task.status === 'complete' ? (
                                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                                        ) : task.status === 'running' ? (
                                          <Zap className="w-4 h-4 text-amber-600 animate-pulse" />
                                        ) : (
                                          <Clock className="w-4 h-4 text-gray-600" />
                                        )}
                                        <span className={`text-sm ${
                                          task.status === 'complete' ? 'text-gray-600' : 'text-gray-900'
                                        }`}>
                                          {task.label}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Evidence */}
                              <div>
                                <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                  <FileCheck className="w-4 h-4 text-gray-700" />
                                  Required Evidence
                                </h4>
                                <div className="space-y-2">
                                  {step.evidence?.map((ev, idx) => {
                                    const EvidenceIcon =
                                      ev.type === 'photo' ? Camera :
                                      ev.type === 'voice' ? Mic :
                                      ev.type === 'scan' ? FileCheck :
                                      Users;

                                    return (
                                      <button
                                        key={idx}
                                        onClick={() => captureEvidence(step.id, ev.type)}
                                        disabled={ev.captured}
                                        className={`w-full flex items-center gap-2 p-2 rounded-lg border transition-colors ${
                                          ev.captured
                                            ? 'bg-green-50 border-green-200 text-green-700 cursor-not-allowed'
                                            : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-900'
                                        }`}
                                      >
                                        <EvidenceIcon className="w-4 h-4" />
                                        <span className="text-sm flex-1 text-left">{ev.label}</span>
                                        {ev.captured && <CheckCircle2 className="w-4 h-4" />}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 px-6 py-4 sticky bottom-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <span className="text-sm text-gray-600">
                {steps.filter(s => s.status === 'complete').length} of {steps.length} complete
              </span>
            </div>
            <div className="w-px h-6 bg-gray-300" />
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-gray-600">OH Actions</span>
            </div>
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-purple-600" />
              <span className="text-sm text-gray-600">DH Assistance</span>
            </div>
          </div>
          <button
            onClick={sendToAudit}
            className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
          >
            <FileText className="w-4 h-4" />
            Send to Audit Console
          </button>
        </div>
      </footer>
    </div>
  );
}
