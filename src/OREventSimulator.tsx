import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  FastForward,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Clock,
  User,
  Bot,
  Shield,
  FileText,
  Activity,
  Syringe,
  Timer,
  Scissors,
  Package,
  FlaskConical,
  ClipboardCheck,
  Users,
  BusFront,
  Plus,
  Hash,
  Zap,
} from 'lucide-react';

type EventType =
  | 'patient_arrived_OR'
  | 'antibiotics_due'
  | 'time_out_ready'
  | 'knife_to_skin'
  | 'instrument_added'
  | 'count_required'
  | 'sterile_breach_detected'
  | 'implant_opened'
  | 'specimen_collected'
  | 'closure_start'
  | 'handoff_ready'
  | 'transfer_to_PACU';

type EventStatus = 'pending' | 'active' | 'waiting_confirmation' | 'completed' | 'error';
type SimulationMode = 'stopped' | 'real_time' | 'teach_mode';

interface BLRule {
  id: string;
  description: string;
  severity: 'critical' | 'warning' | 'info';
}

interface DHRecommendation {
  message: string;
  action: string;
  confidence: number;
}

interface BTEntry {
  id: string;
  ts: number;
  event_type: EventType;
  actor: string;
  actor_type: 'OH' | 'DH';
  status: 'pass' | 'fail' | 'override';
  bl_rule?: BLRule;
  evidence: string[];
  hash: string;
  prev_hash: string;
}

interface OREvent {
  id: string;
  type: EventType;
  name: string;
  description: string;
  icon: React.ElementType;
  status: EventStatus;
  timestamp?: number;
  bl_rules: BLRule[];
  dh_recommendation: DHRecommendation;
  required_actions: string[];
  delay_minutes: number;
  bt_entry?: BTEntry;
  error_injected?: 'delay' | 'breach' | 'no_consent' | null;
}

