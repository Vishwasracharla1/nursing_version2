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
  UserCheck,
  CreditCard,
  FileText,
} from 'lucide-react';

type EventType =
  | 'appointment_checkin'
  | 'vitals_screening'
  | 'provider_consult'
  | 'prescription_issued'
  | 'lab_order'
  | 'checkout'
  | 'follow_up_scheduled'
  | 'insurance_verification';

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
    timestamp: Date.now() - 540000,
    type: 'appointment_checkin',
    severity: 'info',
    patient: 'Martinez, Lisa',
    patientId: 'OP-89012',
    actor: 'Reception Desk',
    description: 'Patient checked in for 9:00 AM appointment with Dr. Chen - Annual physical',
    uiAction: 'Update Check-in Status',
    uiActionIcon: UserCheck,
    blRule: 'BL-CHECKIN-001: Check-in Within 15 Minutes of Appointment',
    blRuleId: 'BL-CHECKIN-001',
    btLogId: 'BT-OP-2024-001-CHK',
    metadata: {
      'Appointment Time': '09:00 AM',
      'Check-in Time': '08:55 AM',
      'Provider': 'Dr. Chen',
      'Visit Type': 'Annual Physical',
    },
  },
  {
    id: 'evt-002',
    timestamp: Date.now() - 510000,
    type: 'insurance_verification',
    severity: 'success',
    patient: 'Martinez, Lisa',
    patientId: 'OP-89012',
    actor: 'Insurance Verification System',
    description: 'Insurance eligibility verified: Blue Cross PPO active, copay $25',
    uiAction: 'Collect Copayment',
    uiActionIcon: CreditCard,
    blRule: 'BL-INS-001: Verify Insurance Before Visit',
    blRuleId: 'BL-INS-001',
    btLogId: 'BT-OP-2024-001-INS',
    metadata: {
      'Insurance': 'Blue Cross PPO',
      'Status': 'Active',
      'Copay': '$25',
      'Deductible Met': 'Yes',
    },
  },
  {
    id: 'evt-003',
    timestamp: Date.now() - 480000,
    type: 'vitals_screening',
    severity: 'success',
    patient: 'Martinez, Lisa',
    patientId: 'OP-89012',
    actor: 'Johnson, Sarah MA',
    description: 'Pre-visit vitals completed: BP 118/76, Temp 98.4°F, all within normal limits',
    uiAction: 'Review Vitals',
    uiActionIcon: Heart,
    blRule: 'BL-VITALS-001: Pre-Visit Screening Required',
    blRuleId: 'BL-VITALS-001',
    btLogId: 'BT-OP-2024-001-VIT',
    metadata: {
      'BP': '118/76 mmHg',
      'Temp': '98.4°F',
      'HR': '72 bpm',
      'Weight': '145 lbs',
    },
  },
  {
    id: 'evt-004',
    timestamp: Date.now() - 450000,
    type: 'provider_consult',
    severity: 'info',
    patient: 'Martinez, Lisa',
    patientId: 'OP-89012',
    actor: 'Dr. Chen, MD',
    description: 'Provider consultation started: Annual physical examination in progress',
    uiAction: 'Access Patient Chart',
    uiActionIcon: FileText,
    blRule: 'BL-CONSULT-001: Documentation During Visit',
    blRuleId: 'BL-CONSULT-001',
    btLogId: 'BT-OP-2024-001-CON',
    metadata: {
      'Provider': 'Dr. Chen, MD',
      'Visit Start': '09:15 AM',
      'Exam Type': 'Annual Physical',
      'Chief Complaint': 'Routine checkup',
    },
  },
  {
    id: 'evt-005',
    timestamp: Date.now() - 420000,
    type: 'lab_order',
    severity: 'info',
    patient: 'Martinez, Lisa',
    patientId: 'OP-89012',
    actor: 'Dr. Chen, MD',
    description: 'Lab orders placed: Lipid panel, CBC, HbA1c for routine screening',
    uiAction: 'Print Lab Requisition',
    uiActionIcon: FileCheck,
    blRule: 'BL-LAB-001: Electronic Lab Orders Required',
    blRuleId: 'BL-LAB-001',
    btLogId: 'BT-OP-2024-001-LAB',
    metadata: {
      'Tests': 'Lipid Panel, CBC, HbA1c',
      'Priority': 'Routine',
      'Fasting': 'Required',
      'Lab Location': 'Quest Diagnostics',
    },
  },
  {
    id: 'evt-006',
    timestamp: Date.now() - 390000,
    type: 'prescription_issued',
    severity: 'warning',
    patient: 'Thompson, Sarah',
    patientId: 'OP-89012',
    actor: 'Dr. Chen, MD',
    description: 'Severe symptoms detected: Patient needs hospital admission → IP for CHF',
    uiAction: 'Initiate Hospital Admission',
    uiActionIcon: AlertTriangle,
    blRule: 'BL-ADMIT-001: OP to IP Transfer Protocol',
    blRuleId: 'BL-ADMIT-001',
    btLogId: 'BT-OP-2024-002-ADM',
    metadata: {
      'Assessment': 'CHF Exacerbation',
      'Decision': 'Direct Admission',
      'Patient Flow': 'OP-89012 → IP-45123',
      'Admitting Unit': 'Cardiology Ward A',
    },
  },
  {
    id: 'evt-007',
    timestamp: Date.now() - 360000,
    type: 'follow_up_scheduled',
    severity: 'success',
    patient: 'Garcia, Carlos',
    patientId: 'OP-89025',
    actor: 'Scheduler',
    description: 'Post-discharge follow-up from IP-45130: 2-week cardiology check-up',
    uiAction: 'Send Appointment Reminder',
    uiActionIcon: Calendar,
    blRule: 'BL-FOLLOWUP-001: Schedule Follow-up Before Discharge',
    blRuleId: 'BL-FOLLOWUP-001',
    btLogId: 'BT-OP-2024-003-FU',
    metadata: {
      'Follow-up Date': 'December 15, 2024',
      'Time': '10:00 AM',
      'Patient Flow': 'IP-45130 → OP-89025 (Follow-up)',
      'Previous Admission': 'CHF Management',
    },
  },
  {
    id: 'evt-008',
    timestamp: Date.now() - 330000,
    type: 'checkout',
    severity: 'success',
    patient: 'Martinez, Lisa',
    patientId: 'OP-89012',
    actor: 'Reception Desk',
    description: 'Patient checkout completed: Copay collected, follow-up scheduled, instructions provided',
    uiAction: 'Complete Visit Summary',
    uiActionIcon: CheckCircle2,
    blRule: 'BL-CHECKOUT-001: Complete Checkout Process',
    blRuleId: 'BL-CHECKOUT-001',
    btLogId: 'BT-OP-2024-001-OUT',
    metadata: {
      'Checkout Time': '09:45 AM',
      'Copay Collected': '$25',
      'Next Appointment': 'Scheduled',
      'Instructions': 'Provided',
    },
  },
  {
    id: 'evt-009',
    timestamp: Date.now() - 300000,
    type: 'appointment_checkin',
    severity: 'warning',
    patient: 'Garcia, Michael',
    patientId: 'OP-89015',
    actor: 'Reception Desk',
    description: 'Late check-in: Patient arrived 25 minutes late for 10:00 AM appointment',
    uiAction: 'Reschedule or Accommodate',
    uiActionIcon: AlertTriangle,
    blRule: 'BL-CHECKIN-002: Late Arrival Policy',
    blRuleId: 'BL-CHECKIN-002',
    btLogId: 'BT-OP-2024-004-CHK',
    metadata: {
      'Scheduled Time': '10:00 AM',
      'Check-in Time': '10:25 AM',
      'Minutes Late': '25',
      'Action': 'Provider notified',
    },
  },
  {
    id: 'evt-010',
    timestamp: Date.now() - 270000,
    type: 'provider_consult',
    severity: 'warning',
    patient: 'Martinez, Rosa',
    patientId: 'OP-89020',
    actor: 'Dr. Rodriguez, Orthopedic Surgeon',
    description: 'Surgical consult: Hip replacement scheduled, will admit day before → IP → OR',
    uiAction: 'Schedule Surgery & Pre-Admission',
    uiActionIcon: Calendar,
    blRule: 'BL-SURG-001: Surgical Scheduling Protocol',
    blRuleId: 'BL-SURG-001',
    btLogId: 'BT-OP-2024-006-SURG',
    metadata: {
      'Surgery Type': 'Total Hip Replacement',
      'Surgery Date': 'December 20, 2024',
      'Patient Flow': 'OP-89020 → IP-45131 → OR-78904 → IP',
      'Pre-Admit Date': 'December 19, 2024',
    },
  },
  {
    id: 'evt-011',
    timestamp: Date.now() - 240000,
    type: 'follow_up_scheduled',
    severity: 'info',
    patient: 'Wilson, Emma',
    patientId: 'OP-89030',
    actor: 'Surgical Scheduler',
    description: 'Post-operative follow-up: Patient recovered from appendectomy (OR-78903)',
    uiAction: 'Schedule Post-Op Visit',
    uiActionIcon: Calendar,
    blRule: 'BL-FOLLOWUP-002: Post-Surgical Follow-up',
    blRuleId: 'BL-FOLLOWUP-002',
    btLogId: 'BT-OP-2024-007-POSTOP',
    metadata: {
      'Previous Flow': 'ED → OR-78903 → IP → Discharge',
      'Follow-up': 'OP-89030 (Post-op check)',
      'Surgery Date': '2 weeks ago',
      'Appointment': 'Wound check & suture removal',
    },
  },
];

