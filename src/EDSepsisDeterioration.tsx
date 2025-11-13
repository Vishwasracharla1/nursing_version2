import React, { useState } from 'react';
import {
  AlertTriangle,
  Activity,
  Heart,
  Thermometer,
  Droplets,
  Wind,
  TrendingUp,
  TrendingDown,
  Clock,
  Bell,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronDown,
  User,
  Zap,
  AlertCircle,
  Shield,
  Timer,
  FileText,
  Syringe,
  FlaskConical,
} from 'lucide-react';

type SepsisStage = 'none' | 'sirs' | 'sepsis' | 'severe-sepsis' | 'septic-shock';
type EWSScore = number;
type InterventionStatus = 'pending' | 'in-progress' | 'completed' | 'overdue';

interface PatientMonitoring {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F';
  location: string;
  sepsisStage: SepsisStage;
  ewsScore: EWSScore;
  sepsisCriteria: {
    temp: { value: number; abnormal: boolean };
    hr: { value: number; abnormal: boolean };
    rr: { value: number; abnormal: boolean };
    wbc: { value: number; abnormal: boolean };
    lactate: { value: number; abnormal: boolean };
    sbp: { value: number; abnormal: boolean };
  };
  suspectedSource?: string;
  timeToDetection: number;
  interventions: SepsisIntervention[];
  trends: VitalTrend[];
  lastUpdated: number;
}

interface SepsisIntervention {
  id: string;
  action: string;
  target: string;
  status: InterventionStatus;
  startTime?: number;
  completedTime?: number;
  performedBy?: string;
}

interface VitalTrend {
  timestamp: number;
  hr: number;
  sbp: number;
  temp: number;
  rr: number;
  spo2: number;
}

