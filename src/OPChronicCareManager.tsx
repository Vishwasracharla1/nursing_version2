import React, { useState } from 'react';
import {
  Heart,
  Bot,
  User,
  CheckCircle2,
  Clock,
  Activity,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Calendar,
  Pill,
  Stethoscope,
  ChevronDown,
  ChevronUp,
  Target,
  Award,
  Bell,
  FileText,
  Phone,
  Mail,
  MessageSquare,
} from 'lucide-react';

interface Vital {
  value: number | string;
  unit: string;
  status: 'normal' | 'elevated' | 'high' | 'critical';
  trend: 'up' | 'down' | 'stable';
  lastReading: string;
}

interface Goal {
  id: string;
  description: string;
  target: string;
  current: string;
  progress: number;
  status: 'on-track' | 'needs-attention' | 'achieved';
  dueDate: string;
}

interface ChronicCondition {
  name: string;
  diagnosisDate: string;
  severity: 'mild' | 'moderate' | 'severe';
  controlled: boolean;
}

interface ChronicCarePatient {
  id: string;
  patientName: string;
  mrn: string;
  age: number;
  sex: string;
  phone: string;
  email: string;
  conditions: ChronicCondition[];
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  lastVisit: string;
  nextVisit: string;
  provider: string;
  careCoordinator: string;
  vitals: {
    hba1c?: Vital;
    bloodPressure?: Vital;
    bmi?: Vital;
    peakFlow?: Vital;
  };
  medications: {
    name: string;
    adherence: number;
  }[];
  goals: Goal[];
  alerts: string[];
  carePlanStatus: 'active' | 'needs-review' | 'overdue';
  monthlyMinutes: number;
  status: 'stable' | 'improving' | 'declining' | 'critical';
}