const initialEvents: OREvent[] = [
  {
    id: 'evt-001',
    type: 'patient_arrived_OR',
    name: 'Patient Arrived in OR',
    description: 'Patient transferred from pre-op to operating room',
    icon: Users,
    status: 'pending',
    delay_minutes: 0,
    bl_rules: [
      { id: 'BL-ID-001', description: 'Patient identity verified with two identifiers', severity: 'critical' },
      { id: 'BL-CONSENT-001', description: 'Signed consent form present in chart', severity: 'critical' },
    ],
    dh_recommendation: {
      message: 'Patient identity verified. All pre-operative checklists complete.',
      action: 'Proceed with OR setup and positioning',
      confidence: 98,
    },
    required_actions: ['Verify wristband', 'Confirm surgical site', 'Check allergy band'],
  },
  {
    id: 'evt-002',
    type: 'antibiotics_due',
    name: 'Prophylactic Antibiotics Due',
    description: 'Pre-operative antibiotics must be administered',
    icon: Syringe,
    status: 'pending',
    delay_minutes: 5,
    bl_rules: [
      { id: 'BL-MED-001', description: 'Antibiotics given within 60 minutes of incision', severity: 'critical' },
      { id: 'BL-ALLERGY-002', description: 'No documented allergies to prescribed antibiotic', severity: 'critical' },
    ],
    dh_recommendation: {
      message: 'Cefazolin 2g recommended based on patient weight and procedure type.',
      action: 'Administer IV push over 3-5 minutes',
      confidence: 95,
    },
    required_actions: ['Scan medication', 'Verify dosage', 'Document administration'],
  },
  {
    id: 'evt-003',
    type: 'time_out_ready',
    name: 'Surgical Time-Out Ready',
    description: 'Team ready for pre-incision verification',
    icon: Timer,
    status: 'pending',
    delay_minutes: 10,
    bl_rules: [
      { id: 'BL-TIMEOUT-001', description: 'All team members present and attentive', severity: 'critical' },
      { id: 'BL-TIMEOUT-002', description: 'Verbal confirmation from surgeon, anesthesia, nursing', severity: 'critical' },
    ],
    dh_recommendation: {
      message: 'All team members present. WHO checklist items ready for review.',
      action: 'Initiate time-out with circulating nurse leading',
      confidence: 100,
    },
    required_actions: ['Confirm patient identity', 'Verify surgical site', 'Confirm procedure', 'Review antibiotics'],
  },
  {
    id: 'evt-004',
    type: 'knife_to_skin',
    name: 'Knife to Skin',
    description: 'Surgical incision initiated',
    icon: Scissors,
    status: 'pending',
    delay_minutes: 15,
    bl_rules: [
      { id: 'BL-INCISION-001', description: 'Time-out completed within last 15 minutes', severity: 'critical' },
      { id: 'BL-STERILE-001', description: 'Sterile field integrity confirmed', severity: 'critical' },
    ],
    dh_recommendation: {
      message: 'All pre-incision requirements met. Surgical field prepared.',
      action: 'Document incision time and proceed',
      confidence: 100,
    },
    required_actions: ['Document incision time', 'Confirm sterile field', 'Start case timer'],
  },
  {
    id: 'evt-005',
    type: 'instrument_added',
    name: 'Instrument Added to Field',
    description: 'Additional surgical instrument opened and added',
    icon: Plus,
    status: 'pending',
    delay_minutes: 25,
    bl_rules: [
      { id: 'BL-COUNT-001', description: 'Instrument added to count sheet immediately', severity: 'critical' },
      { id: 'BL-STERILE-002', description: 'Sterile technique maintained during transfer', severity: 'critical' },
    ],
    dh_recommendation: {
      message: 'Additional retractor requested. Update count sheet.',
      action: 'Scan instrument barcode and add to tracking system',
      confidence: 100,
    },
    required_actions: ['Scan instrument', 'Update count sheet', 'Verify sterile packaging'],
  },
  {
    id: 'evt-006',
    type: 'count_required',
    name: 'Surgical Count Required',
    description: 'Mandatory count before closure',
    icon: Hash,
    status: 'pending',
    delay_minutes: 45,
    bl_rules: [
      { id: 'BL-COUNT-002', description: 'Dual verification by two nurses required', severity: 'critical' },
      { id: 'BL-COUNT-003', description: 'All items accounted for before closure', severity: 'critical' },
    ],
    dh_recommendation: {
      message: 'Count shows: 12 sponges, 8 instruments, 4 needles. All items match initial count.',
      action: 'Proceed with dual nurse verification',
      confidence: 100,
    },
    required_actions: ['Count all sponges', 'Count all instruments', 'Count all sharps', 'Dual sign-off'],
  },
  {
    id: 'evt-007',
    type: 'sterile_breach_detected',
    name: 'Sterile Breach Detected',
    description: 'Potential contamination of sterile field',
    icon: AlertTriangle,
    status: 'pending',
    delay_minutes: 35,
    bl_rules: [
      { id: 'BL-STERILE-003', description: 'Contaminated items removed immediately', severity: 'critical' },
      { id: 'BL-STERILE-004', description: 'Event documented with corrective action', severity: 'critical' },
    ],
    dh_recommendation: {
      message: 'AI detected potential sterile field breach at 14:35. Recommend immediate assessment.',
      action: 'Replace contaminated drape and re-establish sterile field',
      confidence: 87,
    },
    required_actions: ['Identify breach source', 'Remove contaminated items', 'Document event', 'Notify surgeon'],
  },
  {
    id: 'evt-008',
    type: 'implant_opened',
    name: 'Implant Opened',
    description: 'Surgical implant prepared for insertion',
    icon: Package,
    status: 'pending',
    delay_minutes: 50,
    bl_rules: [
      { id: 'BL-IMPLANT-001', description: 'Implant lot and serial number documented', severity: 'critical' },
      { id: 'BL-IMPLANT-002', description: 'Correct size and type verified with surgeon', severity: 'critical' },
    ],
    dh_recommendation: {
      message: 'Titanium plate, size 8, lot #TN-2024-8831. Expiration date valid.',
      action: 'Scan implant barcode and confirm with surgeon before opening',
      confidence: 100,
    },
    required_actions: ['Scan implant barcode', 'Verify size with surgeon', 'Document lot number', 'Check expiration'],
  },
  {
    id: 'evt-009',
    type: 'specimen_collected',
    name: 'Specimen Collected',
    description: 'Tissue specimen removed for pathology',
    icon: FlaskConical,
    status: 'pending',
    delay_minutes: 55,
    bl_rules: [
      { id: 'BL-SPECIMEN-001', description: 'Specimen labeled with patient information immediately', severity: 'critical' },
      { id: 'BL-SPECIMEN-002', description: 'Surgeon and nurse dual verification of label', severity: 'critical' },
    ],
    dh_recommendation: {
      message: 'Tissue specimen collected. Print label with patient ID, site, and timestamp.',
      action: 'Complete dual sign-off with surgeon before specimen leaves OR',
      confidence: 100,
    },
    required_actions: ['Label specimen container', 'Verify with surgeon', 'Dual sign-off', 'Document collection time'],
  },
  {
    id: 'evt-010',
    type: 'closure_start',
    name: 'Surgical Closure Started',
    description: 'Beginning wound closure process',
    icon: Activity,
    status: 'pending',
    delay_minutes: 65,
    bl_rules: [
      { id: 'BL-COUNT-004', description: 'Final count completed and correct before closure', severity: 'critical' },
      { id: 'BL-CLOSURE-001', description: 'No retained foreign objects confirmed', severity: 'critical' },
    ],
    dh_recommendation: {
      message: 'All counts correct. No discrepancies detected. Safe to proceed with closure.',
      action: 'Document final count and begin fascial closure',
      confidence: 100,
    },
    required_actions: ['Complete final count', 'Confirm with surgeon', 'Document count results', 'Begin closure'],
  },
  {
    id: 'evt-011',
    type: 'handoff_ready',
    name: 'PACU Handoff Ready',
    description: 'Preparing patient transfer report',
    icon: ClipboardCheck,
    status: 'pending',
    delay_minutes: 75,
    bl_rules: [
      { id: 'BL-HANDOFF-001', description: 'ISBAR format used for handoff communication', severity: 'critical' },
      { id: 'BL-HANDOFF-002', description: 'All questions answered before transfer', severity: 'critical' },
    ],
    dh_recommendation: {
      message: 'ISBAR report generated. Patient stable, all counts correct, no complications.',
      action: 'Review handoff report with PACU nurse before transfer',
      confidence: 100,
    },
    required_actions: ['Generate ISBAR report', 'Review with PACU', 'Transfer medications', 'Sign transfer documents'],
  },
  {
    id: 'evt-012',
    type: 'transfer_to_PACU',
    name: 'Transfer to PACU',
    description: 'Patient transferred to Post-Anesthesia Care Unit',
    icon: BusFront,
    status: 'pending',
    delay_minutes: 80,
    bl_rules: [
      { id: 'BL-TRANSFER-001', description: 'Patient meets transfer criteria', severity: 'critical' },
      { id: 'BL-TRANSFER-002', description: 'PACU staff ready to receive patient', severity: 'critical' },
    ],
    dh_recommendation: {
      message: 'Patient stable for transfer. PACU bed ready. All documentation complete.',
      action: 'Complete final documentation and initiate transfer',
      confidence: 100,
    },
    required_actions: ['Check vital signs', 'Confirm PACU ready', 'Transfer with report', 'Document transfer time'],
  },
];