export default function OPEventStream() {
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
      case 'appointment_checkin': return UserCheck;
      case 'vitals_screening': return Heart;
      case 'provider_consult': return User;
      case 'prescription_issued': return Pill;
      case 'lab_order': return FileCheck;
      case 'checkout': return CheckCircle2;
      case 'follow_up_scheduled': return Calendar;
      case 'insurance_verification': return CreditCard;
    }
  };

  const getEventTypeLabel = (type: EventType) => {
    switch (type) {
      case 'appointment_checkin': return 'Appointment Check-in';
      case 'vitals_screening': return 'Vitals Screening';
      case 'provider_consult': return 'Provider Consultation';
      case 'prescription_issued': return 'Prescription Issued';
      case 'lab_order': return 'Lab Order';
      case 'checkout': return 'Patient Checkout';
      case 'follow_up_scheduled': return 'Follow-up Scheduled';
      case 'insurance_verification': return 'Insurance Verification';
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
              <div className="p-2 bg-emerald-500 rounded-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Out-Patient Event Stream</h1>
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
                    ? 'bg-emerald-100 text-emerald-700'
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
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="all">All Events</option>
                    <option value="appointment_checkin">Appointment Check-in</option>
                    <option value="vitals_screening">Vitals Screening</option>
                    <option value="provider_consult">Provider Consultation</option>
                    <option value="prescription_issued">Prescription Issued</option>
                    <option value="lab_order">Lab Order</option>
                    <option value="checkout">Patient Checkout</option>
                    <option value="follow_up_scheduled">Follow-up Scheduled</option>
                    <option value="insurance_verification">Insurance Verification</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">Severity</label>
                  <select
                    value={filterSeverity}
                    onChange={(e) => setFilterSeverity(e.target.value as EventSeverity | 'all')}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
                          ? 'ring-2 ring-emerald-500 bg-emerald-50'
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
                        className: 'w-8 h-8 text-emerald-600',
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
                    <Shield className="w-5 h-5 text-emerald-600" />
                    Business Law & Compliance
                  </h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                      <div className="flex items-start gap-2">
                        <Shield className="w-4 h-4 text-emerald-600 mt-0.5" />
                        <div>
                          <div className="text-xs font-semibold text-emerald-700 mb-1">{selectedEvent.blRuleId}</div>
                          <div className="text-sm text-slate-700">{selectedEvent.blRule}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Link2 className="w-5 h-5 text-emerald-600" />
                    Blockchain Audit Trail
                  </h3>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 font-mono text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">Log ID:</span>
                      <span className="text-slate-900 font-semibold">{selectedEvent.btLogId}</span>
                    </div>
                    <div className="mt-2 pt-2 border-t border-slate-200">
                      <button className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 text-xs font-medium">
                        <ExternalLink className="w-3 h-3" />
                        View Full Blockchain Record
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-emerald-600" />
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
                    <Zap className="w-5 h-5 text-emerald-600" />
                    Recommended UI Action
                  </h3>
                  <button className="w-full flex items-center justify-between p-4 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 rounded-lg transition-colors group">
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
