import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  Bot,
  Shield,
  FileText,
  Filter,
  Download,
  Play,
  EyeOff,
  Link2,
  Hash,
  Camera,
  FileCheck,
  Pill,
  Heart,
  ArrowLeft,
  ChevronRight,
  AlertCircle,
  Zap,
} from 'lucide-react';

type ActorType = 'OH' | 'DH';
type EventType = 'triage' | 'sepsis_alert' | 'medication' | 'assessment' | 'disposition' | 'override';
type ResultType = 'pass' | 'gate' | 'override';
type EvidenceType = 'note' | 'scan' | 'vitals' | 'med_admin' | 'witness';

interface AuditEvent {
  id: string;
  timestamp: number;
  actor: ActorType;
  actorName: string;
  eventType: EventType;
  eventLabel: string;
  blRules: string[];
  result: ResultType;
  evidence: Evidence[];
  patientId: string;
  patientName: string;
  esi: number;
  zone: string;
  description: string;
  rationale?: string;
  hash: string;
  linkedKPIs: string[];
}

interface Evidence {
  type: EvidenceType;
  label: string;
  value: string;
  timestamp: number;
}

const sampleEvents: AuditEvent[] = [
  {
    id: 'evt-001',
    timestamp: Date.now() - 3600000,
    actor: 'OH',
    actorName: 'Johnson, Sarah RN',
    eventType: 'triage',
    eventLabel: 'Triage Assessment Completed',
    blRules: ['BL-TRIAGE-001: Mandatory Vitals', 'BL-TRIAGE-002: ESI Assignment'],
    result: 'pass',
    evidence: [
      { type: 'vitals', label: 'Blood Pressure', value: '142/88 mmHg', timestamp: Date.now() - 3600000 },
      { type: 'vitals', label: 'Heart Rate', value: '98 bpm', timestamp: Date.now() - 3599000 },
      { type: 'vitals', label: 'Temperature', value: '37.2°C', timestamp: Date.now() - 3598000 },
      { type: 'vitals', label: 'Oxygen Saturation', value: '97%', timestamp: Date.now() - 3597000 },
      { type: 'note', label: 'ESI Assignment', value: 'ESI 2 - Chest pain, diaphoresis', timestamp: Date.now() - 3596000 },
    ],
    patientId: 'PT-12345',
    patientName: 'Smith, John',
    esi: 2,
    zone: 'Zone A',
    description: 'All required vitals captured and documented. ESI 2 assigned based on presenting symptoms.',
    hash: 'SHA256:a3f7b9c2e1d4f8a9b2c5d7e3f1a8b4c6',
    linkedKPIs: ['door-triage', 'sepsis-screen'],
  },
  {
    id: 'evt-002',
    timestamp: Date.now() - 3300000,
    actor: 'DH',
    actorName: 'AI Agent - Sepsis Sentinel',
    eventType: 'sepsis_alert',
    eventLabel: 'Sepsis Alert Triggered',
    blRules: ['BL-SEPSIS-001: Early Warning Screen', 'BL-SEPSIS-002: Bundle Initiation'],
    result: 'pass',
    evidence: [
      { type: 'vitals', label: 'Temperature', value: '39.2°C (Elevated)', timestamp: Date.now() - 3300000 },
      { type: 'vitals', label: 'Heart Rate', value: '115 bpm (Tachycardic)', timestamp: Date.now() - 3299000 },
      { type: 'note', label: 'Lactate Result', value: '3.2 mmol/L (Elevated)', timestamp: Date.now() - 3298000 },
      { type: 'note', label: 'DH Analysis', value: 'SIRS criteria met: 2/4 positive. Sepsis bundle recommended.', timestamp: Date.now() - 3297000 },
    ],
    patientId: 'PT-12346',
    patientName: 'Davis, Mary',
    esi: 2,
    zone: 'Zone B',
    description: 'DH agent detected sepsis indicators and triggered alert. Nurse notified for immediate review.',
    hash: 'SHA256:b8c3d9e4f2a7c1b5d8e6f3a2c9d7e5f1',
    linkedKPIs: ['sepsis-screen', 'door-provider'],
  },
  {
    id: 'evt-003',
    timestamp: Date.now() - 2700000,
    actor: 'OH',
    actorName: 'Williams, Mike RN',
    eventType: 'medication',
    eventLabel: 'Medication Administration Gate',
    blRules: ['BL-MED-001: BCMA Required', 'BL-MED-002: Allergy Check'],
    result: 'gate',
    evidence: [
      { type: 'note', label: 'Medication Order', value: 'Morphine 4mg IV', timestamp: Date.now() - 2700000 },
      { type: 'note', label: 'Gate Reason', value: 'Medication barcode not scanned', timestamp: Date.now() - 2699000 },
      { type: 'note', label: 'Resolution Required', value: 'Scan medication or document exception', timestamp: Date.now() - 2698000 },
    ],
    patientId: 'PT-12347',
    patientName: 'Brown, Robert',
    esi: 1,
    zone: 'Zone A',
    description: 'BCMA gate triggered - medication not scanned. System blocked administration until compliance.',
    hash: 'SHA256:c7d4e8f1a3b6c2d9e5f7a4b8c1d6e9f2',
    linkedKPIs: ['bcma-compliance'],
  },
  {
    id: 'evt-004',
    timestamp: Date.now() - 2400000,
    actor: 'OH',
    actorName: 'Williams, Mike RN',
    eventType: 'override',
    eventLabel: 'Clinical Override Event',
    blRules: ['BL-MED-001: BCMA Required'],
    result: 'override',
    evidence: [
      { type: 'note', label: 'Override Rationale', value: 'Barcode damaged, patient in severe pain, provider present', timestamp: Date.now() - 2400000 },
      { type: 'witness', label: 'Witness Verification', value: 'Dr. Anderson, MD (Provider)', timestamp: Date.now() - 2399000 },
      { type: 'med_admin', label: 'Manual Entry', value: 'Morphine 4mg IV administered at 10:45', timestamp: Date.now() - 2398000 },
      { type: 'note', label: 'Post-Admin Note', value: 'Pain decreased from 9/10 to 4/10 in 10 minutes', timestamp: Date.now() - 2397000 },
    ],
    patientId: 'PT-12347',
    patientName: 'Brown, Robert',
    esi: 1,
    zone: 'Zone A',
    description: 'Nurse override approved with provider witness. Clinical justification documented.',
    rationale: 'Emergency situation: Patient ESI 1 with severe pain, barcode label damaged/unreadable. Provider at bedside approved manual override. Patient safety prioritized.',
    hash: 'SHA256:d9e5f2a8b4c7d3e6f9a5b2c8d4e7f1a3',
    linkedKPIs: ['bcma-compliance'],
  },
  {
    id: 'evt-005',
    timestamp: Date.now() - 1800000,
    actor: 'DH',
    actorName: 'AI Agent - Assessment Helper',
    eventType: 'assessment',
    eventLabel: 'High-Acuity Reassessment Reminder',
    blRules: ['BL-REASSESS-001: ESI 1-2 Q15min'],
    result: 'pass',
    evidence: [
      { type: 'note', label: 'DH Reminder', value: 'ESI 1 patient due for reassessment in 2 minutes', timestamp: Date.now() - 1800000 },
      { type: 'vitals', label: 'Reassessment Vitals', value: 'BP 138/82, HR 94, SpO2 98%', timestamp: Date.now() - 1799000 },
      { type: 'note', label: 'RN Documentation', value: 'Patient stable, pain controlled, awaiting OR', timestamp: Date.now() - 1798000 },
    ],
    patientId: 'PT-12347',
    patientName: 'Brown, Robert',
    esi: 1,
    zone: 'Zone A',
    description: 'DH agent reminded nurse of reassessment window. Completed within 15-minute target.',
    hash: 'SHA256:e1f6a3b9c5d8e2f7a4b1c6d9e3f8a5b2',
    linkedKPIs: ['high-acuity'],
  },
  {
    id: 'evt-006',
    timestamp: Date.now() - 900000,
    actor: 'OH',
    actorName: 'Johnson, Sarah RN',
    eventType: 'disposition',
    eventLabel: 'ISBAR Handoff Completed',
    blRules: ['BL-HANDOFF-001: ISBAR Mandatory', 'BL-HANDOFF-002: Receiving RN Acknowledgment'],
    result: 'pass',
    evidence: [
      { type: 'note', label: 'Identification', value: 'John Smith, 58M, ESI 2, Chest pain r/o MI', timestamp: Date.now() - 900000 },
      { type: 'note', label: 'Situation', value: 'Admitted to Telemetry for cardiac monitoring', timestamp: Date.now() - 899000 },
      { type: 'note', label: 'Background', value: 'HTN, hyperlipidemia, family hx CAD', timestamp: Date.now() - 898000 },
      { type: 'note', label: 'Assessment', value: 'Troponin elevated, EKG ST changes, stable vitals', timestamp: Date.now() - 897000 },
      { type: 'note', label: 'Recommendation', value: 'Continue telemetry, serial troponins, cardiology consult', timestamp: Date.now() - 896000 },
      { type: 'witness', label: 'Receiving RN', value: 'Martinez, Linda RN - Telemetry Unit', timestamp: Date.now() - 895000 },
    ],
    patientId: 'PT-12345',
    patientName: 'Smith, John',
    esi: 2,
    zone: 'Zone A',
    description: 'Complete ISBAR handoff documented. Receiving nurse acknowledged and accepted patient.',
    hash: 'SHA256:f2a7b4c1d5e9f3a6b8c2d7e4f1a9b5c3',
    linkedKPIs: ['disposition'],
  },
];