const SAMPLE_PATIENTS: PatientMonitoring[] = [
  {
    id: 'PT-001',
    name: 'Margaret Chen',
    age: 68,
    gender: 'F',
    location: 'Acute 2',
    sepsisStage: 'septic-shock',
    ewsScore: 9,
    sepsisCriteria: {
      temp: { value: 38.9, abnormal: true },
      hr: { value: 128, abnormal: true },
      rr: { value: 28, abnormal: true },
      wbc: { value: 18.2, abnormal: true },
      lactate: { value: 4.8, abnormal: true },
      sbp: { value: 78, abnormal: true },
    },
    suspectedSource: 'Urinary tract infection',
    timeToDetection: 45,
    interventions: [
      { id: 'int-1', action: 'Blood cultures', target: 'Before antibiotics', status: 'completed', completedTime: Date.now() - 1800000, performedBy: 'Nurse Davis' },
      { id: 'int-2', action: 'Lactate measurement', target: '< 1 hour', status: 'completed', completedTime: Date.now() - 1500000, performedBy: 'Lab Tech' },
      { id: 'int-3', action: 'Broad-spectrum antibiotics', target: '< 1 hour', status: 'in-progress', startTime: Date.now() - 600000, performedBy: 'Nurse Davis' },
      { id: 'int-4', action: 'IV fluid bolus 30ml/kg', target: '< 3 hours', status: 'in-progress', startTime: Date.now() - 900000, performedBy: 'Nurse Davis' },
      { id: 'int-5', action: 'Vasopressor initiation', target: 'If MAP < 65', status: 'pending' },
      { id: 'int-6', action: 'ICU notification', target: 'Immediate', status: 'completed', completedTime: Date.now() - 300000, performedBy: 'Dr. Martinez' },
    ],
    trends: [
      { timestamp: Date.now() - 3600000, hr: 92, sbp: 118, temp: 37.8, rr: 18, spo2: 97 },
      { timestamp: Date.now() - 2700000, hr: 105, sbp: 105, temp: 38.2, rr: 22, spo2: 96 },
      { timestamp: Date.now() - 1800000, hr: 118, sbp: 92, temp: 38.6, rr: 26, spo2: 94 },
      { timestamp: Date.now() - 900000, hr: 128, sbp: 78, temp: 38.9, rr: 28, spo2: 93 },
    ],
    lastUpdated: Date.now() - 300000,
  },
  {
    id: 'PT-002',
    name: 'Robert Wilson',
    age: 54,
    gender: 'M',
    location: 'Acute 5',
    sepsisStage: 'severe-sepsis',
    ewsScore: 7,
    sepsisCriteria: {
      temp: { value: 39.2, abnormal: true },
      hr: { value: 115, abnormal: true },
      rr: { value: 24, abnormal: true },
      wbc: { value: 16.5, abnormal: true },
      lactate: { value: 3.2, abnormal: true },
      sbp: { value: 95, abnormal: true },
    },
    suspectedSource: 'Pneumonia',
    timeToDetection: 30,
    interventions: [
      { id: 'int-1', action: 'Blood cultures', target: 'Before antibiotics', status: 'completed', completedTime: Date.now() - 1200000, performedBy: 'Nurse Lee' },
      { id: 'int-2', action: 'Lactate measurement', target: '< 1 hour', status: 'completed', completedTime: Date.now() - 1000000, performedBy: 'Lab Tech' },
      { id: 'int-3', action: 'Broad-spectrum antibiotics', target: '< 1 hour', status: 'completed', completedTime: Date.now() - 800000, performedBy: 'Nurse Lee' },
      { id: 'int-4', action: 'IV fluid bolus 30ml/kg', target: '< 3 hours', status: 'in-progress', startTime: Date.now() - 600000, performedBy: 'Nurse Lee' },
      { id: 'int-5', action: 'Repeat lactate', target: '2-4 hours', status: 'pending' },
    ],
    trends: [
      { timestamp: Date.now() - 3600000, hr: 88, sbp: 125, temp: 38.1, rr: 18, spo2: 95 },
      { timestamp: Date.now() - 2700000, hr: 98, sbp: 112, temp: 38.8, rr: 20, spo2: 94 },
      { timestamp: Date.now() - 1800000, hr: 108, sbp: 102, temp: 39.0, rr: 22, spo2: 93 },
      { timestamp: Date.now() - 900000, hr: 115, sbp: 95, temp: 39.2, rr: 24, spo2: 92 },
    ],
    lastUpdated: Date.now() - 600000,
  },
  {
    id: 'PT-003',
    name: 'Linda Martinez',
    age: 42,
    gender: 'F',
    location: 'Acute 7',
    sepsisStage: 'sirs',
    ewsScore: 4,
    sepsisCriteria: {
      temp: { value: 38.5, abnormal: true },
      hr: { value: 98, abnormal: true },
      rr: { value: 22, abnormal: true },
      wbc: { value: 13.2, abnormal: true },
      lactate: { value: 1.8, abnormal: false },
      sbp: { value: 118, abnormal: false },
    },
    suspectedSource: 'Cellulitis',
    timeToDetection: 15,
    interventions: [
      { id: 'int-1', action: 'Blood cultures', target: 'Before antibiotics', status: 'in-progress', startTime: Date.now() - 300000, performedBy: 'Nurse Thompson' },
      { id: 'int-2', action: 'Lactate measurement', target: '< 1 hour', status: 'completed', completedTime: Date.now() - 400000, performedBy: 'Lab Tech' },
      { id: 'int-3', action: 'Broad-spectrum antibiotics', target: '< 1 hour', status: 'pending' },
    ],
    trends: [
      { timestamp: Date.now() - 3600000, hr: 82, sbp: 122, temp: 37.6, rr: 16, spo2: 98 },
      { timestamp: Date.now() - 2700000, hr: 88, sbp: 120, temp: 38.0, rr: 18, spo2: 97 },
      { timestamp: Date.now() - 1800000, hr: 94, sbp: 119, temp: 38.3, rr: 20, spo2: 97 },
      { timestamp: Date.now() - 900000, hr: 98, sbp: 118, temp: 38.5, rr: 22, spo2: 96 },
    ],
    lastUpdated: Date.now() - 300000,
  },
];

