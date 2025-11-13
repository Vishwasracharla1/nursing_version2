import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  User,
  CreditCard,
  AlertCircle,
  Users,
  Bell,
  Bot,
  ChevronDown,
  ChevronUp,
  Sparkles,
  FileText,
  Phone,
  Mail,
  MapPin,
  Activity,
} from 'lucide-react';

interface Appointment {
  id: string;
  patientName: string;
  mrn: string;
  dob: string;
  phone: string;
  appointmentTime: string;
  appointmentType: string;
  provider: string;
  clinic: string;
  status: 'scheduled' | 'waiting' | 'checked-in' | 'triage' | 'with-provider' | 'checkout' | 'completed';
  waitTime: number;
  insuranceVerified: boolean;
  insurance: string;
  copay: number;
  chiefComplaint?: string;
  vitals?: {
    bp: string;
    hr: number;
    temp: number;
    spo2: number;
  };
  alerts: string[];
}

const appointments: Appointment[] = [
  {
    id: 'APT-001',
    patientName: 'Ahmed Al-Mansouri',
    mrn: '12345678',
    dob: '1965-03-15',
    phone: '+971-50-123-4567',
    appointmentTime: '09:00',
    appointmentType: 'Follow-up',
    provider: 'Dr. Sarah Khan',
    clinic: 'Internal Medicine',
    status: 'checked-in',
    waitTime: 12,
    insuranceVerified: true,
    insurance: 'Emirates Health Insurance',
    copay: 50,
    chiefComplaint: 'Follow-up for diabetes management',
    alerts: ['Chronic condition: Type 2 Diabetes'],
  },
  {
    id: 'APT-002',
    patientName: 'Fatima Hassan',
    mrn: '87654321',
    dob: '1982-07-22',
    phone: '+971-55-987-6543',
    appointmentTime: '09:15',
    appointmentType: 'New Patient',
    provider: 'Dr. Sarah Khan',
    clinic: 'Internal Medicine',
    status: 'with-provider',
    waitTime: 8,
    insuranceVerified: true,
    insurance: 'Daman Insurance',
    copay: 100,
    chiefComplaint: 'Persistent cough for 2 weeks',
    vitals: {
      bp: '128/82',
      hr: 76,
      temp: 37.2,
      spo2: 98,
    },
    alerts: [],
  },
  {
    id: 'APT-003',
    patientName: 'Mohammed Khalid',
    mrn: '11223344',
    dob: '1950-11-08',
    phone: '+971-52-555-1234',
    appointmentTime: '09:30',
    appointmentType: 'Chronic Care',
    provider: 'Dr. Sarah Khan',
    clinic: 'Internal Medicine',
    status: 'triage',
    waitTime: 5,
    insuranceVerified: false,
    insurance: 'Self-Pay',
    copay: 0,
    chiefComplaint: 'Hypertension check-up',
    vitals: {
      bp: '158/95',
      hr: 88,
      temp: 36.8,
      spo2: 96,
    },
    alerts: ['Insurance verification pending', 'Elevated BP - monitor'],
  },
  {
    id: 'APT-004',
    patientName: 'Sara Abdullah',
    mrn: '55667788',
    dob: '1990-05-30',
    phone: '+971-56-789-0123',
    appointmentTime: '09:45',
    appointmentType: 'Routine Check-up',
    provider: 'Dr. Sarah Khan',
    clinic: 'Internal Medicine',
    status: 'waiting',
    waitTime: 0,
    insuranceVerified: true,
    insurance: 'Abu Dhabi Health Insurance',
    copay: 50,
    alerts: [],
  },
];

