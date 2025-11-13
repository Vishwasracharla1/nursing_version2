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
  Calendar,
  ClipboardCheck,
  Users,
  Scissors,
  Droplet,
  Syringe,
  ThermometerSun,
} from 'lucide-react';

type EventType =
  | 'patient_arrival'
  | 'timeout_complete'
  | 'incision'
  | 'specimen_sent'
  | 'count_verified'
  | 'anesthesia_event'
  | 'closure'
  | 'transfer_pacu';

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
    timestamp: Date.now() - 600000,
    type: 'patient_arrival',
    severity: 'info',
    patient: 'Johnson, Patricia',
    patientId: 'OR-78901',
    actor: 'OR Circulating Nurse',
    description: 'Patient from ED (PT-12345) arrived in OR 3 for cholecystectomy, will transfer to IP post-op',
    uiAction: 'Start Pre-Op Checklist',
    uiActionIcon: ClipboardCheck,
    blRule: 'BL-OR-ARR-001: Patient Identification & Site Marking',
    blRuleId: 'BL-OR-ARR-001',
    btLogId: 'BT-OR-2024-001-ARR',
    metadata: {
      'OR Room': 'OR 3',
      'Patient Flow': 'ED → OR-78901 → IP-45132',
      'Procedure': 'Laparoscopic Cholecystectomy',
      'Admission Source': 'Emergency Department',
    },
  },
  {
    id: 'evt-002',
    timestamp: Date.now() - 570000,
    type: 'timeout_complete',
    severity: 'success',
    patient: 'Johnson, Patricia',
    patientId: 'OR-78901',
    actor: 'Dr. Martinez, MD (Surgeon)',
    description: 'Surgical timeout completed: Patient identity, procedure, site verified by entire team',
    uiAction: 'Document Timeout',
    uiActionIcon: Users,
    blRule: 'BL-OR-TIME-001: Universal Timeout Before Incision',
    blRuleId: 'BL-OR-TIME-001',
    btLogId: 'BT-OR-2024-001-TIME',
    metadata: {
      'Patient Verified': 'Yes',
      'Procedure Verified': 'Yes',
      'Site Marked': 'Yes',
      'Team Members': 'All confirmed',
    },
  },
  {
    id: 'evt-003',
    timestamp: Date.now() - 540000,
    type: 'anesthesia_event',
    severity: 'success',
    patient: 'Johnson, Patricia',
    patientId: 'OR-78901',
    actor: 'Dr. Chen, MD (Anesthesiologist)',
    description: 'General anesthesia induced successfully, patient intubated, vitals stable',
    uiAction: 'Monitor Anesthesia',
    uiActionIcon: Heart,
    blRule: 'BL-OR-ANES-001: Anesthesia Documentation Required',
    blRuleId: 'BL-OR-ANES-001',
    btLogId: 'BT-OR-2024-001-ANES',
    metadata: {
      'Induction Time': '07:45:00',
      'ETT Size': '7.0',
      'BP': '118/72 mmHg',
      'HR': '68 bpm',
    },
  },
  {
    id: 'evt-004',
    timestamp: Date.now() - 510000,
    type: 'incision',
    severity: 'info',
    patient: 'Johnson, Patricia',
    patientId: 'OR-78901',
    actor: 'Dr. Martinez, MD',
    description: 'Initial incision made at 07:50, trocar placement beginning for laparoscopic access',
    uiAction: 'Track Procedure Start',
    uiActionIcon: Scissors,
    blRule: 'BL-OR-INC-001: Document Incision Time',
    blRuleId: 'BL-OR-INC-001',
    btLogId: 'BT-OR-2024-001-INC',
    metadata: {
      'Incision Time': '07:50:00',
      'Approach': 'Laparoscopic',
      'Trocar Count': '4',
      'Antibiotic Given': 'Yes - Cefazolin',
    },
  },
  {
    id: 'evt-005',
    timestamp: Date.now() - 480000,
    type: 'count_verified',
    severity: 'success',
    patient: 'Johnson, Patricia',
    patientId: 'OR-78901',
    actor: 'Smith, Jennifer RN',
    description: 'Initial sponge and instrument count verified and documented: All items accounted',
    uiAction: 'Record Count',
    uiActionIcon: ClipboardCheck,
    blRule: 'BL-OR-COUNT-001: Mandatory Initial & Final Counts',
    blRuleId: 'BL-OR-COUNT-001',
    btLogId: 'BT-OR-2024-001-CNT1',
    metadata: {
      'Sponge Count': '10',
      'Instrument Count': '15',
      'Sharps Count': '3',
      'Status': 'Correct',
    },
  },
  {
    id: 'evt-006',
    timestamp: Date.now() - 450000,
    type: 'specimen_sent',
    severity: 'info',
    patient: 'Johnson, Patricia',
    patientId: 'OR-78901',
    actor: 'Smith, Jennifer RN',
    description: 'Gallbladder specimen sent to pathology, labeled and documented per protocol',
    uiAction: 'Track Specimen',
    uiActionIcon: FileCheck,
    blRule: 'BL-OR-SPEC-001: Specimen Labeling & Tracking',
    blRuleId: 'BL-OR-SPEC-001',
    btLogId: 'BT-OR-2024-001-SPEC',
    metadata: {
      'Specimen Type': 'Gallbladder',
      'Container': 'Formalin',
      'Label Verified': 'Yes',
      'Path Request': 'Routine histology',
    },
  },
  {
    id: 'evt-007',
    timestamp: Date.now() - 420000,
    type: 'anesthesia_event',
    severity: 'warning',
    patient: 'Johnson, Patricia',
    patientId: 'OR-78901',
    actor: 'Dr. Chen, MD (Anesthesiologist)',
    description: 'Transient hypotension noted, BP 85/52, treated with phenylephrine bolus',
    uiAction: 'Review Anesthesia Record',
    uiActionIcon: AlertTriangle,
    blRule: 'BL-OR-ANES-002: Document Hemodynamic Events',
    blRuleId: 'BL-OR-ANES-002',
    btLogId: 'BT-OR-2024-001-ANES2',
    metadata: {
      'Event': 'Hypotension',
      'BP Nadir': '85/52 mmHg',
      'Treatment': 'Phenylephrine 100mcg',
      'Response': 'BP normalized to 112/68',
    },
  },
  {
    id: 'evt-008',
    timestamp: Date.now() - 390000,
    type: 'closure',
    severity: 'success',
    patient: 'Johnson, Patricia',
    patientId: 'OR-78901',
    actor: 'Dr. Martinez, MD',
    description: 'Procedure complete, trocar sites closed, final counts verified correct',
    uiAction: 'Complete Procedure Log',
    uiActionIcon: CheckCircle2,
    blRule: 'BL-OR-CLOSE-001: Final Count Before Closure',
    blRuleId: 'BL-OR-CLOSE-001',
    btLogId: 'BT-OR-2024-001-CLOSE',
    metadata: {
      'Closure Time': '08:45:00',
      'Final Count': 'Correct',
      'EBL': '50 mL',
      'Complications': 'None',
    },
  },
  {
    id: 'evt-009',
    timestamp: Date.now() - 360000,
    type: 'transfer_pacu',
    severity: 'success',
    patient: 'Johnson, Patricia',
    patientId: 'OR-78901',
    actor: 'OR Team',
    description: 'Patient stable, transferred to PACU then to IP surgical ward (IP-45132)',
    uiAction: 'Complete PACU Transfer',
    uiActionIcon: Users,
    blRule: 'BL-OR-XFER-001: Structured Handoff to PACU',
    blRuleId: 'BL-OR-XFER-001',
    btLogId: 'BT-OR-2024-001-XFER',
    metadata: {
      'Transfer Time': '08:55:00',
      'Patient Flow': 'OR-78901 → PACU → IP-45132',
      'Aldrete Score': '9',
      'Destination': 'Surgical Ward (IP)',
    },
  },
  {
    id: 'evt-011',
    timestamp: Date.now() - 300000,
    type: 'patient_arrival',
    severity: 'warning',
    patient: 'Wilson, Emma',
    patientId: 'OR-78903',
    actor: 'OR Team',
    description: 'Emergency appendectomy: Patient from ED (PT-12350) - acute appendicitis',
    uiAction: 'Expedite Emergency Case',
    uiActionIcon: AlertTriangle,
    blRule: 'BL-OR-EMERG-001: Emergency Case Protocol',
    blRuleId: 'BL-OR-EMERG-001',
    btLogId: 'BT-OR-2024-003-EMERG',
    metadata: {
      'OR Room': 'OR 5',
      'Patient Flow': 'ED (PT-12350) → OR-78903 → IP',
      'Case Type': 'Emergency',
      'Diagnosis': 'Acute Appendicitis',
    },
  },
  {
    id: 'evt-012',
    timestamp: Date.now() - 270000,
    type: 'patient_arrival',
    severity: 'info',
    patient: 'Martinez, Rosa',
    patientId: 'OR-78904',
    actor: 'Pre-Op Nurse',
    description: 'Scheduled surgery: Patient from IP (IP-45131) for total hip replacement',
    uiAction: 'Begin Surgical Prep',
    uiActionIcon: ClipboardCheck,
    blRule: 'BL-OR-ARR-002: Scheduled Surgery Protocol',
    blRuleId: 'BL-OR-ARR-002',
    btLogId: 'BT-OR-2024-004-ARR',
    metadata: {
      'OR Room': 'OR 2',
      'Patient Flow': 'OP (OP-89020) → IP (IP-45131) → OR-78904 → IP',
      'Surgery Type': 'Elective - Total Hip Replacement',
      'Pre-Admit': 'Completed yesterday',
    },
  },
  {
    id: 'evt-013',
    timestamp: Date.now() - 240000,
    type: 'patient_arrival',
    severity: 'critical',
    patient: 'Taylor, Michael',
    patientId: 'OR-78905',
    actor: 'Trauma Team',
    description: 'Trauma surgery: MVA patient from ED (PT-12351) - multiple injuries, life-threatening',
    uiAction: 'Activate Trauma Protocol',
    uiActionIcon: AlertCircle,
    blRule: 'BL-OR-TRAUMA-001: Level 1 Trauma Protocol',
    blRuleId: 'BL-OR-TRAUMA-001',
    btLogId: 'BT-OR-2024-005-TRAUMA',
    metadata: {
      'OR Room': 'OR 1 (Trauma)',
      'Patient Flow': 'EMS → ED (PT-12351) → OR-78905 → ICU (IP)',
      'Trauma Level': 'Level 1',
      'Injuries': 'Multiple trauma - MVA',
    },
  },
  {
    id: 'evt-010',
    timestamp: Date.now() - 330000,
    type: 'count_verified',
    severity: 'critical',
    patient: 'Wilson, Robert',
    patientId: 'OR-78902',
    actor: 'Davis, Michelle RN',
    description: 'Count discrepancy detected: One sponge unaccounted, X-ray ordered immediately',
    uiAction: 'Initiate Count Protocol',
    uiActionIcon: AlertCircle,
    blRule: 'BL-OR-COUNT-002: Discrepancy Resolution Protocol',
    blRuleId: 'BL-OR-COUNT-002',
    btLogId: 'BT-OR-2024-002-CNT',
    metadata: {
      'Discrepancy': '1 sponge missing',
      'Action': 'X-ray ordered',
      'Status': 'In progress',
      'Team Notified': 'Yes',
    },
  },
];

