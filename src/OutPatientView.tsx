import React, { useState } from 'react';
import {
  User,
  Bot,
  CheckCircle2,
  AlertTriangle,
  Shield,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Bell,
  Settings,
  Stethoscope,
  MessageSquare,
  TrendingUp,
} from 'lucide-react';

type StepStatus = 'not_started' | 'in_progress' | 'completed' | 'blocked';

interface WorkflowStep {
  id: string;
  label: string;
  subtitle: string;
  nurse: string;
  agent: string;
  agentNames: string[];
  agentDesc: string;
  events: string[];
  bl: string[];
  status: StepStatus;
  blLabel?: string;
}

interface BusinessLaw {
  id: string;
  label: string;
}

const businessLaws: Record<string, BusinessLaw> = {
  'BL.id.verification': { id: 'BL.id.verification', label: 'ID Verification' },
  'BL.vitals.protocol': { id: 'BL.vitals.protocol', label: 'Vitals frequency by' },
  'BL.doc.completeness': { id: 'BL.doc.completeness', label: 'Documentation complete' },
  'BL.med.safety': { id: 'BL.med.safety', label: 'Med safety check' },
  'BL.asepsis': { id: 'BL.asepsis', label: 'Aseptic technique' },
  'BL.discharge.criteria': { id: 'BL.discharge.criteria', label: 'Discharge criteria' },
};

const initialSteps: WorkflowStep[] = [
  {
    id: 'OP-REG-01',
    label: 'Verify patient identity and check eligibility',
    subtitle: 'ID check, registration',
    nurse: 'Verify ID, apply patient wristband',
    agent: 'Fetch EMR history & insurance eligibility',
    agentNames: ['RegistryGuard', 'EligibilityCheck'],
    agentDesc: 'Patient verification; EMR fetch & eligibility validation',
    events: ['Patient Arrival'],
    bl: ['BL.id.verification'],
    status: 'not_started',
  },
  {
    id: 'OP-TRI-02',
    label: 'Record baseline vitals and triage assessment',
    subtitle: 'Vitals, triage',
    nurse: 'Perform full vitals assessment',
    agent: 'Auto-ingest vitals, calculate EWS',
    agentNames: ['VitalGuard', 'TriageAI'],
    agentDesc: 'Vitals ingestion; EWS calculation & risk flagging',
    events: ['Vitals Taken'],
    bl: ['BL.vitals.protocol'],
    status: 'blocked',
    blLabel: 'Vitals frequency by',
  },
  {
    id: 'OP-DOC-03',
    label: 'Document chief complaint and patient history',
    subtitle: 'Chief complaint',
    nurse: 'Document chief complaint and history',
    agent: 'Suggest SNOMED codes, summarize text',
    agentNames: ['DocAssist', 'CodeSuggest'],
    agentDesc: 'SNOMED coding assistance; clinical text summarization',
    events: ['Complaint Entered'],
    bl: ['BL.doc.completeness'],
    status: 'not_started',
  },
  {
    id: 'OP-ORD-04',
    label: 'Administer medications and execute treatment orders',
    subtitle: 'Medications, treatments',
    nurse: 'Administer medications and treatments',
    agent: 'Order tracking, med safety checks',
    agentNames: ['MedGuard', 'OrderTrack'],
    agentDesc: 'Medication safety validation; allergy & interaction checks',
    events: ['Order Issued'],
    bl: ['BL.med.safety'],
    status: 'not_started',
  },
  {
    id: 'OP-PROC-05',
    label: 'Perform minor procedure with sterile technique',
    subtitle: 'Procedures',
    nurse: 'Perform procedure with aseptic technique',
    agent: 'Protocol guidance, checklist enforcement',
    agentNames: ['ProcedureGuide', 'AsepsisCheck'],
    agentDesc: 'Procedure protocol guidance; aseptic checklist validation',
    events: ['Procedure Done'],
    bl: ['BL.asepsis'],
    status: 'not_started',
  },
  {
    id: 'OP-EDU-06',
    label: 'Provide patient education and confirm understanding',
    subtitle: 'Education',
    nurse: 'Deliver education, confirm understanding',
    agent: 'Generate personalized education materials',
    agentNames: ['EducateAI', 'MaterialGen'],
    agentDesc: 'Patient-specific education generation; comprehension validation',
    events: ['Education Provided'],
    bl: ['BL.doc.completeness'],
    status: 'not_started',
  },
  {
    id: 'OP-DSC-07',
    label: 'Complete discharge and schedule follow-up appointment',
    subtitle: 'Discharge, follow-up',
    nurse: 'Verify discharge criteria, schedule follow-up',
    agent: 'Generate discharge summary, check criteria',
    agentNames: ['DischargeAI', 'CriteriaCheck'],
    agentDesc: 'Discharge readiness validation; summary & instructions generation',
    events: ['Discharge Initiated'],
    bl: ['BL.discharge.criteria'],
    status: 'not_started',
  },
];

