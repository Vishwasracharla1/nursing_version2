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
  Bed,
  ClipboardCheck,
  Users,
  Syringe,
} from 'lucide-react';

type EventType =
  | 'admission'
  | 'vitals_recorded'
  | 'ews_alert'
  | 'med_administered'
  | 'bcma_verify'
  | 'handoff'
  | 'discharge_ready'
  | 'bed_transfer';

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
    timestamp: Date.now() - 480000,
    type: 'admission',
    severity: 'info',
    patient: 'Thompson, Sarah',
    patientId: 'IP-45123',
    actor: 'Admissions Coordinator',
    description: 'Patient admitted from OP Cardiology to Ward A, Bed 214 for CHF exacerbation',
    uiAction: 'Complete Admission Checklist',
    uiActionIcon: ClipboardCheck,
    blRule: 'BL-ADM-001: Admission Checklist Within 2 Hours',
    blRuleId: 'BL-ADM-001',
    btLogId: 'BT-IP-2024-001-ADM',
    metadata: {
      'Ward': 'Ward A, Bed 214',
      'Admission Source': 'OP-89012 (Cardiology)',
      'Patient Flow': 'OP → IP-45123',
      'Diagnosis': 'CHF Exacerbation',
    },
  },
  {
    id: 'evt-002',
    timestamp: Date.now() - 450000,
    type: 'vitals_recorded',
    severity: 'success',
    patient: 'Thompson, Sarah',
    patientId: 'IP-45123',
    actor: 'Martinez, Luis RN',
    description: 'Baseline vitals documented: BP 135/85, HR 92, SpO2 94% on 2L O2',
    uiAction: 'Review Vital Trends',
    uiActionIcon: Heart,
    blRule: 'BL-VITALS-001: Baseline Vitals on Admission',
    blRuleId: 'BL-VITALS-001',
    btLogId: 'BT-IP-2024-001-VIT',
    metadata: {
      'BP': '135/85 mmHg',
      'Heart Rate': '92 bpm',
      'SpO2': '94% on 2L O2',
      'Temp': '37.2°C',
    },
  },
  {
    id: 'evt-003',
    timestamp: Date.now() - 420000,
    type: 'ews_alert',
    severity: 'warning',
    patient: 'Johnson, Michael',
    patientId: 'IP-45124',
    actor: 'VitalGuard AI Agent',
    description: 'EWS score 5 (elevated): Increased respiratory rate and decreased SpO2',
    uiAction: 'Notify Rapid Response Team',
    uiActionIcon: TrendingUp,
    blRule: 'BL-EWS-001: EWS ≥5 Requires Immediate Escalation',
    blRuleId: 'BL-EWS-001',
    btLogId: 'BT-IP-2024-002-EWS',
    metadata: {
      'EWS Score': '5',
      'RR': '28/min',
      'SpO2': '89% on RA',
      'Action Taken': 'RRT Notified',
    },
  },
  {
    id: 'evt-004',
    timestamp: Date.now() - 390000,
    type: 'med_administered',
    severity: 'success',
    patient: 'Davis, Patricia',
    patientId: 'IP-45125',
    actor: 'Chen, Amy RN',
    description: 'Furosemide 40mg IV administered via BCMA with dual-RN verification',
    uiAction: 'Document Administration',
    uiActionIcon: Pill,
    blRule: 'BL-MED-001: High-Alert Med Dual Verification',
    blRuleId: 'BL-MED-001',
    btLogId: 'BT-IP-2024-003-MED',
    metadata: {
      'Medication': 'Furosemide 40mg IV',
      'Time': '07:15:00',
      'Dual Verification': 'Chen, Amy RN & Park, Jane RN',
      'BCMA': 'Verified',
    },
  },
  {
    id: 'evt-005',
    timestamp: Date.now() - 360000,
    type: 'bcma_verify',
    severity: 'critical',
    patient: 'Brown, Robert',
    patientId: 'IP-45126',
    actor: 'Smith, Jennifer RN',
    description: 'BCMA verification failed: Medication barcode mismatch detected',
    uiAction: 'Resolve Barcode Issue',
    uiActionIcon: XCircle,
    blRule: 'BL-MED-002: BCMA Scan Required for All Medications',
    blRuleId: 'BL-MED-002',
    btLogId: 'BT-IP-2024-004-BCMA',
    metadata: {
      'Error Type': 'Barcode Mismatch',
      'Expected Med': 'Metoprolol 50mg',
      'Scanned Med': 'Metformin 500mg',
      'Status': 'Administration Blocked',
    },
  },
  {
    id: 'evt-006',
    timestamp: Date.now() - 330000,
    type: 'handoff',
    severity: 'info',
    patient: 'Wilson, Elizabeth',
    patientId: 'IP-45127',
    actor: 'Taylor, Mark RN (Day Shift)',
    description: 'ISBAR handoff completed to evening shift nurse',
    uiAction: 'View Handoff Notes',
    uiActionIcon: Users,
    blRule: 'BL-HANDOFF-001: ISBAR Required for All Shift Changes',
    blRuleId: 'BL-HANDOFF-001',
    btLogId: 'BT-IP-2024-005-HAND',
    metadata: {
      'Shift': 'Day to Evening',
      'From': 'Taylor, Mark RN',
      'To': 'Garcia, Maria RN',
      'ISBAR Complete': 'Yes',
    },
  },
  {
    id: 'evt-007',
    timestamp: Date.now() - 300000,
    type: 'vitals_recorded',
    severity: 'success',
    patient: 'Anderson, James',
    patientId: 'IP-45128',
    actor: 'Rodriguez, Carlos RN',
    description: 'Q4H vitals recorded: Stable, no significant changes from baseline',
    uiAction: 'Continue Monitoring',
    uiActionIcon: Heart,
    blRule: 'BL-VITALS-002: Q4H Vitals for High Acuity',
    blRuleId: 'BL-VITALS-002',
    btLogId: 'BT-IP-2024-006-VIT',
    metadata: {
      'BP': '128/78 mmHg',
      'Heart Rate': '76 bpm',
      'SpO2': '97% on RA',
      'Next Vitals Due': '11:30:00',
    },
  },
  {
    id: 'evt-008',
    timestamp: Date.now() - 270000,
    type: 'bed_transfer',
    severity: 'info',
    patient: 'Miller, Nancy',
    patientId: 'IP-45129',
    actor: 'Bed Management System',
    description: 'Patient transferred from ICU to Ward B, Bed 308 - step-down',
    uiAction: 'Update Care Plan',
    uiActionIcon: Bed,
    blRule: 'BL-TRANSFER-001: Transfer Documentation Required',
    blRuleId: 'BL-TRANSFER-001',
    btLogId: 'BT-IP-2024-007-XFER',
    metadata: {
      'From': 'ICU Bed 12',
      'To': 'Ward B Bed 308',
      'Transfer Time': '08:15:00',
      'Reason': 'Clinical improvement - step-down',
    },
  },
  {
    id: 'evt-009',
    timestamp: Date.now() - 240000,
    type: 'discharge_ready',
    severity: 'success',
    patient: 'Garcia, Carlos',
    patientId: 'IP-45130',
    actor: 'Dr. Williams, MD',
    description: 'Discharge orders signed, follow-up scheduled → OP Cardiology in 2 weeks',
    uiAction: 'Complete Discharge Process',
    uiActionIcon: CheckCircle2,
    blRule: 'BL-DISCH-001: Discharge Before Noon Initiative',
    blRuleId: 'BL-DISCH-001',
    btLogId: 'BT-IP-2024-008-DSCH',
    metadata: {
      'Discharge Time': '09:00:00',
      'Discharge To': 'Home',
      'Patient Flow': 'IP → OP-89025 (Follow-up)',
      'Follow-up': 'OP Cardiology - 2 weeks',
    },
  },
  {
    id: 'evt-011',
    timestamp: Date.now() - 180000,
    type: 'admission',
    severity: 'info',
    patient: 'Smith, John',
    patientId: 'IP-45123',
    actor: 'Transfer Coordinator',
    description: 'Patient transferred from ED PT-12345 to Telemetry (Tele-205)',
    uiAction: 'Complete ED Handoff',
    uiActionIcon: ClipboardCheck,
    blRule: 'BL-ADM-002: ED to IP Transfer Documentation',
    blRuleId: 'BL-ADM-002',
    btLogId: 'BT-IP-2024-009-XFER',
    metadata: {
      'Transfer From': 'ED (PT-12345)',
      'Patient Flow': 'ED → IP-45123 (Telemetry)',
      'Diagnosis': 'Chest Pain - Rule out MI',
      'ISBAR Complete': 'Yes',
    },
  },
  {
    id: 'evt-012',
    timestamp: Date.now() - 150000,
    type: 'bed_transfer',
    severity: 'warning',
    patient: 'Martinez, Rosa',
    patientId: 'IP-45131',
    actor: 'Charge Nurse',
    description: 'Pre-op patient being prepared for surgery → OR-78904 (hip replacement)',
    uiAction: 'Prepare OR Transfer',
    uiActionIcon: Bed,
    blRule: 'BL-TRANSFER-002: Pre-Op Transfer Protocol',
    blRuleId: 'BL-TRANSFER-002',
    btLogId: 'BT-IP-2024-010-PREOP',
    metadata: {
      'Current Location': 'IP Ward C',
      'Transfer To': 'OR-78904',
      'Patient Flow': 'IP-45131 → OR → IP (Post-op)',
      'Surgery': 'Total Hip Replacement',
    },
  },
  {
    id: 'evt-013',
    timestamp: Date.now() - 120000,
    type: 'admission',
    severity: 'success',
    patient: 'Johnson, Patricia',
    patientId: 'IP-45132',
    actor: 'PACU Nurse',
    description: 'Post-op patient from OR-78901 (cholecystectomy) transferred to surgical ward',
    uiAction: 'Complete Post-Op Assessment',
    uiActionIcon: ClipboardCheck,
    blRule: 'BL-ADM-003: Post-Op Admission Protocol',
    blRuleId: 'BL-ADM-003',
    btLogId: 'BT-IP-2024-011-POSTOP',
    metadata: {
      'Transfer From': 'OR-78901 via PACU',
      'Patient Flow': 'OR → PACU → IP-45132',
      'Surgery': 'Laparoscopic Cholecystectomy',
      'Post-Op Status': 'Stable',
    },
  },
  {
    id: 'evt-010',
    timestamp: Date.now() - 210000,
    type: 'ews_alert',
    severity: 'critical',
    patient: 'Lee, Susan',
    patientId: 'IP-45133',
    actor: 'VitalGuard AI Agent',
    description: 'Critical EWS: May require emergency surgery or ICU transfer',
    uiAction: 'Activate Rapid Response',
    uiActionIcon: AlertCircle,
    blRule: 'BL-EWS-002: EWS ≥7 Code Blue Standby',
    blRuleId: 'BL-EWS-002',
    btLogId: 'BT-IP-2024-012-EWS',
    metadata: {
      'EWS Score': '8 (Critical)',
      'BP': '82/50 mmHg',
      'Possible Flow': 'IP → OR (Emergency) or ICU',
      'RRT Status': 'Activated',
    },
  },
];