export default function EDAuditConsole() {
  const [events] = useState<AuditEvent[]>(sampleEvents);
  const [selectedEvent, setSelectedEvent] = useState<AuditEvent | null>(events[0]);
  const [showFilters, setShowFilters] = useState(false);
  const [filterShift, setFilterShift] = useState('all');
  const [filterAcuity, setFilterAcuity] = useState('all');
  const [filterNurse, setFilterNurse] = useState('all');
  const [filterRule, setFilterRule] = useState('all');

  const getActorColor = (actor: ActorType) => {
    return actor === 'OH' ? 'bg-blue-100 text-blue-700 border-blue-300' : 'bg-purple-100 text-purple-700 border-purple-300';
  };

  const getResultColor = (result: ResultType) => {
    switch (result) {
      case 'pass': return 'bg-green-100 text-green-700 border-green-300';
      case 'gate': return 'bg-amber-100 text-amber-700 border-amber-300';
      case 'override': return 'bg-red-100 text-red-700 border-red-300';
    }
  };

  const getResultIcon = (result: ResultType) => {
    switch (result) {
      case 'pass': return CheckCircle2;
      case 'gate': return AlertTriangle;
      case 'override': return AlertCircle;
    }
  };

  const getEventIcon = (eventType: EventType) => {
    switch (eventType) {
      case 'triage': return Activity;
      case 'sepsis_alert': return Heart;
      case 'medication': return Pill;
      case 'assessment': return FileCheck;
      case 'disposition': return Link2;
      case 'override': return AlertCircle;
    }
  };

  const getEvidenceIcon = (type: EvidenceType) => {
    switch (type) {
      case 'note': return FileText;
      case 'scan': return Camera;
      case 'vitals': return Activity;
      case 'med_admin': return Pill;
      case 'witness': return User;
    }
  };

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatRelativeTime = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);

    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  const exportJSON = () => {
    const json = JSON.stringify(events, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ed-audit-${Date.now()}.json`;
    a.click();
  };

  const replayEvents = () => {
    alert('Event replay mode activated. Timeline will step through events in chronological order.');
  };

  const redactPII = () => {
    alert('PII redaction applied. Patient names and IDs will be anonymized in exported data.');
  };

  const returnToWorkflow = () => {
    alert('Returning to ED Patient Flow workflow...');
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">ED Audit & Evidence Console</h1>
                <p className="text-sm text-gray-500">Chain-of-Custody Event Tracking with Business Law Validation</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={returnToWorkflow}
                className="px-4 py-2 bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Return to Workflow
              </button>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                  showFilters
                    ? 'bg-blue-100 text-blue-700 border border-blue-300'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Filter className="w-4 h-4" />
                Filters
              </button>
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Shift</label>
                  <select
                    value={filterShift}
                    onChange={(e) => setFilterShift(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Shifts</option>
                    <option value="day">Day</option>
                    <option value="evening">Evening</option>
                    <option value="night">Night</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Acuity</label>
                  <select
                    value={filterAcuity}
                    onChange={(e) => setFilterAcuity(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All ESI Levels</option>
                    <option value="1">ESI 1</option>
                    <option value="2">ESI 2</option>
                    <option value="3">ESI 3</option>
                    <option value="4">ESI 4</option>
                    <option value="5">ESI 5</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Nurse</label>
                  <select
                    value={filterNurse}
                    onChange={(e) => setFilterNurse(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Nurses</option>
                    <option value="johnson">Johnson, Sarah</option>
                    <option value="williams">Williams, Mike</option>
                    <option value="chen">Chen, Amy</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">BL Rule</label>
                  <select
                    value={filterRule}
                    onChange={(e) => setFilterRule(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Rules</option>
                    <option value="triage">Triage Rules</option>
                    <option value="sepsis">Sepsis Rules</option>
                    <option value="medication">Medication Rules</option>
                    <option value="reassess">Reassessment Rules</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="flex h-[calc(100vh-180px)]">
        {/* Left: Timeline */}
        <div className="w-1/3 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Event Timeline</h2>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-md">
                {events.length} events
              </span>
            </div>

            <div className="space-y-4">
              {events.map((event, idx) => {
                const EventIcon = getEventIcon(event.eventType);
                const ResultIcon = getResultIcon(event.result);
                const isSelected = selectedEvent?.id === event.id;

                return (
                  <button
                    key={event.id}
                    onClick={() => setSelectedEvent(event)}
                    className={`w-full text-left transition-all ${
                      isSelected
                        ? 'ring-2 ring-blue-500'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="relative">
                      {/* Vertical Line */}
                      {idx < events.length - 1 && (
                        <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-gray-200" />
                      )}

                      <div className="p-4 rounded-lg border border-gray-200 bg-white">
                        <div className="flex items-start gap-3">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${getActorColor(event.actor)}`}>
                            {event.actor === 'OH' ? (
                              <User className="w-5 h-5" />
                            ) : (
                              <Bot className="w-5 h-5" />
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div className="flex items-center gap-2">
                                <EventIcon className="w-4 h-4 text-gray-600" />
                                <span className="text-sm font-semibold text-gray-900">{event.eventLabel}</span>
                              </div>
                              <ResultIcon className={`w-4 h-4 ${
                                event.result === 'pass' ? 'text-green-600' :
                                event.result === 'gate' ? 'text-amber-600' :
                                'text-red-600'
                              }`} />
                            </div>

                            <div className="text-xs text-gray-600 mb-2">
                              {event.actorName}
                            </div>

                            <div className="flex items-center gap-2 mb-2">
                              <Clock className="w-3 h-3 text-gray-400" />
                              <span className="text-xs text-gray-500">{formatRelativeTime(event.timestamp)}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-1 text-xs font-semibold rounded-md border ${getResultColor(event.result)}`}>
                                {event.result.toUpperCase()}
                              </span>
                              <span className="text-xs text-gray-500">{event.patientName}</span>
                            </div>
                          </div>

                          <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Event Detail */}
        <div className="flex-1 overflow-y-auto">
          {selectedEvent ? (
            <div className="p-6 space-y-6">
              {/* Event Header */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {React.createElement(getEventIcon(selectedEvent.eventType), {
                      className: 'w-6 h-6 text-gray-700',
                    })}
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">{selectedEvent.eventLabel}</h2>
                      <p className="text-sm text-gray-500">{selectedEvent.description}</p>
                    </div>
                  </div>
                  {React.createElement(getResultIcon(selectedEvent.result), {
                    className: `w-8 h-8 ${
                      selectedEvent.result === 'pass' ? 'text-green-600' :
                      selectedEvent.result === 'gate' ? 'text-amber-600' :
                      'text-red-600'
                    }`,
                  })}
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Timestamp</div>
                    <div className="text-sm font-semibold text-gray-900">{formatTimestamp(selectedEvent.timestamp)}</div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Actor</div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 text-xs font-bold rounded-md border ${getActorColor(selectedEvent.actor)}`}>
                        {selectedEvent.actor}
                      </span>
                      <span className="text-sm text-gray-900">{selectedEvent.actorName}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Result</div>
                    <span className={`px-3 py-1 text-xs font-bold rounded-md border ${getResultColor(selectedEvent.result)}`}>
                      {selectedEvent.result.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Patient Info */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Patient Information</h3>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <div className="text-xs font-medium text-gray-500 mb-1">Patient</div>
                    <div className="text-sm font-semibold text-gray-900">{selectedEvent.patientName}</div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-500 mb-1">Patient ID</div>
                    <div className="text-sm font-mono text-gray-900">{selectedEvent.patientId}</div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-500 mb-1">ESI Level</div>
                    <span className="px-3 py-1 text-xs font-bold rounded-md border bg-red-100 text-red-700 border-red-300">
                      ESI {selectedEvent.esi}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-500 mb-1">Zone</div>
                    <div className="text-sm font-semibold text-gray-900">{selectedEvent.zone}</div>
                  </div>
                </div>
              </div>

              {/* BL Rules */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-gray-700" />
                  <h3 className="text-sm font-semibold text-gray-900">Business Law Rules Triggered</h3>
                </div>
                <div className="space-y-2">
                  {selectedEvent.blRules.map((rule, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-200"
                    >
                      <Shield className="w-4 h-4 text-red-600 flex-shrink-0" />
                      <span className="text-sm font-mono text-red-700">{rule}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Override Rationale */}
              {selectedEvent.rationale && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl shadow-sm p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertCircle className="w-5 h-5 text-amber-700" />
                    <h3 className="text-sm font-semibold text-amber-900">Override Rationale</h3>
                  </div>
                  <p className="text-sm text-amber-800">{selectedEvent.rationale}</p>
                </div>
              )}

              {/* Evidence */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-2 mb-4">
                  <FileCheck className="w-5 h-5 text-gray-700" />
                  <h3 className="text-sm font-semibold text-gray-900">Evidence Chain</h3>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-md">
                    {selectedEvent.evidence.length} items
                  </span>
                </div>
                <div className="space-y-3">
                  {selectedEvent.evidence.map((ev, idx) => {
                    const EvidenceIcon = getEvidenceIcon(ev.type);

                    return (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200"
                      >
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <EvidenceIcon className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-semibold uppercase text-gray-500">{ev.type}</span>
                            <span className="text-xs text-gray-400">•</span>
                            <span className="text-xs text-gray-500">{formatTimestamp(ev.timestamp)}</span>
                          </div>
                          <div className="text-sm font-medium text-gray-900 mb-1">{ev.label}</div>
                          <div className="text-sm text-gray-700">{ev.value}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Chain of Custody */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Hash className="w-5 h-5 text-gray-700" />
                  <h3 className="text-sm font-semibold text-gray-900">Chain-of-Custody Hash</h3>
                </div>
                <div className="p-4 bg-gray-900 rounded-lg">
                  <code className="text-xs font-mono text-green-400">{selectedEvent.hash}</code>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Cryptographic hash ensures data integrity and tamper detection
                </p>
              </div>

              {/* Linked KPIs */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Link2 className="w-5 h-5 text-gray-700" />
                  <h3 className="text-sm font-semibold text-gray-900">Linked KPIs</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedEvent.linkedKPIs.map((kpi, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-md border border-blue-300"
                    >
                      {kpi}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Select an event to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <footer className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Zap className="w-4 h-4 text-blue-600" />
            <span>Real-time audit trail with cryptographic validation</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={exportJSON}
              className="px-4 py-2 bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export JSON
            </button>
            <button
              onClick={replayEvents}
              className="px-4 py-2 bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <Play className="w-4 h-4" />
              Replay Events
            </button>
            <button
              onClick={redactPII}
              className="px-4 py-2 bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              <EyeOff className="w-4 h-4" />
              Redact PII
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
