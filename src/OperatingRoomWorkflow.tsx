import React, { useState, useEffect } from 'react';
import {
  Scissors,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Shield,
  User,
  Bot,
  Lock,
  Unlock,
  Camera,
  Mic,
  FileText,
  Timer,
  AlertCircle,
  ChevronRight,
  Bell,
  Settings,
  MessageSquare,
  Activity,
  Thermometer,
  Syringe,
  ClipboardList,
  UserCheck,
  ChevronDown,
  ChevronUp,
  Hash,
  Stethoscope,
  Eye,
  Pill,
} from 'lucide-react';

type Phase = 'pre-op' | 'or-prep' | 'time-out' | 'knife-to-skin' | 'intra-op' | 'counts' | 'closure' | 'transfer';

type TaskStatus = 'pending' | 'completed' | 'blocked' | 'risk';

interface Task {
  id: string;
  label: string;
  subtitle?: string;
  required: boolean;
  requiresWitness?: boolean;
  requiresEvidence?: boolean;
  status: TaskStatus;
  completedAt?: number;
  completedBy?: string;
  witnessedBy?: string;
  evidence?: string[];
  notes?: string;
}

interface Timer {
  id: string;
  label: string;
  startTime: number;
  duration: number;
  color: 'blue' | 'amber' | 'red' | 'green';
  critical: boolean;
}

interface Alert {
  id: string;
  type: 'risk' | 'warning' | 'info' | 'critical';
  message: string;
  timestamp: number;
}

interface Count {
  item: string;
  initial: number;
  added: number;
  final: number | null;
  verified: boolean;
  verifiedBy?: string;
}

const phaseConfig = [
  { id: 'pre-op', label: 'Pre-Op', icon: ClipboardList, order: 1 },
  { id: 'or-prep', label: 'OR Prep', icon: Shield, order: 2 },
  { id: 'time-out', label: 'Time-Out', icon: AlertCircle, order: 3 },
  { id: 'knife-to-skin', label: 'Incision', icon: Scissors, order: 4 },
  { id: 'intra-op', label: 'Intra-Op', icon: Activity, order: 5 },
  { id: 'counts', label: 'Counts', icon: Hash, order: 6 },
  { id: 'closure', label: 'Closure', icon: CheckCircle2, order: 7 },
  { id: 'transfer', label: 'Transfer', icon: UserCheck, order: 8 },
];