export default function EDSepsisDeterioration() {
  const [patients, setPatients] = useState<PatientMonitoring[]>(SAMPLE_PATIENTS);
  const [selectedPatient, setSelectedPatient] = useState<PatientMonitoring | null>(SAMPLE_PATIENTS[0]);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['criteria', 'interventions']));

  const toggleSection = (section: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(section)) {
        next.delete(section);
      } else {
        next.add(section);
      }
      return next;
    });
  };

  const getSepsisColor = (stage: SepsisStage) => {
    switch (stage) {
      case 'septic-shock': return 'bg-red-600 text-white';
      case 'severe-sepsis': return 'bg-orange-500 text-white';
      case 'sepsis': return 'bg-amber-500 text-white';
      case 'sirs': return 'bg-yellow-500 text-white';
      case 'none': return 'bg-green-500 text-white';
    }
  };

  const getSepsisLabel = (stage: SepsisStage) => {
    switch (stage) {
      case 'septic-shock': return 'Septic Shock';
      case 'severe-sepsis': return 'Severe Sepsis';
      case 'sepsis': return 'Sepsis';
      case 'sirs': return 'SIRS';
      case 'none': return 'No Alert';
    }
  };

  const getEWSColor = (score: EWSScore) => {
    if (score >= 7) return 'bg-red-100 text-red-900 border-red-300';
    if (score >= 5) return 'bg-orange-100 text-orange-900 border-orange-300';
    if (score >= 3) return 'bg-yellow-100 text-yellow-900 border-yellow-300';
    return 'bg-green-100 text-green-900 border-green-300';
  };

  const getInterventionStatus = (intervention: SepsisIntervention) => {
    switch (intervention.status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-gray-100 text-gray-800';
    }
  };

  const updateInterventionStatus = (patientId: string, interventionId: string, status: InterventionStatus) => {
    setPatients(prev => prev.map(p => {
      if (p.id === patientId) {
        return {
          ...p,
          interventions: p.interventions.map(int =>
            int.id === interventionId
              ? {
                  ...int,
                  status,
                  completedTime: status === 'completed' ? Date.now() : int.completedTime,
                  startTime: status === 'in-progress' && !int.startTime ? Date.now() : int.startTime,
                }
              : int
          ),
        };
      }
      return p;
    }));

    if (selectedPatient?.id === patientId) {
      setSelectedPatient(prev => {
        if (!prev) return null;
        return {
          ...prev,
          interventions: prev.interventions.map(int =>
            int.id === interventionId
              ? {
                  ...int,
                  status,
                  completedTime: status === 'completed' ? Date.now() : int.completedTime,
                  startTime: status === 'in-progress' && !int.startTime ? Date.now() : int.startTime,
                }
              : int
          ),
        };
      });
    }
  };

  const stats = {
    totalMonitored: patients.length,
    criticalAlerts: patients.filter(p => p.sepsisStage === 'septic-shock' || p.sepsisStage === 'severe-sepsis').length,
    activeInterventions: patients.reduce((sum, p) => sum + p.interventions.filter(i => i.status === 'in-progress').length, 0),
    avgResponseTime: Math.round(patients.reduce((sum, p) => sum + p.timeToDetection, 0) / patients.length),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Sepsis & Deterioration Alert</h1>
                <p className="text-sm text-gray-600">Early Warning System & Sepsis Protocol Management</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 rounded-lg">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-red-900">{stats.criticalAlerts} Critical Alerts</span>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                <Bell className="w-5 h-5 text-gray-600" />
                {stats.criticalAlerts > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6 max-w-[1920px] mx-auto">
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Patients Monitored</span>
              <Activity className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.totalMonitored}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Critical Alerts</span>
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.criticalAlerts}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Active Interventions</span>
              <Zap className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.activeInterventions}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Avg Response (min)</span>
              <Timer className="w-5 h-5 text-teal-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.avgResponseTime}</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">At-Risk Patients</h2>
              </div>

              <div className="divide-y divide-gray-100 max-h-[calc(100vh-300px)] overflow-y-auto">
                {patients.map((patient) => (
                  <div
                    key={patient.id}
                    onClick={() => setSelectedPatient(patient)}
                    className={`p-4 hover:bg-purple-50 cursor-pointer transition-all ${
                      selectedPatient?.id === patient.id ? 'bg-purple-50 border-l-4 border-purple-500' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`px-3 py-1 rounded-full text-xs font-bold ${getSepsisColor(patient.sepsisStage)}`}>
                        {getSepsisLabel(patient.sepsisStage)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="text-base font-semibold text-gray-900">{patient.name}</h3>
                          <span className={`px-2 py-1 rounded-lg text-sm font-bold border-2 ${getEWSColor(patient.ewsScore)}`}>
                            EWS {patient.ewsScore}
                          </span>
                        </div>
                        <div className="text-xs text-gray-600 space-y-1">
                          <div className="flex items-center gap-2">
                            <User className="w-3 h-3" />
                            <span>{patient.age}{patient.gender} • {patient.id}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-3 h-3" />
                            <span>Location: {patient.location}</span>
                          </div>
                          {patient.suspectedSource && (
                            <div className="flex items-center gap-2">
                              <AlertCircle className="w-3 h-3" />
                              <span className="font-medium">{patient.suspectedSource}</span>
                            </div>
                          )}
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <span className="text-xs text-gray-500">
                            Detection: {patient.timeToDetection}m ago
                          </span>
                          <span className="text-xs text-gray-500">
                            • {patient.interventions.filter(i => i.status === 'completed').length}/{patient.interventions.length} completed
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-2">
            {selectedPatient ? (
              <div className="space-y-4">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 bg-gradient-to-r from-red-500 to-red-600 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold mb-1">{selectedPatient.name}</h2>
                        <div className="flex items-center gap-3 text-sm">
                          <span>{selectedPatient.age}{selectedPatient.gender} • {selectedPatient.id}</span>
                          <span>•</span>
                          <span>{selectedPatient.location}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`inline-block px-4 py-2 rounded-lg text-sm font-bold ${getSepsisColor(selectedPatient.sepsisStage)} shadow-lg`}>
                          {getSepsisLabel(selectedPatient.sepsisStage)}
                        </div>
                        <div className="mt-2">
                          <span className={`inline-block px-3 py-1 rounded-lg text-lg font-bold border-2 ${getEWSColor(selectedPatient.ewsScore)}`}>
                            EWS Score: {selectedPatient.ewsScore}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <button
                      onClick={() => toggleSection('criteria')}
                      className="w-full flex items-center justify-between mb-4 pb-3 border-b border-gray-200"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">SIRS/Sepsis Criteria</h3>
                      {expandedSections.has('criteria') ? (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-500" />
                      )}
                    </button>

                    {expandedSections.has('criteria') && (
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className={`p-4 rounded-lg border-2 ${selectedPatient.sepsisCriteria.temp.abnormal ? 'bg-red-50 border-red-300' : 'bg-green-50 border-green-300'}`}>
                          <div className="flex items-center gap-2 mb-2">
                            <Thermometer className={`w-5 h-5 ${selectedPatient.sepsisCriteria.temp.abnormal ? 'text-red-600' : 'text-green-600'}`} />
                            <span className="text-sm font-medium text-gray-700">Temperature</span>
                          </div>
                          <p className="text-2xl font-bold text-gray-900">{selectedPatient.sepsisCriteria.temp.value}°C</p>
                          <p className="text-xs text-gray-600 mt-1">Normal: 36-38°C</p>
                        </div>

                        <div className={`p-4 rounded-lg border-2 ${selectedPatient.sepsisCriteria.hr.abnormal ? 'bg-red-50 border-red-300' : 'bg-green-50 border-green-300'}`}>
                          <div className="flex items-center gap-2 mb-2">
                            <Heart className={`w-5 h-5 ${selectedPatient.sepsisCriteria.hr.abnormal ? 'text-red-600' : 'text-green-600'}`} />
                            <span className="text-sm font-medium text-gray-700">Heart Rate</span>
                          </div>
                          <p className="text-2xl font-bold text-gray-900">{selectedPatient.sepsisCriteria.hr.value}</p>
                          <p className="text-xs text-gray-600 mt-1">Normal: 60-100 bpm</p>
                        </div>

                        <div className={`p-4 rounded-lg border-2 ${selectedPatient.sepsisCriteria.rr.abnormal ? 'bg-red-50 border-red-300' : 'bg-green-50 border-green-300'}`}>
                          <div className="flex items-center gap-2 mb-2">
                            <Wind className={`w-5 h-5 ${selectedPatient.sepsisCriteria.rr.abnormal ? 'text-red-600' : 'text-green-600'}`} />
                            <span className="text-sm font-medium text-gray-700">Resp Rate</span>
                          </div>
                          <p className="text-2xl font-bold text-gray-900">{selectedPatient.sepsisCriteria.rr.value}</p>
                          <p className="text-xs text-gray-600 mt-1">Normal: 12-20/min</p>
                        </div>

                        <div className={`p-4 rounded-lg border-2 ${selectedPatient.sepsisCriteria.wbc.abnormal ? 'bg-red-50 border-red-300' : 'bg-green-50 border-green-300'}`}>
                          <div className="flex items-center gap-2 mb-2">
                            <FlaskConical className={`w-5 h-5 ${selectedPatient.sepsisCriteria.wbc.abnormal ? 'text-red-600' : 'text-green-600'}`} />
                            <span className="text-sm font-medium text-gray-700">WBC Count</span>
                          </div>
                          <p className="text-2xl font-bold text-gray-900">{selectedPatient.sepsisCriteria.wbc.value}</p>
                          <p className="text-xs text-gray-600 mt-1">Normal: 4-12 K/µL</p>
                        </div>

                        <div className={`p-4 rounded-lg border-2 ${selectedPatient.sepsisCriteria.lactate.abnormal ? 'bg-red-50 border-red-300' : 'bg-green-50 border-green-300'}`}>
                          <div className="flex items-center gap-2 mb-2">
                            <Droplets className={`w-5 h-5 ${selectedPatient.sepsisCriteria.lactate.abnormal ? 'text-red-600' : 'text-green-600'}`} />
                            <span className="text-sm font-medium text-gray-700">Lactate</span>
                          </div>
                          <p className="text-2xl font-bold text-gray-900">{selectedPatient.sepsisCriteria.lactate.value}</p>
                          <p className="text-xs text-gray-600 mt-1">Normal: {'<'} 2.0 mmol/L</p>
                        </div>

                        <div className={`p-4 rounded-lg border-2 ${selectedPatient.sepsisCriteria.sbp.abnormal ? 'bg-red-50 border-red-300' : 'bg-green-50 border-green-300'}`}>
                          <div className="flex items-center gap-2 mb-2">
                            <Activity className={`w-5 h-5 ${selectedPatient.sepsisCriteria.sbp.abnormal ? 'text-red-600' : 'text-green-600'}`} />
                            <span className="text-sm font-medium text-gray-700">Systolic BP</span>
                          </div>
                          <p className="text-2xl font-bold text-gray-900">{selectedPatient.sepsisCriteria.sbp.value}</p>
                          <p className="text-xs text-gray-600 mt-1">Normal: {'>'} 90 mmHg</p>
                        </div>
                      </div>
                    )}

                    {selectedPatient.suspectedSource && (
                      <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertCircle className="w-5 h-5 text-amber-600" />
                          <h4 className="text-sm font-semibold text-amber-900">Suspected Source of Infection</h4>
                        </div>
                        <p className="text-sm text-amber-800">{selectedPatient.suspectedSource}</p>
                      </div>
                    )}

                    <button
                      onClick={() => toggleSection('interventions')}
                      className="w-full flex items-center justify-between mb-4 pb-3 border-b border-gray-200"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">Sepsis Bundle Interventions</h3>
                      {expandedSections.has('interventions') ? (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-500" />
                      )}
                    </button>

                    {expandedSections.has('interventions') && (
                      <div className="space-y-3">
                        {selectedPatient.interventions.map((intervention) => (
                          <div
                            key={intervention.id}
                            className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-purple-300 transition-all"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="text-base font-semibold text-gray-900">{intervention.action}</h4>
                                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getInterventionStatus(intervention)}`}>
                                    {intervention.status.replace('-', ' ').toUpperCase()}
                                  </span>
                                </div>
                                <p className="text-sm text-gray-600">Target: {intervention.target}</p>
                                {intervention.performedBy && (
                                  <p className="text-xs text-gray-500 mt-1">By: {intervention.performedBy}</p>
                                )}
                              </div>
                              <div className="flex gap-2">
                                {intervention.status === 'pending' && (
                                  <button
                                    onClick={() => updateInterventionStatus(selectedPatient.id, intervention.id, 'in-progress')}
                                    className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white text-xs font-medium rounded transition-all"
                                  >
                                    Start
                                  </button>
                                )}
                                {intervention.status === 'in-progress' && (
                                  <button
                                    onClick={() => updateInterventionStatus(selectedPatient.id, intervention.id, 'completed')}
                                    className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white text-xs font-medium rounded transition-all"
                                  >
                                    Complete
                                  </button>
                                )}
                                {intervention.status === 'completed' && (
                                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Vital Signs Trend</h3>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4">
                      {selectedPatient.trends.map((trend, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                          <div className="text-xs text-gray-500 w-16">
                            {new Date(trend.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                          <div className="flex-1 grid grid-cols-5 gap-3">
                            <div className="text-center">
                              <p className="text-xs text-gray-500 mb-1">HR</p>
                              <p className="text-sm font-bold text-gray-900">{trend.hr}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-gray-500 mb-1">SBP</p>
                              <p className="text-sm font-bold text-gray-900">{trend.sbp}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-gray-500 mb-1">Temp</p>
                              <p className="text-sm font-bold text-gray-900">{trend.temp}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-gray-500 mb-1">RR</p>
                              <p className="text-sm font-bold text-gray-900">{trend.rr}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs text-gray-500 mb-1">SpO2</p>
                              <p className="text-sm font-bold text-gray-900">{trend.spo2}%</p>
                            </div>
                          </div>
                          <div>
                            {idx > 0 && (
                              <div className="flex items-center gap-1">
                                {trend.hr > selectedPatient.trends[idx - 1].hr ? (
                                  <TrendingUp className="w-4 h-4 text-red-500" />
                                ) : (
                                  <TrendingDown className="w-4 h-4 text-green-500" />
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                <AlertTriangle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Patient Selected</h3>
                <p className="text-sm text-gray-600">Select a patient from the list to view sepsis criteria and manage interventions</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