function TaskCard({ step, onComplete, onAgentAction }: { step: WorkflowStep; onComplete: () => void; onAgentAction: () => void }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden mb-4">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-mono text-gray-400">{step.id}</span>
              {step.status === 'blocked' && (
                <div className="flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-700 rounded-md text-xs font-medium">
                  <AlertTriangle className="w-3 h-3" />
                  Blocked
                </div>
              )}
            </div>
            <h3 className="text-base font-semibold text-gray-900 mb-1">{step.label}</h3>
            <p className="text-sm text-gray-500">{step.subtitle}</p>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {expanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>
        </div>

        {step.blLabel && (
          <div className="mb-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 border border-blue-200 rounded-md text-xs text-blue-700">
              <Shield className="w-3 h-3" />
              {step.blLabel}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-primary-500 rounded-lg flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-900">Nurse Action</span>
            </div>

            <button
              onClick={onComplete}
              disabled={step.status === 'completed' || step.status === 'blocked'}
              className={`w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                step.status === 'completed'
                  ? 'bg-gray-50 text-gray-400 cursor-not-allowed'
                  : step.status === 'blocked'
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-primary-500 hover:bg-primary-600 text-white'
              }`}
            >
              {step.status === 'completed' ? 'Completed' : 'Complete Task'}
            </button>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-primary-500 rounded-lg flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-900">AI Agent</span>
            </div>

            <div className="p-3 bg-gray-50 rounded-lg mb-2">
              <div className="text-xs font-semibold text-primary-600 mb-0.5">
                {step.agentNames.join(', ')}
              </div>
              <div className="text-xs text-gray-600">{step.agentDesc}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProcessDivider({ label }: { label: string }) {
  return (
    <div className="relative flex items-center justify-center my-6">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-gray-200"></div>
      </div>
      <div className="relative flex items-center gap-2 px-4 bg-[#f8f9fb]">
        <div className="w-2 h-2 rounded-full bg-primary-500"></div>
        <span className="text-sm font-medium text-gray-700">{label}</span>
      </div>
    </div>
  );
}

export default function OutPatientView() {
  const [steps, setSteps] = useState(initialSteps);
  const [selectedWard] = useState('Clinic A');
  const [selectedShift] = useState('Day Shift');

  const handleComplete = (stepId: string) => {
    setSteps(steps.map(s => s.id === stepId ? { ...s, status: 'completed' as StepStatus } : s));
  };

  const handleAgentAction = (stepId: string) => {
    setSteps(steps.map(s => s.id === stepId ? { ...s, status: 'completed' as StepStatus } : s));
  };

  const stats = [
    { label: 'AUDIT TRAIL COMPLIANCE', value: '0', change: '+0% this week', color: 'text-teal-600' },
    { label: 'VITALS COMPLIANCE', value: '0', change: '+0% this week', color: 'text-teal-600' },
    { label: 'MED ACCURACY', value: '0', change: '+0% this week', color: 'text-teal-600' },
    { label: 'PLAN-TASK SYNC', value: '0', change: '+0% this week', color: 'text-teal-600' },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Patient Care Workflow</h1>
                <p className="text-sm text-gray-500">Out-Patient task orchestration</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Ask Agent
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm font-medium rounded-md">
              {selectedWard}
            </div>
            <div className="px-3 py-1.5 bg-teal-50 text-teal-700 text-sm font-medium rounded-md">
              {selectedShift}
            </div>
          </div>
        </div>
      </header>

      <div className="px-6 py-6">
        <div className="grid grid-cols-4 gap-4 mb-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
              <div className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
                {stat.label}
              </div>
              <div className="flex items-end justify-between">
                <div className="text-4xl font-bold text-gray-900">{stat.value}</div>
                <div className="w-8 h-8 flex items-center justify-center">
                  <TrendingUp className={`w-full h-full ${stat.color}`} />
                </div>
              </div>
              <div className={`text-xs font-medium ${stat.color} mt-2`}>{stat.change}</div>
            </div>
          ))}
        </div>

        <div className="max-w-[1400px]">
          <ProcessDivider label="Registration & Triage" />
          <TaskCard step={steps[0]} onComplete={() => handleComplete(steps[0].id)} onAgentAction={() => handleAgentAction(steps[0].id)} />
          <TaskCard step={steps[1]} onComplete={() => handleComplete(steps[1].id)} onAgentAction={() => handleAgentAction(steps[1].id)} />

          <ProcessDivider label="Clinical Assessment & Documentation" />
          <TaskCard step={steps[2]} onComplete={() => handleComplete(steps[2].id)} onAgentAction={() => handleAgentAction(steps[2].id)} />

          <ProcessDivider label="Treatment & Procedures" />
          <TaskCard step={steps[3]} onComplete={() => handleComplete(steps[3].id)} onAgentAction={() => handleAgentAction(steps[3].id)} />
          <TaskCard step={steps[4]} onComplete={() => handleComplete(steps[4].id)} onAgentAction={() => handleAgentAction(steps[4].id)} />

          <ProcessDivider label="Education & Discharge" />
          <TaskCard step={steps[5]} onComplete={() => handleComplete(steps[5].id)} onAgentAction={() => handleAgentAction(steps[5].id)} />
          <TaskCard step={steps[6]} onComplete={() => handleComplete(steps[6].id)} onAgentAction={() => handleAgentAction(steps[6].id)} />
        </div>
      </div>
    </div>
  );
}