const initialTasks: Record<Phase, Task[]> = {
  'pre-op': [
    { id: 'pre-01', label: 'Verify patient identity with two identifiers', subtitle: 'Name, DOB, MRN', required: true, requiresWitness: true, status: 'pending' },
    { id: 'pre-02', label: 'Confirm allergy status and apply allergy band', subtitle: 'Document all allergies', required: true, status: 'pending' },
    { id: 'pre-03', label: 'Verify informed consent signed and witnessed', subtitle: 'Procedure-specific consent', required: true, requiresEvidence: true, status: 'pending' },
    { id: 'pre-04', label: 'Confirm surgical site marking by surgeon', subtitle: 'Patient awake marking', required: true, requiresWitness: true, status: 'pending' },
    { id: 'pre-05', label: 'NPO status verification', subtitle: 'Nothing by mouth compliance', required: true, status: 'pending' },
  ],
  'or-prep': [
    { id: 'prep-01', label: 'Sterile field setup and verification', subtitle: 'Sterile indicators checked', required: true, status: 'blocked' },
    { id: 'prep-02', label: 'Equipment check and functionality test', subtitle: 'All devices operational', required: true, status: 'blocked' },
    { id: 'prep-03', label: 'Implants and devices available if needed', subtitle: 'Correct size and type', required: true, status: 'blocked' },
    { id: 'prep-04', label: 'Antibiotic administration within 60 minutes', subtitle: 'Document time and agent', required: true, requiresEvidence: true, status: 'blocked' },
  ],
  'time-out': [
    { id: 'to-01', label: 'All team members introduce themselves and role', subtitle: 'Surgeon, anesthetist, nurses', required: true, status: 'blocked' },
    { id: 'to-02', label: 'Confirm patient identity, site, procedure', subtitle: 'Verbal confirmation by all', required: true, requiresWitness: true, status: 'blocked' },
    { id: 'to-03', label: 'Review critical steps and anticipated duration', subtitle: 'Surgeon briefing', required: true, status: 'blocked' },
    { id: 'to-04', label: 'Antibiotic prophylaxis confirmed', subtitle: 'Given within timeframe', required: true, status: 'blocked' },
    { id: 'to-05', label: 'Imaging studies displayed if required', subtitle: 'Correct patient, correct side', required: false, status: 'blocked' },
    { id: 'to-06', label: 'Equipment concerns addressed', subtitle: 'All team concerns voiced', required: true, status: 'blocked' },
  ],
  'knife-to-skin': [
    { id: 'kts-01', label: 'Time-Out completion verified', subtitle: 'Cannot proceed without', required: true, status: 'blocked' },
    { id: 'kts-02', label: 'Document knife-to-skin time', subtitle: 'Start of procedure', required: true, requiresEvidence: true, status: 'blocked' },
  ],
  'intra-op': [
    { id: 'intra-01', label: 'Monitor vitals continuously', subtitle: 'HR, BP, SpO2, EtCO2', required: true, status: 'blocked' },
    { id: 'intra-02', label: 'Medication administration with barcode scan', subtitle: 'All meds verified', required: true, requiresEvidence: true, status: 'blocked' },
    { id: 'intra-03', label: 'Maintain sterile field integrity', subtitle: 'Monitor for breaches', required: true, status: 'blocked' },
    { id: 'intra-04', label: 'Specimen collection and labeling', subtitle: 'Chain of custody', required: false, requiresEvidence: true, status: 'blocked' },
    { id: 'intra-05', label: 'Document significant events', subtitle: 'Blood loss, complications', required: true, status: 'blocked' },
  ],
  'counts': [
    { id: 'count-01', label: 'Initial instrument count', subtitle: 'Before procedure starts', required: true, requiresWitness: true, status: 'blocked' },
    { id: 'count-02', label: 'Initial sponge count', subtitle: 'Document baseline', required: true, requiresWitness: true, status: 'blocked' },
    { id: 'count-03', label: 'Initial sharp count', subtitle: 'Needles and blades', required: true, requiresWitness: true, status: 'blocked' },
    { id: 'count-04', label: 'Final count verification', subtitle: 'All items accounted for', required: true, requiresWitness: true, status: 'blocked' },
    { id: 'count-05', label: 'Count correct documented', subtitle: 'Dual RN sign-off', required: true, requiresWitness: true, status: 'blocked' },
  ],
  'closure': [
    { id: 'close-01', label: 'Wound irrigation and dressing', subtitle: 'Sterile technique', required: true, status: 'blocked' },
    { id: 'close-02', label: 'Remove all temporary devices', subtitle: 'Drains, catheters verified', required: true, status: 'blocked' },
    { id: 'close-03', label: 'Specimen to pathology confirmed', subtitle: 'Labels match patient', required: false, requiresEvidence: true, status: 'blocked' },
    { id: 'close-04', label: 'Equipment issue check', subtitle: 'Any problems to report', required: true, status: 'blocked' },
  ],
  'transfer': [
    { id: 'trans-01', label: 'Patient stable for transfer', subtitle: 'Vital signs acceptable', required: true, status: 'blocked' },
    { id: 'trans-02', label: 'ISBAR handoff to PACU', subtitle: 'Structured communication', required: true, requiresEvidence: true, status: 'blocked' },
    { id: 'trans-03', label: 'All documentation complete', subtitle: 'Operative note, orders', required: true, status: 'blocked' },
    { id: 'trans-04', label: 'Evidence logs finalized', subtitle: 'Audit trail complete', required: true, status: 'blocked' },
  ],
};

const initialCounts: Count[] = [
  { item: 'Lap Sponges', initial: 10, added: 0, final: null, verified: false },
  { item: '4x4 Sponges', initial: 20, added: 0, final: null, verified: false },
  { item: 'Needles', initial: 8, added: 0, final: null, verified: false },
  { item: 'Blades', initial: 2, added: 0, final: null, verified: false },
  { item: 'Instruments', initial: 24, added: 0, final: null, verified: false },
];