export default function IPEventStream() {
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
      case 'admission': return User;
      case 'vitals_recorded': return Heart;
      case 'ews_alert': return TrendingUp;
      case 'med_administered': return Pill;
      case 'bcma_verify': return Shield;
      case 'handoff': return Users;
      case 'discharge_ready': return CheckCircle2;
      case 'bed_transfer': return Bed;
    }
  };

  const getEventTypeLabel = (type: EventType) => {
    switch (type) {
      case 'admission': return 'Patient Admission';
      case 'vitals_recorded': return 'Vitals Recorded';
      case 'ews_alert': return 'EWS Alert';
      case 'med_administered': return 'Medication Administered';
      case 'bcma_verify': return 'BCMA Verification';
      case 'handoff': return 'Shift Handoff';
      case 'discharge_ready': return 'Discharge Ready';
      case 'bed_transfer': return 'Bed Transfer';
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
              <div className="p-2 bg-blue-500 rounded-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">In-Patient Event Stream</h1>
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
                    ? 'bg-blue-100 text-blue-700'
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
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Events</option>
                    <option value="admission">Patient Admission</option>
                    <option value="vitals_recorded">Vitals Recorded</option>
                    <option value="ews_alert">EWS Alert</option>
                    <option value="med_administered">Medication Administered</option>
                    <option value="bcma_verify">BCMA Verification</option>
                    <option value="handoff">Shift Handoff</option>
                    <option value="discharge_ready">Discharge Ready</option>
                    <option value="bed_transfer">Bed Transfer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">Severity</label>
                  <select
                    value={filterSeverity}
                    onChange={(e) => setFilterSeverity(e.target.value as EventSeverity | 'all')}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                          ? 'ring-2 ring-blue-500 bg-blue-50'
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
                        className: 'w-8 h-8 text-blue-600',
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
                    <Shield className="w-5 h-5 text-blue-600" />
                    Business Law & Compliance
                  </h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-start gap-2">
                        <Shield className="w-4 h-4 text-blue-600 mt-0.5" />
                        <div>
                          <div className="text-xs font-semibold text-blue-700 mb-1">{selectedEvent.blRuleId}</div>
                          <div className="text-sm text-slate-700">{selectedEvent.blRule}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Link2 className="w-5 h-5 text-blue-600" />
                    Blockchain Audit Trail
                  </h3>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 font-mono text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">Log ID:</span>
                      <span className="text-slate-900 font-semibold">{selectedEvent.btLogId}</span>
                    </div>
                    <div className="mt-2 pt-2 border-t border-slate-200">
                      <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-xs font-medium">
                        <ExternalLink className="w-3 h-3" />
                        View Full Blockchain Record
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-600" />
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
                    <Zap className="w-5 h-5 text-blue-600" />
                    Recommended UI Action
                  </h3>
                  <button className="w-full flex items-center justify-between p-4 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors group">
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