export default function OREventStream() {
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
      case 'warning': return 'bg-amber-100 text-amber-700 border-amber-300';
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
      case 'patient_arrival': return User;
      case 'timeout_complete': return Users;
      case 'incision': return Scissors;
      case 'specimen_sent': return FileCheck;
      case 'count_verified': return ClipboardCheck;
      case 'anesthesia_event': return Heart;
      case 'closure': return CheckCircle2;
      case 'transfer_pacu': return Users;
    }
  };

  const getEventTypeLabel = (type: EventType) => {
    switch (type) {
      case 'patient_arrival': return 'Patient Arrival';
      case 'timeout_complete': return 'Surgical Timeout';
      case 'incision': return 'Incision';
      case 'specimen_sent': return 'Specimen Sent';
      case 'count_verified': return 'Count Verification';
      case 'anesthesia_event': return 'Anesthesia Event';
      case 'closure': return 'Closure';
      case 'transfer_pacu': return 'Transfer to PACU';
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500 rounded-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Operating Room Event Stream</h1>
                <p className="text-sm text-slate-600">Real-time event monitoring with UI actions, BL rules, and audit logs</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPaused(!isPaused)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isPaused
                    ? 'bg-green-100 hover:bg-green-200 text-green-700'
                    : 'bg-red-100 hover:bg-red-200 text-red-700'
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
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  showFilters
                    ? 'bg-purple-100 text-purple-700'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                <Filter className="w-4 h-4" />
                Filters
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">Event Type</label>
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value as EventType | 'all')}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="all">All Events</option>
                    <option value="patient_arrival">Patient Arrival</option>
                    <option value="timeout_complete">Surgical Timeout</option>
                    <option value="incision">Incision</option>
                    <option value="specimen_sent">Specimen Sent</option>
                    <option value="count_verified">Count Verification</option>
                    <option value="anesthesia_event">Anesthesia Event</option>
                    <option value="closure">Closure</option>
                    <option value="transfer_pacu">Transfer to PACU</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">Severity</label>
                  <select
                    value={filterSeverity}
                    onChange={(e) => setFilterSeverity(e.target.value as EventSeverity | 'all')}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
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

      <div className="max-w-[1800px] mx-auto px-6 py-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-5 bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-slate-900">Event Timeline</h2>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-md">
                  {filteredEvents.length} events
                </span>
              </div>
            </div>

            <div className="overflow-y-auto" style={{ maxHeight: 'calc(100vh - 300px)' }}>
              <div className="p-4 space-y-2">
                {filteredEvents.map((event, idx) => {
                  const EventIcon = getEventIcon(event.type);
                  const SeverityIcon = getSeverityIcon(event.severity);
                  const isSelected = selectedEvent?.id === event.id;

                  return (
                    <button
                      key={event.id}
                      onClick={() => setSelectedEvent(event)}
                      className={`w-full text-left transition-all rounded-lg ${
                        isSelected
                          ? 'ring-2 ring-purple-500 bg-purple-50'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="relative">
                        {idx < filteredEvents.length - 1 && (
                          <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-slate-200" />
                        )}

                        <div className="p-3 border border-slate-200 rounded-lg bg-white">
                          <div className="flex items-start gap-3">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${getSeverityColor(event.severity)}`}>
                              <EventIcon className="w-5 h-5" />
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-1">
                                <div>
                                  <span className="text-sm font-semibold text-slate-900">{getEventTypeLabel(event.type)}</span>
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className={`px-2 py-0.5 text-xs font-semibold rounded ${getSeverityColor(event.severity)}`}>
                                      {event.severity.toUpperCase()}
                                    </span>
                                    <span className="text-xs text-slate-500">{formatRelativeTime(event.timestamp)}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="text-xs text-slate-600 mb-2">
                                <div className="font-medium text-slate-900">{event.patient}</div>
                                <div className="font-mono text-slate-500">{event.patientId}</div>
                              </div>

                              <div className="text-xs text-slate-600">
                                {event.description.substring(0, 80)}...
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
            {selectedEvent ? (
              <>
                <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {React.createElement(getEventIcon(selectedEvent.type), {
                        className: 'w-8 h-8 text-purple-600',
                      })}
                      <div>
                        <h2 className="text-xl font-bold text-slate-900">{getEventTypeLabel(selectedEvent.type)}</h2>
                        <p className="text-sm text-slate-600">{formatTimestamp(selectedEvent.timestamp)}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1.5 text-xs font-semibold rounded-md flex items-center gap-2 ${getSeverityColor(selectedEvent.severity)}`}>
                      {React.createElement(getSeverityIcon(selectedEvent.severity), {
                        className: 'w-4 h-4',
                      })}
                      {selectedEvent.severity.toUpperCase()}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wide">Patient Information</h3>
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="font-semibold text-slate-900">{selectedEvent.patient}</span>
                          </div>
                          <div className="text-right">
                            <span className="font-mono text-slate-600">{selectedEvent.patientId}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wide">Event Description</h3>
                      <p className="text-sm text-slate-700 leading-relaxed">{selectedEvent.description}</p>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wide">Actor</h3>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-700">{selectedEvent.actor}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-purple-600" />
                    Business Law & Compliance
                  </h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="flex items-start gap-2">
                        <Shield className="w-4 h-4 text-purple-600 mt-0.5" />
                        <div>
                          <div className="text-xs font-semibold text-purple-700 mb-1">{selectedEvent.blRuleId}</div>
                          <div className="text-sm text-slate-700">{selectedEvent.blRule}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Link2 className="w-5 h-5 text-purple-600" />
                    Blockchain Audit Trail
                  </h3>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 font-mono text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">Log ID:</span>
                      <span className="text-slate-900 font-semibold">{selectedEvent.btLogId}</span>
                    </div>
                    <div className="mt-2 pt-2 border-t border-slate-200">
                      <button className="flex items-center gap-2 text-purple-600 hover:text-purple-700 text-xs font-medium">
                        <ExternalLink className="w-3 h-3" />
                        View Full Blockchain Record
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-purple-600" />
                    Event Metadata
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(selectedEvent.metadata).map(([key, value]) => (
                      <div key={key} className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wide">{key}</div>
                        <div className="text-sm text-slate-900">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-purple-600" />
                    Recommended UI Action
                  </h3>
                  <button className="w-full flex items-center justify-between p-4 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg transition-colors group">
                    <div className="flex items-center gap-3">
                      {React.createElement(selectedEvent.uiActionIcon, {
                        className: 'w-5 h-5',
                      })}
                      <span className="font-medium">{selectedEvent.uiAction}</span>
                    </div>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-full bg-white border border-slate-200 rounded-lg shadow-sm">
                <div className="text-center p-12">
                  <Zap className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">Select an event to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
