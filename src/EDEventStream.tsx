import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  User,
  Pill,
  Heart,
  FileCheck,
  BusFront,
  Zap,
  Shield,
  Link2,
  ExternalLink,
  Filter,
  Play,
  Pause,
  RefreshCw,
  Eye,
  ArrowRight,
  AlertCircle,
  XCircle,
  TrendingUp,
} from 'lucide-react';

type EventType =
  | 'arrival'
  | 'triage_complete'
  | 'ews_high'
  | 'med_order'
  | 'bcma_fail'
  | 'reassess_due'
  | 'disposition_ready';

type EventSeverity = 'info' | 'warning' | 'critical' | 'success';

interface EventData {
  id: string;
  timestamp: number;
  type: EventType;
  severity: EventSeverity;
  patient: string;
  patientId: string;
  actor: string;
  description: string;
  uiAction: string;
  uiActionIcon: any;
  blRule: string;
  blRuleId: string;
  btLogId: string;
  metadata: Record<string, string>;
}

const events: EventData[] = [
  {
    id: 'evt-001',
    timestamp: Date.now() - 300000,
    type: 'arrival',
    severity: 'info',
    patient: 'Smith, John',
    patientId: 'PT-12345',
    actor: 'Registration Desk',
    description: 'Patient arrived via walk-in, chest pain, will be admitted to Telemetry → IP',
    uiAction: 'Create Patient Record',
    uiActionIcon: User,
    blRule: 'BL-ARRIVAL-001: Patient Identification Required',
    blRuleId: 'BL-ARRIVAL-001',
    btLogId: 'BT-ED-2024-001-ARV',
    metadata: {
      'Arrival Mode': 'Walk-in',
      'Registration Time': '08:15:22',
      'Patient Flow': 'ED → IP (Telemetry)',
      'Expected Disposition': 'Admission',
    },
  },
  {
    id: 'evt-002',
    timestamp: Date.now() - 270000,
    type: 'triage_complete',
    severity: 'success',
    patient: 'Smith, John',
    patientId: 'PT-12345',
    actor: 'Johnson, Sarah RN',
    description: 'Triage assessment completed, ESI 2 assigned, vitals documented',
    uiAction: 'Update Patient Status',
    uiActionIcon: Activity,
    blRule: 'BL-TRIAGE-001: Mandatory Vitals & ESI Assignment',
    blRuleId: 'BL-TRIAGE-001',
    btLogId: 'BT-2024-001-TRI',
    metadata: {
      'ESI Level': '2',
      'BP': '142/88 mmHg',
      'Heart Rate': '98 bpm',
      'Chief Complaint': 'Chest pain',
    },
  },
  {
    id: 'evt-003',
    timestamp: Date.now() - 240000,
    type: 'ews_high',
    severity: 'critical',
    patient: 'Davis, Mary',
    patientId: 'PT-12346',
    actor: 'SepsisGuard AI Agent',
    description: 'Early Warning Score elevated: SIRS criteria met, elevated lactate detected',
    uiAction: 'Trigger Sepsis Alert',
    uiActionIcon: AlertTriangle,
    blRule: 'BL-SEPSIS-001: Early Warning Score Monitoring',
    blRuleId: 'BL-SEPSIS-001',
    btLogId: 'BT-2024-002-EWS',
    metadata: {
      'EWS Score': '7 (High Risk)',
      'Temperature': '39.2°C',
      'Heart Rate': '115 bpm',
      'Lactate': '3.2 mmol/L',
    },
  },
  {
    id: 'evt-004',
    timestamp: Date.now() - 210000,
    type: 'med_order',
    severity: 'info',
    patient: 'Smith, John',
    patientId: 'PT-12345',
    actor: 'Dr. Anderson, MD',
    description: 'Medication order placed: Aspirin 325mg PO, Nitroglycerin 0.4mg SL',
    uiAction: 'Add to Medication Queue',
    uiActionIcon: Pill,
    blRule: 'BL-MED-001: Medication Ordering & Verification',
    blRuleId: 'BL-MED-001',
    btLogId: 'BT-2024-001-MED',
    metadata: {
      'Medication 1': 'Aspirin 325mg PO',
      'Medication 2': 'Nitroglycerin 0.4mg SL',
      'Ordered By': 'Dr. Anderson',
      'Allergy Check': 'Passed',
    },
  },
  {
    id: 'evt-005',
    timestamp: Date.now() - 180000,
    type: 'bcma_fail',
    severity: 'critical',
    patient: 'Brown, Robert',
    patientId: 'PT-12347',
    actor: 'Williams, Mike RN',
    description: 'BCMA verification failed: Medication barcode not scanned, administration blocked',
    uiAction: 'Block Med Administration',
    uiActionIcon: XCircle,
    blRule: 'BL-MED-002: BCMA Scan Required',
    blRuleId: 'BL-MED-002',
    btLogId: 'BT-2024-003-BCM',
    metadata: {
      'Medication': 'Morphine 4mg IV',
      'Failure Reason': 'Barcode not scanned',
      'Patient ID': 'Verified',
      'Status': 'Blocked',
    },
  },
  {
    id: 'evt-006',
    timestamp: Date.now() - 150000,
    type: 'reassess_due',
    severity: 'warning',
    patient: 'Brown, Robert',
    patientId: 'PT-12347',
    actor: 'Assessment Helper AI',
    description: 'High-acuity reassessment due: ESI 1 patient requires Q15min vital signs',
    uiAction: 'Show Reassessment Alert',
    uiActionIcon: Clock,
    blRule: 'BL-REASSESS-001: ESI 1-2 Q15min Reassessment',
    blRuleId: 'BL-REASSESS-001',
    btLogId: 'BT-2024-003-REA',
    metadata: {
      'ESI Level': '1',
      'Last Assessment': '14 minutes ago',
      'Due In': '1 minute',
      'Type': 'Vital Signs & Status',
    },
  },
  {
    id: 'evt-007',
    timestamp: Date.now() - 120000,
    type: 'disposition_ready',
    severity: 'success',
    patient: 'Smith, John',
    patientId: 'PT-12345',
    actor: 'Johnson, Sarah RN',
    description: 'Patient ready for disposition: Admission to Telemetry, bed assigned, → IP',
    uiAction: 'Initiate Handoff Process',
    uiActionIcon: BusFront,
    blRule: 'BL-HANDOFF-001: ISBAR Mandatory for Disposition',
    blRuleId: 'BL-HANDOFF-001',
    btLogId: 'BT-ED-2024-001-DIS',
    metadata: {
      'Disposition': 'Admit to Telemetry',
      'Bed Assignment': 'Tele-205 (IP)',
      'Patient Flow': 'ED → IP-45123',
      'Next Location': 'In-Patient Ward',
    },
  },
  {
    id: 'evt-008',
    timestamp: Date.now() - 90000,
    type: 'ews_high',
    severity: 'critical',
    patient: 'Johnson, Robert',
    patientId: 'PT-12348',
    actor: 'TriageBot AI Agent',
    description: 'Critical EWS: Respiratory distress, will need ICU admission → IP',
    uiAction: 'Escalate to Provider',
    uiActionIcon: TrendingUp,
    blRule: 'BL-EWS-002: Critical Score Immediate Escalation',
    blRuleId: 'BL-EWS-002',
    btLogId: 'BT-ED-2024-004-EWS',
    metadata: {
      'EWS Score': '9 (Critical)',
      'SpO2': '85% on RA',
      'Patient Flow': 'ED → ICU (IP)',
      'Expected Admission': 'ICU',
    },
  },
  {
    id: 'evt-011',
    timestamp: Date.now() - 45000,
    type: 'disposition_ready',
    severity: 'info',
    patient: 'Wilson, Emma',
    patientId: 'PT-12350',
    actor: 'Dr. Lee, MD',
    description: 'Appendicitis diagnosis confirmed, urgent surgery needed → OR → IP',
    uiAction: 'Schedule Emergency Surgery',
    uiActionIcon: BusFront,
    blRule: 'BL-HANDOFF-002: Surgical Consult Documentation',
    blRuleId: 'BL-HANDOFF-002',
    btLogId: 'BT-ED-2024-006-DIS',
    metadata: {
      'Diagnosis': 'Acute Appendicitis',
      'Disposition': 'Emergency Surgery',
      'Patient Flow': 'ED → OR-78903 → IP',
      'Surgery Type': 'Laparoscopic Appendectomy',
    },
  },
  {
    id: 'evt-012',
    timestamp: Date.now() - 20000,
    type: 'arrival',
    severity: 'warning',
    patient: 'Taylor, Michael',
    patientId: 'PT-12351',
    actor: 'EMS',
    description: 'Trauma arrival via ambulance: MVA, multiple injuries → OR (emergency)',
    uiAction: 'Activate Trauma Team',
    uiActionIcon: AlertTriangle,
    blRule: 'BL-TRAUMA-001: Trauma Team Activation',
    blRuleId: 'BL-TRAUMA-001',
    btLogId: 'BT-ED-2024-007-TRA',
    metadata: {
      'Arrival Mode': 'EMS - Trauma',
      'Injuries': 'Multiple trauma',
      'Patient Flow': 'ED → OR (Emergency) → ICU (IP)',
      'Trauma Level': '1',
    },
  },
  {
    id: 'evt-009',
    timestamp: Date.now() - 60000,
    type: 'triage_complete',
    severity: 'success',
    patient: 'Garcia, Maria',
    patientId: 'PT-12349',
    actor: 'Chen, Amy RN',
    description: 'Triage complete: ESI 4, minor complaint, directed to Fast Track',
    uiAction: 'Assign to Fast Track',
    uiActionIcon: CheckCircle2,
    blRule: 'BL-TRIAGE-002: Fast Track Criteria',
    blRuleId: 'BL-TRIAGE-002',
    btLogId: 'BT-2024-005-TRI',
    metadata: {
      'ESI Level': '4',
      'Chief Complaint': 'Minor laceration',
      'Zone Assignment': 'Fast Track',
      'Estimated LOS': '45 minutes',
    },
  },
  {
    id: 'evt-010',
    timestamp: Date.now() - 30000,
    type: 'med_order',
    severity: 'info',
    patient: 'Davis, Mary',
    patientId: 'PT-12346',
    actor: 'Dr. Martinez, MD',
    description: 'Sepsis bundle order set: Blood cultures, IV fluids, broad-spectrum antibiotics',
    uiAction: 'Execute Sepsis Protocol',
    uiActionIcon: Heart,
    blRule: 'BL-SEPSIS-002: Sepsis Bundle Within 1 Hour',
    blRuleId: 'BL-SEPSIS-002',
    btLogId: 'BT-2024-002-SEP',
    metadata: {
      'Bundle Start': Date.now().toString(),
      'Blood Cultures': 'Ordered',
      'Fluids': '30mL/kg bolus',
      'Antibiotics': 'Ceftriaxone 2g IV',
    },
  },
];