export default function OREventSimulator() {
  const [events, setEvents] = useState<OREvent[]>(initialEvents);
  const [currentEventIndex, setCurrentEventIndex] = useState(0);
  const [simulationMode, setSimulationMode] = useState<SimulationMode>('stopped');
  const [btEntries, setBtEntries] = useState<BTEntry[]>([]);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [errorInjectionEnabled, setErrorInjectionEnabled] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const currentEvent = events[currentEventIndex];

  useEffect(() => {
    if (simulationMode === 'real_time' || simulationMode === 'teach_mode') {
      const speed = simulationMode === 'teach_mode' ? 1000 : 5000;

      intervalRef.current = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, speed);

      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    }
  }, [simulationMode]);

  useEffect(() => {
    if (simulationMode !== 'stopped' && currentEvent) {
      if (elapsedTime >= currentEvent.delay_minutes) {
        if (currentEvent.status === 'pending') {
          triggerEvent(currentEventIndex);
        }
      }
    }
  }, [elapsedTime, currentEvent, simulationMode]);

  const triggerEvent = (index: number) => {
    const updatedEvents = [...events];
    updatedEvents[index].status = 'active';
    updatedEvents[index].timestamp = Date.now();

    if (errorInjectionEnabled && Math.random() > 0.7) {
      const errorTypes: ('delay' | 'breach' | 'no_consent')[] = ['delay', 'breach', 'no_consent'];
      updatedEvents[index].error_injected = errorTypes[Math.floor(Math.random() * errorTypes.length)];
    }

    setEvents(updatedEvents);
    setShowConfirmation(true);

    if (simulationMode === 'real_time') {
      pauseSimulation();
    }
  };

  const confirmEvent = (approved: boolean) => {
    const updatedEvents = [...events];
    const event = updatedEvents[currentEventIndex];

    event.status = approved ? 'completed' : 'error';

    const btEntry: BTEntry = {
      id: `BT-${String(btEntries.length + 1).padStart(4, '0')}`,
      ts: Date.now(),
      event_type: event.type,
      actor: approved ? 'Nurse Johnson' : 'SafetyGuard AI',
      actor_type: approved ? 'OH' : 'DH',
      status: approved ? 'pass' : event.error_injected ? 'override' : 'fail',
      bl_rule: event.bl_rules[0],
      evidence: [`${event.type}_timestamp`, 'witness:team_members'],
      hash: generateHash(),
      prev_hash: btEntries.length > 0 ? btEntries[btEntries.length - 1].hash : '0000000000',
    };

    event.bt_entry = btEntry;
    setBtEntries([...btEntries, btEntry]);
    setEvents(updatedEvents);
    setShowConfirmation(false);

    if (currentEventIndex < events.length - 1) {
      setCurrentEventIndex(currentEventIndex + 1);
      if (simulationMode === 'teach_mode') {
        setTimeout(() => {
          resumeSimulation();
        }, 2000);
      }
    } else {
      stopSimulation();
    }
  };

  const generateHash = (): string => {
    return Math.random().toString(36).substring(2, 12);
  };

  const startSimulation = (mode: 'real_time' | 'teach_mode') => {
    setSimulationMode(mode);
    startTimeRef.current = Date.now();
    if (currentEventIndex === 0) {
      const updatedEvents = events.map(e => ({ ...e, status: 'pending' as EventStatus }));
      setEvents(updatedEvents);
    }
  };

  const pauseSimulation = () => {
    setSimulationMode('stopped');
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const resumeSimulation = () => {
    if (simulationMode === 'stopped') {
      setSimulationMode('teach_mode');
    }
  };

  const stopSimulation = () => {
    setSimulationMode('stopped');
    setElapsedTime(0);
    setCurrentEventIndex(0);
    setShowConfirmation(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const resetSimulation = () => {
    stopSimulation();
    const resetEvents = initialEvents.map(e => ({ ...e, status: 'pending' as EventStatus, timestamp: undefined, bt_entry: undefined, error_injected: null }));
    setEvents(resetEvents);
    setBtEntries([]);
  };

  const getStatusColor = (status: EventStatus) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-50 border-green-200';
      case 'active': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'error': return 'text-red-600 bg-red-50 border-red-200';
      case 'waiting_confirmation': return 'text-amber-600 bg-amber-50 border-amber-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">OR Event Loop Simulator</h1>
                <p className="text-sm text-gray-500">Real-time Surgical Workflow Simulation</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-right mr-4">
                <div className="text-sm text-gray-500">Simulation Time</div>
                <div className="text-xl font-bold text-gray-900">{elapsedTime} min</div>
              </div>
              <label className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="checkbox"
                  checked={errorInjectionEnabled}
                  onChange={(e) => setErrorInjectionEnabled(e.target.checked)}
                  className="w-4 h-4 text-red-600 rounded"
                />
                <Zap className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">Error Injection</span>
              </label>
            </div>
          </div>

          {/* Control Panel */}
          <div className="mt-6 flex items-center gap-3">
            <button
              onClick={() => startSimulation('real_time')}
              disabled={simulationMode === 'real_time'}
              className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-300 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <Play className="w-4 h-4" />
              Real-Time
            </button>
            <button
              onClick={() => startSimulation('teach_mode')}
              disabled={simulationMode === 'teach_mode'}
              className="px-4 py-2.5 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <FastForward className="w-4 h-4" />
              Teach Mode
            </button>
            <button
              onClick={pauseSimulation}
              disabled={simulationMode === 'stopped'}
              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 disabled:bg-gray-300 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <Pause className="w-4 h-4" />
              Pause
            </button>
            <button
              onClick={resetSimulation}
              className="px-4 py-2.5 bg-gray-600 hover:bg-gray-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>

            <div className="flex-1" />

            <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg">
              <Clock className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">
                Event {currentEventIndex + 1} of {events.length}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-6 p-6">
        {/* Left: Event Timeline */}
        <div className="col-span-1 space-y-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Surgical Events</h2>
            <div className="space-y-2 max-h-[calc(100vh-280px)] overflow-y-auto">
              {events.map((event, index) => {
                const Icon = event.icon;
                const isActive = index === currentEventIndex;

                return (
                  <div
                    key={event.id}
                    className={`p-3 rounded-lg border-l-4 transition-all ${
                      isActive ? 'border-primary-500 bg-blue-50' : 'border-gray-200 bg-white'
                    } ${getStatusColor(event.status)}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${
                        event.status === 'completed' ? 'bg-green-100' :
                        event.status === 'active' ? 'bg-blue-100' :
                        event.status === 'error' ? 'bg-red-100' :
                        'bg-gray-100'
                      }`}>
                        <Icon className={`w-4 h-4 ${
                          event.status === 'completed' ? 'text-green-600' :
                          event.status === 'active' ? 'text-blue-600' :
                          event.status === 'error' ? 'text-red-600' :
                          'text-gray-600'
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900 mb-1">{event.name}</div>
                        <div className="text-xs text-gray-600">{event.delay_minutes} min</div>
                        {event.status === 'completed' && event.bt_entry && (
                          <div className="mt-2 text-xs font-mono text-gray-500">
                            BT: {event.bt_entry.id}
                          </div>
                        )}
                        {event.error_injected && (
                          <div className="mt-2 flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-red-600" />
                            <span className="text-xs font-medium text-red-600 capitalize">
                              {event.error_injected}
                            </span>
                          </div>
                        )}
                      </div>
                      {event.status === 'completed' && (
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Center: Current Event Details */}
        <div className="col-span-1 space-y-4">
          {currentEvent && (
            <>
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    {React.createElement(currentEvent.icon, { className: 'w-6 h-6 text-primary-600' })}
                    <h2 className="text-lg font-semibold text-gray-900">{currentEvent.name}</h2>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      Description
                    </div>
                    <div className="text-sm text-gray-900">{currentEvent.description}</div>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      Status
                    </div>
                    <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-semibold capitalize ${getStatusColor(currentEvent.status)}`}>
                      {currentEvent.status === 'completed' && <CheckCircle2 className="w-4 h-4" />}
                      {currentEvent.status === 'error' && <AlertTriangle className="w-4 h-4" />}
                      {currentEvent.status}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="w-5 h-5 text-gray-700" />
                      <h3 className="text-base font-semibold text-gray-900">Business Law Rules</h3>
                    </div>
                    <div className="space-y-2">
                      {currentEvent.bl_rules.map((rule, idx) => (
                        <div
                          key={idx}
                          className={`p-3 rounded-lg border ${
                            rule.severity === 'critical'
                              ? 'bg-red-50 border-red-200'
                              : rule.severity === 'warning'
                              ? 'bg-amber-50 border-amber-200'
                              : 'bg-blue-50 border-blue-200'
                          }`}
                        >
                          <div className="text-xs font-mono text-gray-600 mb-1">{rule.id}</div>
                          <div className="text-sm text-gray-900">{rule.description}</div>
                          <div className={`text-xs font-semibold uppercase mt-1 ${
                            rule.severity === 'critical' ? 'text-red-700' :
                            rule.severity === 'warning' ? 'text-amber-700' :
                            'text-blue-700'
                          }`}>
                            {rule.severity}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      Required Actions
                    </div>
                    <ul className="space-y-1">
                      {currentEvent.required_actions.map((action, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                          <div className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right: DH Recommendation & BT Log */}
        <div className="col-span-1 space-y-4">
          {currentEvent && (
            <>
              {/* DH Recommendation */}
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-xl shadow-sm">
                <div className="px-6 py-4 border-b border-purple-200">
                  <div className="flex items-center gap-3">
                    <Bot className="w-6 h-6 text-purple-600" />
                    <h2 className="text-lg font-semibold text-gray-900">DH Recommendation</h2>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      AI Analysis
                    </div>
                    <div className="text-sm text-gray-900 mb-3">
                      {currentEvent.dh_recommendation.message}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-white rounded-full h-2">
                        <div
                          className="bg-purple-500 h-2 rounded-full transition-all"
                          style={{ width: `${currentEvent.dh_recommendation.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-purple-700">
                        {currentEvent.dh_recommendation.confidence}%
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      Recommended Action
                    </div>
                    <div className="p-3 bg-white rounded-lg border border-purple-200">
                      <div className="text-sm font-medium text-gray-900">
                        {currentEvent.dh_recommendation.action}
                      </div>
                    </div>
                  </div>

                  {showConfirmation && currentEvent.status === 'active' && (
                    <div className="mt-4 pt-4 border-t border-purple-200">
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
                        Human Confirmation Required
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => confirmEvent(true)}
                          className="flex-1 px-4 py-3 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          Approve
                        </button>
                        <button
                          onClick={() => confirmEvent(false)}
                          className="flex-1 px-4 py-3 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                        >
                          <AlertTriangle className="w-4 h-4" />
                          Reject
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* BT Log */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-gray-700" />
                    <h2 className="text-base font-semibold text-gray-900">BT Entries ({btEntries.length})</h2>
                  </div>
                </div>

                <div className="p-4 max-h-[400px] overflow-y-auto">
                  {btEntries.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-8">
                      No blockchain entries yet. Start simulation to generate BT records.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {btEntries.slice().reverse().map((entry, idx) => (
                        <div
                          key={entry.id}
                          className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-mono text-gray-400">{entry.id}</span>
                            <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                              entry.actor_type === 'OH'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-purple-100 text-purple-700'
                            }`}>
                              {entry.actor_type}
                            </span>
                          </div>
                          <div className="text-xs text-gray-600 mb-1">{entry.actor}</div>
                          <div className="text-xs text-gray-900 font-medium mb-2 capitalize">
                            {entry.event_type.replace(/_/g, ' ')}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded-md text-xs font-semibold uppercase ${
                              entry.status === 'pass'
                                ? 'bg-green-100 text-green-700'
                                : entry.status === 'override'
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-red-100 text-red-700'
                            }`}>
                              {entry.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