const chronicCarePatients: ChronicCarePatient[] = [
  {
    id: 'CCM-001',
    patientName: 'Ahmed Al-Mansouri',
    mrn: '12345678',
    age: 58,
    sex: 'Male',
    phone: '+971-50-123-4567',
    email: 'ahmed.almansouri@email.ae',
    conditions: [
      { name: 'Type 2 Diabetes', diagnosisDate: '2019-03-15', severity: 'moderate', controlled: true },
      { name: 'Hypertension', diagnosisDate: '2018-11-20', severity: 'moderate', controlled: true },
      { name: 'Dyslipidemia', diagnosisDate: '2019-06-10', severity: 'mild', controlled: true },
    ],
    riskLevel: 'medium',
    lastVisit: '2 weeks ago',
    nextVisit: '2024-01-15',
    provider: 'Dr. Sarah Khan',
    careCoordinator: 'Nurse Fatima',
    vitals: {
      hba1c: { value: 7.2, unit: '%', status: 'elevated', trend: 'down', lastReading: '1 month ago' },
      bloodPressure: { value: '138/88', unit: 'mmHg', status: 'elevated', trend: 'stable', lastReading: '2 weeks ago' },
      bmi: { value: 27.8, unit: 'kg/m²', status: 'elevated', trend: 'down', lastReading: '2 weeks ago' },
    },
    medications: [
      { name: 'Metformin 1000mg BID', adherence: 95 },
      { name: 'Lisinopril 10mg Daily', adherence: 98 },
      { name: 'Atorvastatin 40mg Daily', adherence: 92 },
    ],
    goals: [
      { id: 'G1', description: 'HbA1c < 7%', target: '<7%', current: '7.2%', progress: 85, status: 'on-track', dueDate: '3 months' },
      { id: 'G2', description: 'Blood Pressure < 130/80', target: '<130/80', current: '138/88', progress: 70, status: 'needs-attention', dueDate: '2 months' },
      { id: 'G3', description: 'Weight loss 5kg', target: '80kg', current: '85kg', progress: 100, status: 'achieved', dueDate: 'Completed' },
    ],
    alerts: ['HbA1c trending down - good progress', 'BP needs adjustment'],
    carePlanStatus: 'active',
    monthlyMinutes: 45,
    status: 'improving',
  },
  {
    id: 'CCM-002',
    patientName: 'Fatima Hassan',
    mrn: '87654321',
    age: 55,
    sex: 'Female',
    phone: '+971-55-987-6543',
    email: 'fatima.hassan@email.ae',
    conditions: [
      { name: 'Asthma', diagnosisDate: '2015-05-10', severity: 'moderate', controlled: false },
      { name: 'Hypertension', diagnosisDate: '2020-02-15', severity: 'moderate', controlled: true },
    ],
    riskLevel: 'high',
    lastVisit: '1 week ago',
    nextVisit: '2024-01-10',
    provider: 'Dr. Sarah Khan',
    careCoordinator: 'Nurse Fatima',
    vitals: {
      bloodPressure: { value: '142/90', unit: 'mmHg', status: 'high', trend: 'up', lastReading: '1 week ago' },
      peakFlow: { value: 320, unit: 'L/min', status: 'elevated', trend: 'down', lastReading: '1 week ago' },
    },
    medications: [
      { name: 'Albuterol HFA 2 puffs PRN', adherence: 75 },
      { name: 'Fluticasone 250mcg BID', adherence: 68 },
      { name: 'Amlodipine 5mg Daily', adherence: 88 },
    ],
    goals: [
      { id: 'G1', description: 'Peak Flow > 400 L/min', target: '>400', current: '320', progress: 50, status: 'needs-attention', dueDate: '6 weeks' },
      { id: 'G2', description: 'Reduce exacerbations to 0', target: '0/month', current: '2/month', progress: 30, status: 'needs-attention', dueDate: '3 months' },
      { id: 'G3', description: 'Medication adherence > 90%', target: '>90%', current: '77%', progress: 60, status: 'needs-attention', dueDate: '1 month' },
    ],
    alerts: ['Poor inhaler adherence - counseling needed', 'Peak flow declining', 'Recent exacerbation 3 days ago'],
    carePlanStatus: 'needs-review',
    monthlyMinutes: 62,
    status: 'declining',
  },
  {
    id: 'CCM-003',
    patientName: 'Mohammed Khalid',
    mrn: '11223344',
    age: 72,
    sex: 'Male',
    phone: '+971-52-555-1234',
    email: 'mohammed.khalid@email.ae',
    conditions: [
      { name: 'Coronary Artery Disease', diagnosisDate: '2020-06-15', severity: 'severe', controlled: true },
      { name: 'Type 2 Diabetes', diagnosisDate: '2018-03-10', severity: 'moderate', controlled: true },
      { name: 'Hypertension', diagnosisDate: '2017-01-20', severity: 'moderate', controlled: true },
      { name: 'Heart Failure', diagnosisDate: '2021-08-05', severity: 'moderate', controlled: true },
    ],
    riskLevel: 'critical',
    lastVisit: '3 days ago',
    nextVisit: '2024-01-08',
    provider: 'Dr. Sarah Khan',
    careCoordinator: 'Nurse Fatima',
    vitals: {
      hba1c: { value: 6.8, unit: '%', status: 'normal', trend: 'stable', lastReading: '1 month ago' },
      bloodPressure: { value: '128/78', unit: 'mmHg', status: 'normal', trend: 'stable', lastReading: '3 days ago' },
      bmi: { value: 31.1, unit: 'kg/m²', status: 'high', trend: 'stable', lastReading: '3 days ago' },
    },
    medications: [
      { name: 'Aspirin 81mg Daily', adherence: 99 },
      { name: 'Clopidogrel 75mg Daily', adherence: 99 },
      { name: 'Atorvastatin 80mg Daily', adherence: 98 },
      { name: 'Metoprolol 50mg BID', adherence: 97 },
      { name: 'Furosemide 40mg Daily', adherence: 96 },
      { name: 'Lisinopril 20mg Daily', adherence: 98 },
    ],
    goals: [
      { id: 'G1', description: 'Maintain HbA1c < 7%', target: '<7%', current: '6.8%', progress: 100, status: 'achieved', dueDate: 'Ongoing' },
      { id: 'G2', description: 'BP < 130/80', target: '<130/80', current: '128/78', progress: 100, status: 'achieved', dueDate: 'Ongoing' },
      { id: 'G3', description: 'No hospitalizations', target: '0', current: '0', progress: 100, status: 'on-track', dueDate: 'This quarter' },
    ],
    alerts: ['High-risk patient - multiple comorbidities', 'Excellent adherence and control'],
    carePlanStatus: 'active',
    monthlyMinutes: 78,
    status: 'stable',
  },
  {
    id: 'CCM-004',
    patientName: 'Sara Abdullah',
    mrn: '55667788',
    age: 45,
    sex: 'Female',
    phone: '+971-56-789-0123',
    email: 'sara.abdullah@email.ae',
    conditions: [
      { name: 'Type 2 Diabetes', diagnosisDate: '2021-09-20', severity: 'mild', controlled: true },
    ],
    riskLevel: 'low',
    lastVisit: '4 weeks ago',
    nextVisit: '2024-02-01',
    provider: 'Dr. Sarah Khan',
    careCoordinator: 'Nurse Fatima',
    vitals: {
      hba1c: { value: 6.5, unit: '%', status: 'normal', trend: 'stable', lastReading: '3 months ago' },
      bloodPressure: { value: '118/75', unit: 'mmHg', status: 'normal', trend: 'stable', lastReading: '4 weeks ago' },
      bmi: { value: 24.5, unit: 'kg/m²', status: 'normal', trend: 'stable', lastReading: '4 weeks ago' },
    },
    medications: [
      { name: 'Metformin 500mg BID', adherence: 94 },
    ],
    goals: [
      { id: 'G1', description: 'Maintain HbA1c < 7%', target: '<7%', current: '6.5%', progress: 100, status: 'achieved', dueDate: 'Ongoing' },
      { id: 'G2', description: 'Exercise 150 min/week', target: '150 min', current: '180 min', progress: 100, status: 'achieved', dueDate: 'Ongoing' },
    ],
    alerts: [],
    carePlanStatus: 'active',
    monthlyMinutes: 25,
    status: 'stable',
  },
];