export default function OperatingRoomWorkflow() {
  const [currentPhase, setCurrentPhase] = useState<Phase>('pre-op');
  const [tasks, setTasks] = useState(initialTasks);
  const [timers, setTimers] = useState<Timer[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [counts, setCounts] = useState(initialCounts);
  const [showEvidenceModal, setShowEvidenceModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showAssistPanel, setShowAssistPanel] = useState(false);
  const [whoChecklistOpen, setWhoChecklistOpen] = useState(false);

  const isPhaseUnlocked = (phase: Phase): boolean => {
    const phaseIndex = phaseConfig.findIndex(p => p.id === phase);
    if (phaseIndex === 0) return true;

    const previousPhase = phaseConfig[phaseIndex - 1].id as Phase;
    const previousTasks = tasks[previousPhase];
    return previousTasks.every(task => !task.required || task.status === 'completed');
  };

  const canCompleteTask = (task: Task): boolean => {
    return task.status !== 'blocked';
  };

  const completeTask = (phaseId: Phase, taskId: string) => {
    setTasks(prev => ({
      ...prev,
      [phaseId]: prev[phaseId].map(task =>
        task.id === taskId
          ? { ...task, status: 'completed', completedAt: Date.now(), completedBy: 'Nurse Smith' }
          : task
      ),
    }));

    addAlert({
      id: `alert-${Date.now()}`,
      type: 'info',
      message: `Completed: ${tasks[phaseId].find(t => t.id === taskId)?.label}`,
      timestamp: Date.now(),
    });
  };

  const addAlert = (alert: Alert) => {
    setAlerts(prev => [alert, ...prev].slice(0, 10));
  };

  const startTimer = (label: string, duration: number, critical: boolean) => {
    const timer: Timer = {
      id: `timer-${Date.now()}`,
      label,
      startTime: Date.now(),
      duration,
      color: 'blue',
      critical,
    };
    setTimers(prev => [...prev, timer]);
  };

  const unlockPhase = (phase: Phase) => {
    setTasks(prev => ({
      ...prev,
      [phase]: prev[phase].map(task => ({ ...task, status: 'pending' })),
    }));
  };

  useEffect(() => {
    if (isPhaseUnlocked('or-prep') && tasks['or-prep'][0].status === 'blocked') {
      unlockPhase('or-prep');
    }
  }, [tasks['pre-op']]);

  const getPhaseProgress = (phase: Phase): number => {
    const phaseTasks = tasks[phase];
    const completed = phaseTasks.filter(t => t.status === 'completed').length;
    return phaseTasks.length > 0 ? (completed / phaseTasks.length) * 100 : 0;
  };

  const stats = [
    { label: 'TIME-OUT COMPLIANCE', value: '100%', change: 'All checks complete', color: 'text-teal-600' },
    { label: 'COUNT ACCURACY', value: '0', change: 'Awaiting counts', color: 'text-gray-500' },
    { label: 'ABX TIMING', value: 'On Time', change: 'Within 60 min window', color: 'text-teal-600' },
    { label: 'STERILE BREACHES', value: '0', change: 'No incidents', color: 'text-teal-600' },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <Scissors className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Operating Room Workflow</h1>
                <p className="text-sm text-gray-500">Surgical safety & compliance orchestration</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setWhoChecklistOpen(!whoChecklistOpen)}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                <ClipboardList className="w-4 h-4" />
                WHO Checklist
              </button>
              <button
                onClick={() => setShowAssistPanel(!showAssistPanel)}
                className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
              >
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

          {/* Timeline Progress */}
          <div className="relative">
            <div className="flex items-center justify-between">
              {phaseConfig.map((phase, idx) => {
                const PhaseIcon = phase.icon;
                const isActive = currentPhase === phase.id;
                const isCompleted = getPhaseProgress(phase.id as Phase) === 100;
                const isUnlocked = isPhaseUnlocked(phase.id as Phase);

                return (
                  <div key={phase.id} className="flex-1 relative">
                    <button
                      onClick={() => isUnlocked && setCurrentPhase(phase.id as Phase)}
                      disabled={!isUnlocked}
                      className={`w-full flex flex-col items-center gap-2 ${!isUnlocked ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <div className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                        isCompleted
                          ? 'bg-green-500'
                          : isActive
                          ? 'bg-primary-500'
                          : isUnlocked
                          ? 'bg-gray-300'
                          : 'bg-gray-200'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-white" />
                        ) : !isUnlocked ? (
                          <Lock className="w-5 h-5 text-gray-500" />
                        ) : (
                          <PhaseIcon className="w-5 h-5 text-white" />
                        )}
                      </div>
                      <div className="text-center">
                        <div className={`text-xs font-medium ${isActive ? 'text-primary-600' : 'text-gray-600'}`}>
                          {phase.label}
                        </div>
                        {isUnlocked && (
                          <div className="text-xs text-gray-400">
                            {Math.round(getPhaseProgress(phase.id as Phase))}%
                          </div>
                        )}
                      </div>
                    </button>
                    {idx < phaseConfig.length - 1 && (
                      <div className="absolute top-5 left-1/2 w-full h-0.5 bg-gray-200">
                        <div
                          className="h-full bg-primary-500 transition-all"
                          style={{ width: `${getPhaseProgress(phase.id as Phase)}%` }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-4 gap-4 mb-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
              <div className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
                {stat.label}
              </div>
              <div className="flex items-end justify-between">
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
              </div>
              <div className={`text-xs font-medium ${stat.color} mt-2`}>{stat.change}</div>
            </div>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-3 gap-6">
          {/* Task List */}
          <div className="col-span-2 space-y-4">
            {tasks[currentPhase].map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onComplete={() => completeTask(currentPhase, task.id)}
                onEvidenceClick={() => {
                  setSelectedTask(task);
                  setShowEvidenceModal(true);
                }}
              />
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Active Timers */}
            {timers.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Timer className="w-5 h-5 text-primary-600" />
                  <h3 className="text-sm font-semibold text-gray-900">Active Timers</h3>
                </div>
                <div className="space-y-2">
                  {timers.map(timer => (
                    <TimerWidget key={timer.id} timer={timer} />
                  ))}
                </div>
              </div>
            )}

            {/* Alerts Feed */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <h3 className="text-sm font-semibold text-gray-900">Alert Feed</h3>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {alerts.length === 0 ? (
                  <p className="text-xs text-gray-500 text-center py-4">No alerts</p>
                ) : (
                  alerts.map(alert => (
                    <AlertItem key={alert.id} alert={alert} />
                  ))
                )}
              </div>
            </div>

            {/* Counts Summary */}
            {currentPhase === 'counts' && (
              <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Hash className="w-5 h-5 text-primary-600" />
                  <h3 className="text-sm font-semibold text-gray-900">Surgical Counts</h3>
                </div>
                <div className="space-y-2">
                  {counts.map((count, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                      <span className="text-xs font-medium text-gray-700">{count.item}</span>
                      <span className="text-xs font-bold text-gray-900">{count.initial + count.added}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Evidence Modal */}
      {showEvidenceModal && selectedTask && (
        <EvidenceModal
          task={selectedTask}
          onClose={() => setShowEvidenceModal(false)}
          onSave={(evidence) => {
            setShowEvidenceModal(false);
          }}
        />
      )}

      {/* WHO Checklist Panel */}
      {whoChecklistOpen && (
        <WHOChecklistPanel onClose={() => setWhoChecklistOpen(false)} />
      )}
    </div>
  );
}

function TaskCard({ task, onComplete, onEvidenceClick }: {
  task: Task;
  onComplete: () => void;
  onEvidenceClick: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-mono text-gray-400">{task.id}</span>
              {task.required && (
                <span className="px-2 py-0.5 bg-red-50 text-red-700 rounded-md text-xs font-medium">
                  Required
                </span>
              )}
              {task.status === 'completed' && (
                <span className="px-2 py-0.5 bg-green-50 text-green-700 rounded-md text-xs font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Complete
                </span>
              )}
              {task.status === 'blocked' && (
                <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md text-xs font-medium flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  Locked
                </span>
              )}
            </div>
            <h3 className="text-base font-semibold text-gray-900 mb-1">{task.label}</h3>
            {task.subtitle && <p className="text-sm text-gray-500">{task.subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onComplete}
            disabled={task.status === 'completed' || task.status === 'blocked'}
            className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
              task.status === 'completed'
                ? 'bg-gray-50 text-gray-400 cursor-not-allowed'
                : task.status === 'blocked'
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-primary-500 hover:bg-primary-600 text-white'
            }`}
          >
            {task.status === 'completed' ? 'Completed' : 'Mark Complete'}
          </button>

          {task.requiresEvidence && (
            <button
              onClick={onEvidenceClick}
              className="px-4 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              <Camera className="w-4 h-4" />
              Evidence
            </button>
          )}

          {task.requiresWitness && (
            <button className="px-4 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
              <UserCheck className="w-4 h-4" />
              Witness
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function TimerWidget({ timer }: { timer: Timer }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(Date.now() - timer.startTime);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer.startTime]);

  const minutes = Math.floor(elapsed / 60000);
  const seconds = Math.floor((elapsed % 60000) / 1000);
  const progress = (elapsed / timer.duration) * 100;

  return (
    <div className="p-3 bg-gray-50 rounded-lg">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-gray-700">{timer.label}</span>
        <span className="text-xs font-mono font-bold text-gray-900">
          {minutes}:{seconds.toString().padStart(2, '0')}
        </span>
      </div>
      <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all ${
            progress > 90 ? 'bg-red-500' : progress > 70 ? 'bg-amber-500' : 'bg-primary-500'
          }`}
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
    </div>
  );
}

function AlertItem({ alert }: { alert: Alert }) {
  const icons = {
    critical: AlertCircle,
    risk: AlertTriangle,
    warning: AlertTriangle,
    info: Bell,
  };
  const Icon = icons[alert.type];

  const colors = {
    critical: 'bg-red-50 border-red-200 text-red-800',
    risk: 'bg-amber-50 border-amber-200 text-amber-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-700',
    info: 'bg-blue-50 border-blue-200 text-blue-700',
  };

  return (
    <div className={`p-2 rounded-lg border ${colors[alert.type]}`}>
      <div className="flex items-start gap-2">
        <Icon className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-xs font-medium">{alert.message}</p>
          <p className="text-xs opacity-70 mt-0.5">
            {new Date(alert.timestamp).toLocaleTimeString()}
          </p>
        </div>
      </div>
    </div>
  );
}

function EvidenceModal({ task, onClose, onSave }: {
  task: Task;
  onClose: () => void;
  onSave: (evidence: string[]) => void;
}) {
  const [notes, setNotes] = useState('');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-6">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-gray-900">Capture Evidence</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <span className="text-xl text-gray-500">&times;</span>
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Task</label>
            <p className="text-sm text-gray-900">{task.label}</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <button className="flex flex-col items-center gap-2 p-4 border-2 border-gray-300 border-dashed rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors">
              <Camera className="w-6 h-6 text-gray-400" />
              <span className="text-xs font-medium text-gray-600">Photo</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 border-2 border-gray-300 border-dashed rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors">
              <Mic className="w-6 h-6 text-gray-400" />
              <span className="text-xs font-medium text-gray-600">Voice</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 border-2 border-gray-300 border-dashed rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors">
              <FileText className="w-6 h-6 text-gray-400" />
              <span className="text-xs font-medium text-gray-600">Scan</span>
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
              placeholder="Additional notes or rationale..."
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave([])}
            className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Save Evidence
          </button>
        </div>
      </div>
    </div>
  );
}

function WHOChecklistPanel({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-end z-50">
      <div className="bg-white w-96 h-full shadow-2xl flex flex-col animate-slide-in-right">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-amber-50">
          <div className="flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-amber-600" />
            <h2 className="text-lg font-semibold text-gray-900">WHO Surgical Checklist</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-amber-100 rounded-lg transition-colors">
            <span className="text-xl text-gray-600">&times;</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Before Induction</h3>
            <div className="space-y-2">
              {['Patient confirmed identity', 'Site marked', 'Anesthesia safety check'].map((item, idx) => (
                <label key={idx} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-primary-600 rounded" />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Before Skin Incision</h3>
            <div className="space-y-2">
              {['Team introductions complete', 'Anticipated critical events reviewed', 'Prophylactic antibiotics given'].map((item, idx) => (
                <label key={idx} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-primary-600 rounded" />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Before Patient Leaves OR</h3>
            <div className="space-y-2">
              {['Procedure recorded', 'Counts correct', 'Specimen labeled'].map((item, idx) => (
                <label key={idx} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-primary-600 rounded" />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
