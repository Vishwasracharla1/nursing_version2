import React, { useState } from 'react';
import {
  Activity,
  Heart,
  Thermometer,
  Wind,
  Droplets,
  AlertTriangle,
  CheckCircle2,
  Clock,
  User,
  Bot,
  TrendingUp,
  TrendingDown,
  Bell,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Scale,
  Ruler,
} from 'lucide-react';

interface VitalSigns {
  bp: string;
  bpSystolic: number;
  bpDiastolic: number;
  hr: number;
  rr: number;
  temp: number;
  spo2: number;
  weight: number;
  height: number;
  bmi: number;
  painScore: number;
  timestamp: string;
}

interface Patient {
  id: string;
  name: string;
  mrn: string;
  age: number;
  sex: string;
  appointmentTime: string;
  provider: string;
  triageStatus: 'pending' | 'in-progress' | 'completed';
  esi: number | null;
  chiefComplaint: string;
  vitals: VitalSigns | null;
  alerts: string[];
  history: string[];
}

const patients: Patient[] = [
  {
    id: 'PT-001',
    name: 'Ahmed Al-Mansouri',
    mrn: '12345678',
    age: 58,
    sex: 'Male',
    appointmentTime: '09:00',
    provider: 'Dr. Sarah Khan',
    triageStatus: 'completed',
    esi: 3,
    chiefComplaint: 'Follow-up for diabetes management',
    vitals: {
      bp: '138/88',
      bpSystolic: 138,
      bpDiastolic: 88,
      hr: 82,
      rr: 16,
      temp: 37.1,
      spo2: 98,
      weight: 85,
      height: 175,
      bmi: 27.8,
      painScore: 0,
      timestamp: '10 min ago',
    },
    alerts: ['Elevated BP - stage 1 hypertension'],
    history: ['Type 2 Diabetes', 'Hypertension', 'Dyslipidemia'],
  },
  {
    id: 'PT-002',
    name: 'Fatima Hassan',
    mrn: '87654321',
    age: 42,
    sex: 'Female',
    appointmentTime: '09:15',
    provider: 'Dr. Sarah Khan',
    triageStatus: 'in-progress',
    esi: null,
    chiefComplaint: 'Persistent cough for 2 weeks',
    vitals: null,
    alerts: [],
    history: [],
  },
  {
    id: 'PT-003',
    name: 'Mohammed Khalid',
    mrn: '11223344',
    age: 72,
    sex: 'Male',
    appointmentTime: '09:30',
    provider: 'Dr. Sarah Khan',
    triageStatus: 'completed',
    esi: 2,
    chiefComplaint: 'Chest pain, onset 2 hours ago',
    vitals: {
      bp: '165/100',
      bpSystolic: 165,
      bpDiastolic: 100,
      hr: 102,
      rr: 22,
      temp: 37.3,
      spo2: 94,
      weight: 92,
      height: 172,
      bmi: 31.1,
      painScore: 7,
      timestamp: '5 min ago',
    },
    alerts: ['Severe hypertension', 'Tachycardia', 'Low SpO2', 'High pain score - chest pain'],
    history: ['CAD', 'Previous MI', 'Hypertension', 'Type 2 Diabetes'],
  },
  {
    id: 'PT-004',
    name: 'Sara Abdullah',
    mrn: '55667788',
    age: 28,
    sex: 'Female',
    appointmentTime: '09:45',
    provider: 'Dr. Sarah Khan',
    triageStatus: 'pending',
    esi: null,
    chiefComplaint: 'Routine prenatal check-up',
    vitals: null,
    alerts: [],
    history: ['G2P1', '28 weeks pregnant'],
  },
];