export default function OPAppointmentFlow() {
  const [selectedAppointment, setSelectedAppointment] = useState<string | null>(null);
  const [expandedAppointment, setExpandedAppointment] = useState<string | null>(null);
  const [appointmentList, setAppointmentList] = useState<Appointment[]>(appointments);

  const selectedApt = appointmentList.find(a => a.id === selectedAppointment);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-700', badge: 'bg-gray-500' };
      case 'waiting':
        return { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', badge: 'bg-blue-500' };
      case 'checked-in':
        return { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-700', badge: 'bg-teal-500' };
      case 'triage':
        return { bg: 'bg-primary-50', border: 'border-primary-200', text: 'text-primary-700', badge: 'bg-primary-500' };
      case 'with-provider':
        return { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', badge: 'bg-amber-500' };
      case 'checkout':
        return { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', badge: 'bg-green-500' };
      case 'completed':
        return { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-700', badge: 'bg-gray-500' };
      default:
        return { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-700', badge: 'bg-gray-500' };
    }
  };

  const advanceStatus = (appointmentId: string) => {
    setAppointmentList(prev => prev.map(apt => {
      if (apt.id !== appointmentId) return apt;

      const statusFlow: Appointment['status'][] = ['scheduled', 'waiting', 'checked-in', 'triage', 'with-provider', 'checkout', 'completed'];
      const currentIndex = statusFlow.indexOf(apt.status);
      const nextStatus = currentIndex < statusFlow.length - 1 ? statusFlow[currentIndex + 1] : apt.status;

      return { ...apt, status: nextStatus };
    }));
  };

  const avgWaitTime = appointmentList.reduce((acc, apt) => acc + apt.waitTime, 0) / appointmentList.length;

  const checkedInCount = appointmentList.filter(a => a.status === 'checked-in').length;
  const triageCount = appointmentList.filter(a => a.status === 'triage').length;
  const withProviderCount = appointmentList.filter(a => a.status === 'with-provider').length;
  const alertsCount = appointmentList.reduce((acc, apt) => acc + apt.alerts.length, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Appointment Flow</h1>
                <p className="text-sm text-gray-600">Check-in to Checkout Tracking</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
              <Bot className="w-4 h-4" />
              AI Flow Optimizer
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 py-6 space-y-6">
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-medium text-gray-700">Checked In</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{checkedInCount}</span>
            </div>
            <p className="text-xs text-gray-600">Ready for triage</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary-600" />
                <span className="text-sm font-medium text-gray-700">In Triage</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{triageCount}</span>
            </div>
            <p className="text-xs text-gray-600">Vitals & assessment</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">With Provider</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{withProviderCount}</span>
            </div>
            <p className="text-xs text-gray-600">In consultation</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Avg Wait</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{Math.round(avgWaitTime)}</span>
            </div>
            <p className="text-xs text-gray-600">minutes</p>
          </div>
        </div>

        {alertsCount > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-amber-900">{alertsCount} Active Alerts</h3>
                <p className="text-xs text-amber-700">Requires attention across appointments</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">Patient Flow Board</h2>

            {appointmentList.map((apt) => {
              const colors = getStatusColor(apt.status);
              const isExpanded = expandedAppointment === apt.id;

              return (
                <div
                  key={apt.id}
                  className={`border rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden cursor-pointer ${
                    selectedAppointment === apt.id
                      ? 'border-primary-500 bg-primary-50'
                      : `${colors.border} bg-white`
                  }`}
                >
                  <div className="p-4" onClick={() => setSelectedAppointment(apt.id)}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-gray-400">{apt.id}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${colors.badge}`}>
                            {apt.status.toUpperCase().replace('-', ' ')}
                          </span>
                          {apt.alerts.length > 0 && (
                            <span className="px-2 py-0.5 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              {apt.alerts.length}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{apt.patientName}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {apt.appointmentTime}
                          </span>
                          <span>{apt.appointmentType}</span>
                          <span>{apt.provider}</span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedAppointment(isExpanded ? null : apt.id);
                        }}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="flex items-center gap-2 text-xs">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">Wait Time</p>
                          <p className="font-semibold text-gray-900">{apt.waitTime} min</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <CreditCard className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">Insurance</p>
                          <p className="font-semibold text-gray-900">
                            {apt.insuranceVerified ? 'Verified' : 'Pending'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">Copay</p>
                          <p className="font-semibold text-gray-900">AED {apt.copay}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-4 pb-4 border-t border-gray-200 pt-3 bg-gray-50">
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <p className="text-gray-600 mb-1">MRN</p>
                          <p className="text-gray-900 font-medium">{apt.mrn}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 mb-1">Date of Birth</p>
                          <p className="text-gray-900 font-medium">{apt.dob}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 mb-1">Phone</p>
                          <p className="text-gray-900 font-medium">{apt.phone}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 mb-1">Insurance</p>
                          <p className="text-gray-900 font-medium">{apt.insurance}</p>
                        </div>
                      </div>
                      {apt.chiefComplaint && (
                        <div className="mt-3">
                          <p className="text-gray-600 mb-1 text-xs">Chief Complaint</p>
                          <p className="text-gray-900 font-medium text-sm">{apt.chiefComplaint}</p>
                        </div>
                      )}
                      {apt.vitals && (
                        <div className="mt-3 grid grid-cols-4 gap-2">
                          <div className="bg-white border border-gray-200 rounded-lg p-2">
                            <p className="text-xs text-gray-600">BP</p>
                            <p className="text-sm font-bold text-gray-900">{apt.vitals.bp}</p>
                          </div>
                          <div className="bg-white border border-gray-200 rounded-lg p-2">
                            <p className="text-xs text-gray-600">HR</p>
                            <p className="text-sm font-bold text-gray-900">{apt.vitals.hr}</p>
                          </div>
                          <div className="bg-white border border-gray-200 rounded-lg p-2">
                            <p className="text-xs text-gray-600">Temp</p>
                            <p className="text-sm font-bold text-gray-900">{apt.vitals.temp}°C</p>
                          </div>
                          <div className="bg-white border border-gray-200 rounded-lg p-2">
                            <p className="text-xs text-gray-600">SpO2</p>
                            <p className="text-sm font-bold text-gray-900">{apt.vitals.spo2}%</p>
                          </div>
                        </div>
                      )}
                      {apt.alerts.length > 0 && (
                        <div className="mt-3">
                          <p className="text-amber-700 font-semibold text-xs mb-2">Alerts:</p>
                          {apt.alerts.map((alert, idx) => (
                            <div key={idx} className="bg-amber-100 border border-amber-200 rounded-lg p-2 mb-1">
                              <p className="text-xs text-amber-900">{alert}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="space-y-6">
            {selectedApt ? (
              <div className="bg-white border border-gray-200 rounded-xl shadow-card overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-mono text-gray-400">{selectedApt.id}</span>
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-1">{selectedApt.patientName}</h2>
                  <p className="text-sm text-gray-600 mb-6">{selectedApt.clinic}</p>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                            <User className="w-4 h-4 text-white" />
                          </div>
                          <span>Staff Action</span>
                        </div>

                        {selectedApt.status === 'scheduled' && (
                          <button
                            onClick={() => advanceStatus(selectedApt.id)}
                            className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                          >
                            Mark as Waiting
                          </button>
                        )}
                        {selectedApt.status === 'waiting' && (
                          <button
                            onClick={() => advanceStatus(selectedApt.id)}
                            className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                          >
                            Check In Patient
                          </button>
                        )}
                        {selectedApt.status === 'checked-in' && (
                          <button
                            onClick={() => advanceStatus(selectedApt.id)}
                            className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                          >
                            Start Triage
                          </button>
                        )}
                        {selectedApt.status === 'triage' && (
                          <button
                            onClick={() => advanceStatus(selectedApt.id)}
                            className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                          >
                            Send to Provider
                          </button>
                        )}
                        {selectedApt.status === 'with-provider' && (
                          <button
                            onClick={() => advanceStatus(selectedApt.id)}
                            className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                          >
                            Start Checkout
                          </button>
                        )}
                        {selectedApt.status === 'checkout' && (
                          <button
                            onClick={() => advanceStatus(selectedApt.id)}
                            className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-green-500 hover:bg-green-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                          >
                            Complete Visit
                          </button>
                        )}
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                            <Bot className="w-4 h-4 text-white" />
                          </div>
                          <span>AI Agent</span>
                        </div>

                        <div className="p-3 bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-xl">
                          <div className="text-xs font-semibold text-primary-600 mb-1">
                            Flow Optimizer
                          </div>
                          <div className="text-xs text-gray-600">
                            {selectedApt.status === 'waiting' && 'Insurance verification in progress'}
                            {selectedApt.status === 'checked-in' && 'Triage room assignment ready'}
                            {selectedApt.status === 'triage' && 'Vitals auto-ingestion active'}
                            {selectedApt.status === 'with-provider' && 'Documentation assist enabled'}
                            {selectedApt.status === 'checkout' && 'Auto-generate visit summary'}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4 mt-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">Contact Information</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Phone className="w-4 h-4" />
                          <span>{selectedApt.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <FileText className="w-4 h-4" />
                          <span>MRN: {selectedApt.mrn}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span>DOB: {selectedApt.dob}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-gray-200 rounded-xl shadow-card p-12 text-center">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Select an appointment to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