export default function OPChronicCareManager() {
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [expandedPatient, setExpandedPatient] = useState<string | null>(null);
  const [filterRisk, setFilterRisk] = useState<string>('All');

  const selected = chronicCarePatients.find(p => p.id === selectedPatient);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return { bg: 'bg-teal-50', border: 'border-teal-200', badge: 'bg-teal-500', text: 'text-teal-700' };
      case 'medium': return { bg: 'bg-amber-50', border: 'border-amber-200', badge: 'bg-amber-500', text: 'text-amber-700' };
      case 'high': return { bg: 'bg-orange-50', border: 'border-orange-200', badge: 'bg-orange-500', text: 'text-orange-700' };
      case 'critical': return { bg: 'bg-red-50', border: 'border-red-200', badge: 'bg-red-500', text: 'text-red-700' };
      default: return { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500', text: 'text-gray-700' };
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stable': return { badge: 'bg-teal-500', text: 'text-teal-700' };
      case 'improving': return { badge: 'bg-blue-500', text: 'text-blue-700' };
      case 'declining': return { badge: 'bg-orange-500', text: 'text-orange-700' };
      case 'critical': return { badge: 'bg-red-500', text: 'text-red-700' };
      default: return { badge: 'bg-gray-500', text: 'text-gray-700' };
    }
  };

  const getVitalColor = (status: string) => {
    switch (status) {
      case 'normal': return 'text-teal-600';
      case 'elevated': return 'text-amber-600';
      case 'high': return 'text-orange-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getGoalColor = (status: string) => {
    switch (status) {
      case 'achieved': return { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-700' };
      case 'on-track': return { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700' };
      case 'needs-attention': return { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700' };
      default: return { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-700' };
    }
  };

  const lowRiskCount = chronicCarePatients.filter(p => p.riskLevel === 'low').length;
  const mediumRiskCount = chronicCarePatients.filter(p => p.riskLevel === 'medium').length;
  const highRiskCount = chronicCarePatients.filter(p => p.riskLevel === 'high').length;
  const criticalRiskCount = chronicCarePatients.filter(p => p.riskLevel === 'critical').length;

  const filteredPatients = filterRisk === 'All'
    ? chronicCarePatients
    : chronicCarePatients.filter(p => p.riskLevel === filterRisk.toLowerCase());

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Chronic Care Management</h1>
                <p className="text-sm text-gray-600">Diabetes, Hypertension, Asthma & Complex Care</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
              <Bot className="w-4 h-4" />
              AI Care Coordinator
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
                <span className="text-sm font-medium text-gray-700">Low Risk</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{lowRiskCount}</span>
            </div>
            <p className="text-xs text-gray-600">Well controlled</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">Medium Risk</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{mediumRiskCount}</span>
            </div>
            <p className="text-xs text-gray-600">Needs monitoring</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <span className="text-sm font-medium text-gray-700">High Risk</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{highRiskCount}</span>
            </div>
            <p className="text-xs text-gray-600">Requires intervention</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-gray-700">Critical</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{criticalRiskCount}</span>
            </div>
            <p className="text-xs text-gray-600">Immediate attention</p>
          </div>
        </div>

        <div className="flex gap-2">
          {['All', 'Critical', 'High', 'Medium', 'Low'].map((risk) => (
            <button
              key={risk}
              onClick={() => setFilterRisk(risk)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filterRisk === risk
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {risk} Risk
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">Patient Panel</h2>

            {filteredPatients.map((patient) => {
              const riskColors = getRiskColor(patient.riskLevel);
              const statusColors = getStatusColor(patient.status);
              const isExpanded = expandedPatient === patient.id;

              return (
                <div
                  key={patient.id}
                  className={`border rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden cursor-pointer ${
                    selectedPatient === patient.id
                      ? 'border-primary-500 bg-primary-50'
                      : `${riskColors.border} bg-white`
                  }`}
                >
                  <div className="p-4" onClick={() => setSelectedPatient(patient.id)}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-gray-400">{patient.id}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${riskColors.badge}`}>
                            {patient.riskLevel.toUpperCase()} RISK
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${statusColors.badge}`}>
                            {patient.status.toUpperCase()}
                          </span>
                          {patient.alerts.length > 0 && (
                            <span className="px-2 py-0.5 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold flex items-center gap-1">
                              <Bell className="w-3 h-3" />
                              {patient.alerts.length}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{patient.patientName}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span>{patient.age}yo {patient.sex}</span>
                          <span>{patient.conditions.length} conditions</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {patient.monthlyMinutes} min/month
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedPatient(isExpanded ? null : patient.id);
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

                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {patient.vitals.hba1c && (
                        <div className={`bg-white border border-gray-200 rounded-lg p-2 ${getVitalColor(patient.vitals.hba1c.status)}`}>
                          <p className="text-xs text-gray-600">HbA1c</p>
                          <p className="text-sm font-bold flex items-center gap-1">
                            {patient.vitals.hba1c.value}{patient.vitals.hba1c.unit}
                            {patient.vitals.hba1c.trend === 'down' && <TrendingDown className="w-3 h-3" />}
                            {patient.vitals.hba1c.trend === 'up' && <TrendingUp className="w-3 h-3" />}
                          </p>
                        </div>
                      )}
                      {patient.vitals.bloodPressure && (
                        <div className={`bg-white border border-gray-200 rounded-lg p-2 ${getVitalColor(patient.vitals.bloodPressure.status)}`}>
                          <p className="text-xs text-gray-600">BP</p>
                          <p className="text-sm font-bold flex items-center gap-1">
                            {patient.vitals.bloodPressure.value}
                            {patient.vitals.bloodPressure.trend === 'down' && <TrendingDown className="w-3 h-3" />}
                            {patient.vitals.bloodPressure.trend === 'up' && <TrendingUp className="w-3 h-3" />}
                          </p>
                        </div>
                      )}
                      {patient.vitals.peakFlow && (
                        <div className={`bg-white border border-gray-200 rounded-lg p-2 ${getVitalColor(patient.vitals.peakFlow.status)}`}>
                          <p className="text-xs text-gray-600">Peak Flow</p>
                          <p className="text-sm font-bold flex items-center gap-1">
                            {patient.vitals.peakFlow.value}
                            {patient.vitals.peakFlow.trend === 'down' && <TrendingDown className="w-3 h-3" />}
                            {patient.vitals.peakFlow.trend === 'up' && <TrendingUp className="w-3 h-3" />}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {patient.conditions.map((condition, idx) => (
                        <span
                          key={idx}
                          className={`px-2 py-1 rounded-lg text-xs font-medium ${
                            condition.controlled
                              ? 'bg-teal-100 text-teal-700 border border-teal-200'
                              : 'bg-red-100 text-red-700 border border-red-200'
                          }`}
                        >
                          {condition.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-4 pb-4 border-t border-gray-200 pt-3 bg-gray-50">
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs font-semibold text-gray-700 mb-2">Medications & Adherence</p>
                          <div className="space-y-2">
                            {patient.medications.map((med, idx) => (
                              <div key={idx} className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded-lg">
                                <span className="text-xs text-gray-900">{med.name}</span>
                                <div className="flex items-center gap-2">
                                  <div className="w-20 bg-gray-200 rounded-full h-2">
                                    <div
                                      className={`h-2 rounded-full ${
                                        med.adherence >= 90 ? 'bg-teal-500' :
                                        med.adherence >= 75 ? 'bg-amber-500' :
                                        'bg-red-500'
                                      }`}
                                      style={{ width: `${med.adherence}%` }}
                                    />
                                  </div>
                                  <span className="text-xs font-bold text-gray-900 w-8">{med.adherence}%</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-gray-700 mb-2">Care Goals</p>
                          <div className="space-y-2">
                            {patient.goals.map((goal) => {
                              const goalColors = getGoalColor(goal.status);
                              return (
                                <div key={goal.id} className={`border rounded-lg p-2 ${goalColors.bg} ${goalColors.border}`}>
                                  <div className="flex items-start justify-between mb-1">
                                    <p className="text-xs font-medium text-gray-900">{goal.description}</p>
                                    {goal.status === 'achieved' && <Award className="w-4 h-4 text-teal-600" />}
                                  </div>
                                  <div className="flex items-center justify-between text-xs text-gray-600">
                                    <span>Target: {goal.target} | Current: {goal.current}</span>
                                    <span className={`font-semibold ${goalColors.text}`}>{goal.progress}%</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {patient.alerts.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-amber-900 mb-2">Care Alerts</p>
                            {patient.alerts.map((alert, idx) => (
                              <div key={idx} className="bg-amber-100 border border-amber-200 rounded-lg p-2 mb-1">
                                <p className="text-xs text-amber-900">{alert}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="space-y-6">
            {selected ? (
              <div className="bg-white border border-gray-200 rounded-xl shadow-card overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-mono text-gray-400">{selected.id}</span>
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-1">{selected.patientName}</h2>
                  <p className="text-sm text-gray-600 mb-6">{selected.provider}</p>

                  <div className="space-y-4">
                    <div className="border-t border-gray-200 pt-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">Contact Information</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                          <Phone className="w-4 h-4 text-gray-600" />
                          <span className="text-gray-900">{selected.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                          <Mail className="w-4 h-4 text-gray-600" />
                          <span className="text-gray-900">{selected.email}</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                          <User className="w-4 h-4 text-gray-600" />
                          <span className="text-gray-900">Coordinator: {selected.careCoordinator}</span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">Visit Schedule</h3>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg text-sm">
                          <span className="text-gray-600">Last Visit</span>
                          <span className="text-gray-900 font-medium">{selected.lastVisit}</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-primary-50 border border-primary-200 rounded-lg text-sm">
                          <span className="text-primary-700 flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            Next Visit
                          </span>
                          <span className="text-primary-900 font-bold">{selected.nextVisit}</span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">Current Vitals</h3>
                      <div className="space-y-2">
                        {selected.vitals.hba1c && (
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="text-sm font-medium text-gray-900">HbA1c</p>
                              <p className="text-xs text-gray-600">{selected.vitals.hba1c.lastReading}</p>
                            </div>
                            <span className={`text-lg font-bold ${getVitalColor(selected.vitals.hba1c.status)}`}>
                              {selected.vitals.hba1c.value}{selected.vitals.hba1c.unit}
                            </span>
                          </div>
                        )}
                        {selected.vitals.bloodPressure && (
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="text-sm font-medium text-gray-900">Blood Pressure</p>
                              <p className="text-xs text-gray-600">{selected.vitals.bloodPressure.lastReading}</p>
                            </div>
                            <span className={`text-lg font-bold ${getVitalColor(selected.vitals.bloodPressure.status)}`}>
                              {selected.vitals.bloodPressure.value}
                            </span>
                          </div>
                        )}
                        {selected.vitals.bmi && (
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="text-sm font-medium text-gray-900">BMI</p>
                              <p className="text-xs text-gray-600">{selected.vitals.bmi.lastReading}</p>
                            </div>
                            <span className={`text-lg font-bold ${getVitalColor(selected.vitals.bmi.status)}`}>
                              {selected.vitals.bmi.value}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                            <User className="w-4 h-4 text-white" />
                          </div>
                          <span>Care Team</span>
                        </div>

                        <button className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                          Update Care Plan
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
                            CareCoord AI
                          </div>
                          <div className="text-xs text-gray-600">
                            Risk stratification & care gap analysis
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Actions</h3>
                      <div className="space-y-2">
                        <button className="w-full px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                          <Phone className="w-4 h-4" />
                          Schedule Outreach Call
                        </button>
                        <button className="w-full px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                          <FileText className="w-4 h-4" />
                          Generate Care Summary
                        </button>
                        <button className="w-full px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                          <MessageSquare className="w-4 h-4" />
                          Document Time
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-gray-200 rounded-xl shadow-card p-12 text-center">
                <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Select a patient to view care details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