export default function OPTriageVitals() {
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [expandedPatient, setExpandedPatient] = useState<string | null>(null);
  const [patientList, setPatientList] = useState<Patient[]>(patients);

  const selectedPt = patientList.find(p => p.id === selectedPatient);

  const getESIColor = (esi: number | null) => {
    if (!esi) return { bg: 'bg-gray-50', text: 'text-gray-700', badge: 'bg-gray-500' };
    switch (esi) {
      case 1: return { bg: 'bg-red-50', text: 'text-red-700', badge: 'bg-red-600' };
      case 2: return { bg: 'bg-orange-50', text: 'text-orange-700', badge: 'bg-orange-500' };
      case 3: return { bg: 'bg-amber-50', text: 'text-amber-700', badge: 'bg-amber-500' };
      case 4: return { bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-green-500' };
      case 5: return { bg: 'bg-blue-50', text: 'text-blue-700', badge: 'bg-blue-500' };
      default: return { bg: 'bg-gray-50', text: 'text-gray-700', badge: 'bg-gray-500' };
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500' };
      case 'in-progress': return { bg: 'bg-blue-50', border: 'border-blue-200', badge: 'bg-blue-500' };
      case 'completed': return { bg: 'bg-teal-50', border: 'border-teal-200', badge: 'bg-teal-500' };
      default: return { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500' };
    }
  };

  const getVitalStatus = (vital: string, value: number) => {
    if (vital === 'bpSystolic') {
      if (value >= 180) return { status: 'critical', color: 'text-red-700' };
      if (value >= 140) return { status: 'abnormal', color: 'text-amber-700' };
      if (value >= 120) return { status: 'elevated', color: 'text-yellow-700' };
      return { status: 'normal', color: 'text-teal-700' };
    }
    if (vital === 'hr') {
      if (value >= 120 || value <= 50) return { status: 'critical', color: 'text-red-700' };
      if (value >= 100 || value <= 60) return { status: 'abnormal', color: 'text-amber-700' };
      return { status: 'normal', color: 'text-teal-700' };
    }
    if (vital === 'spo2') {
      if (value <= 90) return { status: 'critical', color: 'text-red-700' };
      if (value <= 94) return { status: 'abnormal', color: 'text-amber-700' };
      return { status: 'normal', color: 'text-teal-700' };
    }
    if (vital === 'temp') {
      if (value >= 39 || value <= 35) return { status: 'critical', color: 'text-red-700' };
      if (value >= 38 || value <= 36) return { status: 'abnormal', color: 'text-amber-700' };
      return { status: 'normal', color: 'text-teal-700' };
    }
    return { status: 'normal', color: 'text-teal-700' };
  };

  const pendingCount = patientList.filter(p => p.triageStatus === 'pending').length;
  const inProgressCount = patientList.filter(p => p.triageStatus === 'in-progress').length;
  const completedCount = patientList.filter(p => p.triageStatus === 'completed').length;
  const alertsCount = patientList.reduce((acc, p) => acc + p.alerts.length, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Triage & Vitals</h1>
                <p className="text-sm text-gray-600">Fast Track & Clinical Screening</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
              <Bot className="w-4 h-4" />
              AI Vitals Analysis
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 py-6 space-y-6">
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Pending</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{pendingCount}</span>
            </div>
            <p className="text-xs text-gray-600">Awaiting triage</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">In Progress</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{inProgressCount}</span>
            </div>
            <p className="text-xs text-gray-600">Assessment ongoing</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-medium text-gray-700">Completed</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{completedCount}</span>
            </div>
            <p className="text-xs text-gray-600">Ready for provider</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">Alerts</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{alertsCount}</span>
            </div>
            <p className="text-xs text-gray-600">Abnormal findings</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">Patient Queue</h2>

            {patientList.map((pt) => {
              const statusColors = getStatusColor(pt.triageStatus);
              const esiColors = getESIColor(pt.esi);
              const isExpanded = expandedPatient === pt.id;

              return (
                <div
                  key={pt.id}
                  className={`border rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden cursor-pointer ${
                    selectedPatient === pt.id
                      ? 'border-primary-500 bg-primary-50'
                      : `${statusColors.border} bg-white`
                  }`}
                >
                  <div className="p-4" onClick={() => setSelectedPatient(pt.id)}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-gray-400">{pt.id}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${statusColors.badge}`}>
                            {pt.triageStatus.toUpperCase().replace('-', ' ')}
                          </span>
                          {pt.esi && (
                            <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${esiColors.badge}`}>
                              ESI-{pt.esi}
                            </span>
                          )}
                          {pt.alerts.length > 0 && (
                            <span className="px-2 py-0.5 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              {pt.alerts.length}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{pt.name}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span>{pt.age}yo {pt.sex}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {pt.appointmentTime}
                          </span>
                          <span>{pt.provider}</span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedPatient(isExpanded ? null : pt.id);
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

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3">
                      <p className="text-xs text-gray-600 mb-1">Chief Complaint</p>
                      <p className="text-sm font-medium text-gray-900">{pt.chiefComplaint}</p>
                    </div>

                    {pt.vitals && (
                      <div className="grid grid-cols-4 gap-2">
                        <div className={`bg-white border border-gray-200 rounded-lg p-2 ${getVitalStatus('bpSystolic', pt.vitals.bpSystolic).color}`}>
                          <p className="text-xs text-gray-600">BP</p>
                          <p className="text-sm font-bold">{pt.vitals.bp}</p>
                        </div>
                        <div className={`bg-white border border-gray-200 rounded-lg p-2 ${getVitalStatus('hr', pt.vitals.hr).color}`}>
                          <p className="text-xs text-gray-600">HR</p>
                          <p className="text-sm font-bold">{pt.vitals.hr}</p>
                        </div>
                        <div className={`bg-white border border-gray-200 rounded-lg p-2 ${getVitalStatus('spo2', pt.vitals.spo2).color}`}>
                          <p className="text-xs text-gray-600">SpO2</p>
                          <p className="text-sm font-bold">{pt.vitals.spo2}%</p>
                        </div>
                        <div className={`bg-white border border-gray-200 rounded-lg p-2 ${getVitalStatus('temp', pt.vitals.temp).color}`}>
                          <p className="text-xs text-gray-600">Temp</p>
                          <p className="text-sm font-bold">{pt.vitals.temp}°C</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {isExpanded && (
                    <div className="px-4 pb-4 border-t border-gray-200 pt-3 bg-gray-50">
                      {pt.vitals && (
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-gray-900 mb-2">Complete Vitals</h4>
                          <div className="grid grid-cols-3 gap-2 text-xs">
                            <div className="bg-white border border-gray-200 rounded-lg p-2">
                              <p className="text-gray-600">Respiratory Rate</p>
                              <p className="text-sm font-bold text-gray-900">{pt.vitals.rr} /min</p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-2">
                              <p className="text-gray-600">Weight</p>
                              <p className="text-sm font-bold text-gray-900">{pt.vitals.weight} kg</p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-2">
                              <p className="text-gray-600">Height</p>
                              <p className="text-sm font-bold text-gray-900">{pt.vitals.height} cm</p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-2">
                              <p className="text-gray-600">BMI</p>
                              <p className="text-sm font-bold text-gray-900">{pt.vitals.bmi}</p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-2">
                              <p className="text-gray-600">Pain Score</p>
                              <p className="text-sm font-bold text-gray-900">{pt.vitals.painScore}/10</p>
                            </div>
                            <div className="bg-white border border-gray-200 rounded-lg p-2">
                              <p className="text-gray-600">Recorded</p>
                              <p className="text-sm font-bold text-gray-900">{pt.vitals.timestamp}</p>
                            </div>
                          </div>
                        </div>
                      )}
                      {pt.history.length > 0 && (
                        <div className="mb-3">
                          <h4 className="text-sm font-semibold text-gray-900 mb-2">Medical History</h4>
                          <div className="flex flex-wrap gap-2">
                            {pt.history.map((item, idx) => (
                              <span key={idx} className="px-2 py-1 bg-gray-100 border border-gray-200 rounded-lg text-xs text-gray-700">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {pt.alerts.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold text-amber-900 mb-2">Clinical Alerts</h4>
                          {pt.alerts.map((alert, idx) => (
                            <div key={idx} className="bg-amber-100 border border-amber-200 rounded-lg p-2 mb-1">
                              <p className="text-xs text-amber-900 flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3" />
                                {alert}
                              </p>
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
            {selectedPt ? (
              <div className="bg-white border border-gray-200 rounded-xl shadow-card overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-mono text-gray-400">{selectedPt.id}</span>
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-1">{selectedPt.name}</h2>
                  <p className="text-sm text-gray-600 mb-6">{selectedPt.age}yo {selectedPt.sex} • MRN: {selectedPt.mrn}</p>

                  <div className="space-y-4">
                    {selectedPt.vitals ? (
                      <>
                        <div className="border-t border-gray-200 pt-4">
                          <h3 className="text-sm font-semibold text-gray-900 mb-3">Vital Signs Summary</h3>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <div className="flex items-center gap-2">
                                <Heart className="w-5 h-5 text-red-500" />
                                <span className="text-sm font-medium text-gray-700">Blood Pressure</span>
                              </div>
                              <span className={`text-lg font-bold ${getVitalStatus('bpSystolic', selectedPt.vitals.bpSystolic).color}`}>
                                {selectedPt.vitals.bp}
                              </span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <div className="flex items-center gap-2">
                                <Activity className="w-5 h-5 text-pink-500" />
                                <span className="text-sm font-medium text-gray-700">Heart Rate</span>
                              </div>
                              <span className={`text-lg font-bold ${getVitalStatus('hr', selectedPt.vitals.hr).color}`}>
                                {selectedPt.vitals.hr} bpm
                              </span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <div className="flex items-center gap-2">
                                <Droplets className="w-5 h-5 text-blue-500" />
                                <span className="text-sm font-medium text-gray-700">SpO2</span>
                              </div>
                              <span className={`text-lg font-bold ${getVitalStatus('spo2', selectedPt.vitals.spo2).color}`}>
                                {selectedPt.vitals.spo2}%
                              </span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <div className="flex items-center gap-2">
                                <Thermometer className="w-5 h-5 text-orange-500" />
                                <span className="text-sm font-medium text-gray-700">Temperature</span>
                              </div>
                              <span className={`text-lg font-bold ${getVitalStatus('temp', selectedPt.vitals.temp).color}`}>
                                {selectedPt.vitals.temp}°C
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                                <User className="w-4 h-4 text-white" />
                              </div>
                              <span>Nurse Action</span>
                            </div>

                            <button className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                              Update Vitals
                            </button>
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
                                VitalGuard AI
                              </div>
                              <div className="text-xs text-gray-600">
                                Auto-ingestion from devices; EWS calculation active
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-center py-8">
                          <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                          <p className="text-gray-500 mb-4">No vitals recorded yet</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                                <User className="w-4 h-4 text-white" />
                              </div>
                              <span>Nurse Action</span>
                            </div>

                            <button className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                              Start Triage
                            </button>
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
                                TriageAI
                              </div>
                              <div className="text-xs text-gray-600">
                                ESI calculation & risk stratification
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-gray-200 rounded-xl shadow-card p-12 text-center">
                <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Select a patient to view vitals</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