export default function EDEventStream() {
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(events[0]);
  const [filterType, setFilterType] = useState<EventType | 'all'>('all');
  const [filterSeverity, setFilterSeverity] = useState<EventSeverity | 'all'>('all');
  const [isPaused, setIsPaused] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredEvents = events.filter((event) => {
    if (filterType !== 'all' && event.type !== filterType) return false;
    if (filterSeverity !== 'all' && event.severity !== filterSeverity) return false;
    return true;
  });

  const getSeverityColor = (severity: EventSeverity) => {
    switch (severity) {
      case 'info': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'warning': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'critical': return 'bg-red-100 text-red-700 border-red-300';
      case 'success': return 'bg-green-100 text-green-700 border-green-300';
    }
  };

  const getSeverityIcon = (severity: EventSeverity) => {
    switch (severity) {
      case 'info': return Eye;
      case 'warning': return AlertTriangle;
      case 'critical': return AlertCircle;
      case 'success': return CheckCircle2;
    }
  };

  const getEventIcon = (type: EventType) => {
    switch (type) {
      case 'arrival': return User;
      case 'triage_complete': return Activity;
      case 'ews_high': return TrendingUp;
      case 'med_order': return Pill;
      case 'bcma_fail': return XCircle;
      case 'reassess_due': return Clock;
      case 'disposition_ready': return BusFront;
    }
  };

  const getEventTypeLabel = (type: EventType) => {
    switch (type) {
      case 'arrival': return 'Patient Arrival';
      case 'triage_complete': return 'Triage Complete';
      case 'ews_high': return 'EWS Alert';
      case 'med_order': return 'Medication Order';
      case 'bcma_fail': return 'BCMA Failure';
      case 'reassess_due': return 'Reassessment Due';
      case 'disposition_ready': return 'Disposition Ready';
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
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);

    if (minutes > 0) return `${minutes}m ago`;
    return `${seconds}s ago`;
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">ED Event Stream</h1>
                <p className="text-sm text-gray-500">Real-time event monitoring with UI actions, BL rules, and audit logs</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPaused(!isPaused)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                  isPaused
                    ? 'bg-green-100 text-green-700 border border-green-300'
                    : 'bg-red-100 text-red-700 border border-red-300'
                }`}
              >
                {isPaused ? (
                  <>
                    <Play className="w-4 h-4" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="w-4 h-4" />
                    Pause
                  </>
                )}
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
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Event Type</label>
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value as EventType | 'all')}
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Events</option>
                    <option value="arrival">Patient Arrival</option>
                    <option value="triage_complete">Triage Complete</option>
                    <option value="ews_high">EWS Alert</option>
                    <option value="med_order">Medication Order</option>
                    <option value="bcma_fail">BCMA Failure</option>
                    <option value="reassess_due">Reassessment Due</option>
                    <option value="disposition_ready">Disposition Ready</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Severity</label>
                  <select
                    value={filterSeverity}
                    onChange={(e) => setFilterSeverity(e.target.value as EventSeverity | 'all')}
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Severities</option>
                    <option value="info">Info</option>
                    <option value="success">Success</option>
                    <option value="warning">Warning</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="flex h-[calc(100vh-180px)]">
        {/* Left: Event Timeline */}
        <div className="w-2/5 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Event Timeline</h2>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-md">
                {filteredEvents.length} events
              </span>
            </div>

            <div className="space-y-3">
              {filteredEvents.map((event, idx) => {
                const EventIcon = getEventIcon(event.type);
                const SeverityIcon = getSeverityIcon(event.severity);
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
                      {idx < filteredEvents.length - 1 && (
                        <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gray-200" />
                      )}

                      <div className="p-4 rounded-lg border border-gray-200 bg-white">
                        <div className="flex items-start gap-3">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${getSeverityColor(event.severity)}`}>
                            <EventIcon className="w-5 h-5" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div>
                                <span className="text-sm font-semibold text-gray-900">{getEventTypeLabel(event.type)}</span>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className={`px-2 py-0.5 text-xs font-bold rounded border ${getSeverityColor(event.severity)}`}>
                                    {event.severity.toUpperCase()}
                                  </span>
                                  <span className="text-xs text-gray-500">{formatRelativeTime(event.timestamp)}</span>
                                </div>
                              </div>
                            </div>

                            <div className="text-xs text-gray-600 mb-2">
                              <div className="font-medium text-gray-900">{event.patient}</div>
                              <div className="font-mono text-gray-500">{event.patientId}</div>
                            </div>

                            <div className="text-xs text-gray-700 line-clamp-2">
                              {event.description}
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

        {/* Right: Event Details */}
        <div className="flex-1 overflow-y-auto">
          {selectedEvent ? (
            <div className="p-6 space-y-6">
              {/* Event Header */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {React.createElement(getEventIcon(selectedEvent.type), {
                      className: 'w-6 h-6 text-gray-700',
                    })}
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">{getEventTypeLabel(selectedEvent.type)}</h2>
                      <p className="text-sm text-gray-500">{selectedEvent.description}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1.5 text-xs font-bold rounded-md border flex items-center gap-2 ${getSeverityColor(selectedEvent.severity)}`}>
                    {React.createElement(getSeverityIcon(selectedEvent.severity), {
                      className: 'w-4 h-4',
                    })}
                    {selectedEvent.severity.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Timestamp</div>
                    <div className="text-sm font-semibold text-gray-900">{formatTimestamp(selectedEvent.timestamp)}</div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Patient</div>
                    <div className="text-sm font-semibold text-gray-900">{selectedEvent.patient}</div>
                    <div className="text-xs font-mono text-gray-500">{selectedEvent.patientId}</div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Actor</div>
                    <div className="text-sm font-semibold text-gray-900">{selectedEvent.actor}</div>
                  </div>
                </div>
              </div>

              {/* Event Flow Chain */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-6">Event Processing Chain</h3>

                <div className="space-y-6">
                  {/* Step 1: Event Triggered */}
                  <div className="relative">
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Zap className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="w-0.5 h-16 bg-blue-300 my-2" />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">Step 1: Event Triggered</div>
                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-center gap-2 mb-2">
                            {React.createElement(getEventIcon(selectedEvent.type), {
                              className: 'w-4 h-4 text-blue-600',
                            })}
                            <span className="text-sm font-bold text-blue-900">{getEventTypeLabel(selectedEvent.type)}</span>
                          </div>
                          <p className="text-sm text-blue-800">{selectedEvent.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 2: UI Action */}
                  <div className="relative">
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                          {React.createElement(selectedEvent.uiActionIcon, {
                            className: 'w-5 h-5 text-purple-600',
                          })}
                        </div>
                        <div className="w-0.5 h-16 bg-purple-300 my-2" />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-semibold text-purple-600 uppercase tracking-wide mb-1">Step 2: UI Action</div>
                        <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-bold text-purple-900">{selectedEvent.uiAction}</span>
                            <ArrowRight className="w-4 h-4 text-purple-600" />
                          </div>
                          <p className="text-sm text-purple-800">
                            System automatically executed UI action in response to event
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: BL Rule */}
                  <div className="relative">
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                          <Shield className="w-5 h-5 text-red-600" />
                        </div>
                        <div className="w-0.5 h-16 bg-red-300 my-2" />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-semibold text-red-600 uppercase tracking-wide mb-1">Step 3: BL Rule Enforcement</div>
                        <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Shield className="w-4 h-4 text-red-600" />
                            <span className="text-sm font-bold text-red-900">{selectedEvent.blRule}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-red-700 bg-red-100 px-2 py-1 rounded border border-red-300">
                              {selectedEvent.blRuleId}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 4: BT Log */}
                  <div className="relative">
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <FileCheck className="w-5 h-5 text-green-600" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-semibold text-green-600 uppercase tracking-wide mb-1">Step 4: Audit Log Created</div>
                        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="flex items-center gap-2 mb-2">
                                <FileCheck className="w-4 h-4 text-green-600" />
                                <span className="text-sm font-bold text-green-900">Business Transaction Log</span>
                              </div>
                              <span className="text-xs font-mono text-green-700 bg-green-100 px-2 py-1 rounded border border-green-300">
                                {selectedEvent.btLogId}
                              </span>
                            </div>
                            <button className="px-3 py-1.5 bg-green-600 text-white text-xs font-semibold rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2">
                              <ExternalLink className="w-3 h-3" />
                              View Log
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Event Metadata */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Activity className="w-5 h-5 text-gray-700" />
                  <h3 className="text-sm font-semibold text-gray-900">Event Metadata</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(selectedEvent.metadata).map(([key, value]) => (
                    <div key={key} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="text-xs font-medium text-gray-500 mb-1">{key}</div>
                      <div className="text-sm font-semibold text-gray-900">{value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Link2 className="w-5 h-5 text-gray-700" />
                  <h3 className="text-sm font-semibold text-gray-900">Quick Actions</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button className="px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-lg hover:bg-blue-200 transition-colors flex items-center gap-2 border border-blue-300">
                    <User className="w-4 h-4" />
                    View Patient Record
                  </button>
                  <button className="px-4 py-2 bg-purple-100 text-purple-700 text-sm font-medium rounded-lg hover:bg-purple-200 transition-colors flex items-center gap-2 border border-purple-300">
                    <Shield className="w-4 h-4" />
                    View BL Rule Details
                  </button>
                  <button className="px-4 py-2 bg-green-100 text-green-700 text-sm font-medium rounded-lg hover:bg-green-200 transition-colors flex items-center gap-2 border border-green-300">
                    <FileCheck className="w-4 h-4" />
                    Open Audit Trail
                  </button>
                  <button className="px-4 py-2 bg-red-100 text-red-700 text-sm font-medium rounded-lg hover:bg-red-200 transition-colors flex items-center gap-2 border border-red-300">
                    <RefreshCw className="w-4 h-4" />
                    Replay Event
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Zap className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Select an event to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
