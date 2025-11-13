import React, { useState } from 'react';
import {
  Shield,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Camera,
  Droplets,
  Activity,
  User,
  Bell,
  Eye,
  Bot,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';

interface SafetyPatient {
  id: string;
  name: string;
  room: string;
  age: number;
  fallsRisk: {
    score: number;
    level: 'low' | 'moderate' | 'high';
    factors: string[];
    interventions: string[];
    lastAssessment: string;
  };
  pressureInjuryRisk: {
    bradenScore: number;
    level: 'low' | 'moderate' | 'high' | 'very-high';
    factors: string[];
    interventions: string[];
    lastTurn: string;
    nextTurn: string;
    skinAssessment: string;
  };
  infectionControl: {
    isolation: string | null;
    handHygieneCompliance: number;
    linesDayCount: {
      centralLine?: number;
      foley?: number;
      peripheralIV?: number;
    };
    alerts: string[];
  };
}

const safetyPatients: SafetyPatient[] = [
  {
    id: 'PT-001',
    name: 'Ahmed Al-Mansouri',
    room: '412-A',
    age: 58,
    fallsRisk: {
      score: 65,
      level: 'high',
      factors: ['Age > 65', 'On sedatives', 'History of falls', 'Gait instability'],
      interventions: ['Bed alarm activated', 'Yellow wristband', 'Hourly rounding', 'Non-slip socks'],
      lastAssessment: '2 hours ago',
    },
    pressureInjuryRisk: {
      bradenScore: 14,
      level: 'moderate',
      factors: ['Limited mobility', 'Moisture from incontinence', 'Poor nutrition'],
      interventions: ['Turn Q2H', 'Foam mattress', 'Barrier cream', 'Nutrition consult'],
      lastTurn: '45 min ago',
      nextTurn: 'Due in 1h 15min',
      skinAssessment: 'Redness noted on coccyx - Stage 1',
    },
    infectionControl: {
      isolation: null,
      handHygieneCompliance: 92,
      linesDayCount: {
        peripheralIV: 2,
      },
      alerts: ['IV site due for change (day 3)'],
    },
  },
  {
    id: 'PT-002',
    name: 'Fatima Hassan',
    room: '408-B',
    age: 42,
    fallsRisk: {
      score: 25,
      level: 'low',
      factors: ['Post-operative'],
      interventions: ['Call bell within reach', 'Assisted ambulation'],
      lastAssessment: '4 hours ago',
    },
    pressureInjuryRisk: {
      bradenScore: 19,
      level: 'low',
      factors: [],
      interventions: ['Standard repositioning', 'Encourage mobility'],
      lastTurn: '30 min ago',
      nextTurn: 'Due in 1h 30min',
      skinAssessment: 'Skin intact, no concerns',
    },
    infectionControl: {
      isolation: null,
      handHygieneCompliance: 96,
      linesDayCount: {
        peripheralIV: 1,
      },
      alerts: [],
    },
  },
  {
    id: 'PT-003',
    name: 'Mohammed Khalid',
    room: '415-A',
    age: 72,
    fallsRisk: {
      score: 85,
      level: 'high',
      factors: ['Age > 65', 'Confusion', 'Weakness', 'Frequent toileting'],
      interventions: ['Bed alarm', 'Red wristband', 'Hourly rounding', 'Fall mat beside bed', '1:1 sitter'],
      lastAssessment: '1 hour ago',
    },
    pressureInjuryRisk: {
      bradenScore: 11,
      level: 'high',
      factors: ['Very limited mobility', 'Incontinence', 'Poor nutrition', 'Thin/frail'],
      interventions: ['Turn Q2H strictly', 'Air mattress', 'Lift sheet', 'Nutrition support', 'Skin barrier'],
      lastTurn: '1h 50min ago',
      nextTurn: 'Due NOW - OVERDUE',
      skinAssessment: 'Stage 2 pressure injury sacrum - 2cm x 3cm',
    },
    infectionControl: {
      isolation: 'Contact Precautions (MRSA)',
      handHygieneCompliance: 88,
      linesDayCount: {
        centralLine: 5,
        foley: 4,
      },
      alerts: ['Central line day 5 - consider removal', 'Foley catheter day 4 - discontinue if possible', 'MRSA precautions - gown and gloves required'],
    },
  },
];

export default function IPSafetyPrevention() {
  const [selectedPatient, setSelectedPatient] = useState<string>(safetyPatients[0].id);
  const [activeTab, setActiveTab] = useState<'falls' | 'pressure' | 'infection'>('falls');
  const [expandedPatient, setExpandedPatient] = useState<string | null>(null);

  const patient = safetyPatients.find(p => p.id === selectedPatient);

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-700', badge: 'bg-teal-500' };
      case 'moderate': return { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', badge: 'bg-amber-500' };
      case 'high': return { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', badge: 'bg-red-500' };
      case 'very-high': return { bg: 'bg-red-50', border: 'border-red-300', text: 'text-red-800', badge: 'bg-red-600' };
      default: return { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-700', badge: 'bg-gray-500' };
    }
  };

  if (!patient) return null;

  const highRiskCount = safetyPatients.filter(p => p.fallsRisk.level === 'high' || p.pressureInjuryRisk.level === 'high' || p.pressureInjuryRisk.level === 'very-high').length;
  const isolationCount = safetyPatients.filter(p => p.infectionControl.isolation).length;
  const overdueCount = safetyPatients.filter(p => p.pressureInjuryRisk.nextTurn.includes('OVERDUE')).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Safety & Prevention</h1>
                <p className="text-sm text-gray-600">Falls, Pressure Injury & Infection Control</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
              <Bot className="w-4 h-4" />
              AI Risk Prediction
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 py-6 space-y-6">
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-gray-700">High Risk</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{highRiskCount}</span>
            </div>
            <p className="text-xs text-gray-600">Enhanced monitoring</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">Overdue Turns</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{overdueCount}</span>
            </div>
            <p className="text-xs text-gray-600">Immediate action</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary-600" />
                <span className="text-sm font-medium text-gray-700">Isolation</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{isolationCount}</span>
            </div>
            <p className="text-xs text-gray-600">PPE required</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-medium text-gray-700">Hand Hygiene</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">92%</span>
            </div>
            <p className="text-xs text-gray-600">Unit compliance</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">Patient Safety Board</h2>
            {safetyPatients.map((pt) => {
              const highestRisk = pt.fallsRisk.level === 'high' || pt.pressureInjuryRisk.level === 'high' || pt.pressureInjuryRisk.level === 'very-high' ? 'high' : pt.fallsRisk.level === 'moderate' || pt.pressureInjuryRisk.level === 'moderate' ? 'moderate' : 'low';
              const colors = getRiskColor(highestRisk);

              return (
                <div
                  key={pt.id}
                  className={`border rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden cursor-pointer ${
                    selectedPatient === pt.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="p-4" onClick={() => setSelectedPatient(pt.id)}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-gray-400">{pt.id}</span>
                          <div className={`w-3 h-3 rounded-full ${colors.badge}`} />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{pt.name}</h3>
                        <p className="text-sm text-gray-600">{pt.room} • Age: {pt.age}</p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedPatient(expandedPatient === pt.id ? null : pt.id);
                        }}
                        className="p-2 hover:bg-white/50 rounded-lg transition-colors"
                      >
                        {expandedPatient === pt.id ? (
                          <ChevronUp className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )}
                      </button>
                    </div>

                    <div className="space-y-1 text-xs">
                      <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded-lg">
                        <span className="text-gray-600">Falls Risk:</span>
                        <span className={`font-medium ${getRiskColor(pt.fallsRisk.level).text}`}>
                          {pt.fallsRisk.level.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded-lg">
                        <span className="text-gray-600">Pressure Injury:</span>
                        <span className={`font-medium ${getRiskColor(pt.pressureInjuryRisk.level).text}`}>
                          {pt.pressureInjuryRisk.level.toUpperCase()}
                        </span>
                      </div>
                    </div>

                    {pt.infectionControl.isolation && (
                      <div className="mt-2 bg-primary-50 border border-primary-200 rounded-lg px-2 py-1">
                        <p className="text-xs text-primary-800 font-medium flex items-center gap-1">
                          <Shield className="w-3 h-3" />
                          {pt.infectionControl.isolation}
                        </p>
                      </div>
                    )}

                    {pt.pressureInjuryRisk.nextTurn.includes('OVERDUE') && (
                      <div className="mt-2 bg-red-50 border border-red-200 rounded-lg px-2 py-1 animate-pulse">
                        <p className="text-xs text-red-800 font-medium flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          Turn OVERDUE
                        </p>
                      </div>
                    )}
                  </div>

                  {expandedPatient === pt.id && (
                    <div className="px-4 pb-4 border-t border-gray-200 pt-3 bg-gray-50">
                      <div className="space-y-2 text-xs">
                        <div>
                          <p className="text-gray-600 mb-1">Last Fall Assessment</p>
                          <p className="text-gray-900 font-medium">{pt.fallsRisk.lastAssessment}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 mb-1">Last Turn</p>
                          <p className="text-gray-900 font-medium">{pt.pressureInjuryRisk.lastTurn}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 mb-1">Next Turn</p>
                          <p className={`font-medium ${pt.pressureInjuryRisk.nextTurn.includes('OVERDUE') ? 'text-red-700' : 'text-gray-900'}`}>
                            {pt.pressureInjuryRisk.nextTurn}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="col-span-2 space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl shadow-card overflow-hidden">
              <div className="p-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-mono text-gray-400">{patient.id}</span>
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-1">{patient.name}</h2>
                    <p className="text-sm text-gray-600">{patient.room} • Age: {patient.age}</p>
                  </div>
                  <button className="px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    AI Risk Analysis
                  </button>
                </div>

                <div className="flex items-center gap-2 mb-4 border-b border-gray-200">
                  <button
                    onClick={() => setActiveTab('falls')}
                    className={`px-4 py-2 text-sm font-medium transition-all rounded-t-lg ${
                      activeTab === 'falls'
                        ? 'text-primary-600 bg-primary-50 border-b-2 border-primary-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    Falls Prevention
                  </button>
                  <button
                    onClick={() => setActiveTab('pressure')}
                    className={`px-4 py-2 text-sm font-medium transition-all rounded-t-lg ${
                      activeTab === 'pressure'
                        ? 'text-primary-600 bg-primary-50 border-b-2 border-primary-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    Pressure Injury
                  </button>
                  <button
                    onClick={() => setActiveTab('infection')}
                    className={`px-4 py-2 text-sm font-medium transition-all rounded-t-lg ${
                      activeTab === 'infection'
                        ? 'text-primary-600 bg-primary-50 border-b-2 border-primary-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    Infection Control
                  </button>
                </div>

                {activeTab === 'falls' && (
                  <div className="space-y-4">
                    <div className={`border rounded-xl p-6 ${getRiskColor(patient.fallsRisk.level).border} ${getRiskColor(patient.fallsRisk.level).bg}`}>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">Morse Fall Scale Assessment</h3>
                          <p className="text-sm text-gray-600">Last assessed: {patient.fallsRisk.lastAssessment}</p>
                        </div>
                        <div className={`w-20 h-20 rounded-full ${getRiskColor(patient.fallsRisk.level).badge} text-white flex items-center justify-center`}>
                          <div className="text-center">
                            <p className="text-2xl font-bold">{patient.fallsRisk.score}</p>
                            <p className="text-xs">Score</p>
                          </div>
                        </div>
                      </div>

                      <div className={`bg-white border ${getRiskColor(patient.fallsRisk.level).border} rounded-lg p-4`}>
                        <p className={`text-lg font-semibold ${getRiskColor(patient.fallsRisk.level).text} mb-2`}>
                          {patient.fallsRisk.level.toUpperCase()} RISK
                        </p>
                        <p className="text-sm text-gray-600">
                          {patient.fallsRisk.level === 'high' && 'High fall risk. Implement all safety protocols immediately.'}
                          {patient.fallsRisk.level === 'moderate' && 'Moderate fall risk. Standard fall prevention protocols apply.'}
                          {patient.fallsRisk.level === 'low' && 'Low fall risk. Standard precautions.'}
                        </p>
                      </div>
                    </div>

                    <div className="border border-gray-200 rounded-xl p-4 bg-white">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-amber-600" />
                        Risk Factors
                      </h3>
                      <div className="space-y-2">
                        {patient.fallsRisk.factors.map((factor, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                            <div className="w-2 h-2 bg-amber-500 rounded-full" />
                            <span className="text-gray-700">{factor}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border border-gray-200 rounded-xl p-4 bg-white">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-teal-600" />
                        Active Interventions
                      </h3>
                      <div className="space-y-2">
                        {patient.fallsRisk.interventions.map((intervention, idx) => (
                          <label key={idx} className="flex items-center gap-3 p-3 bg-teal-50 border border-teal-200 rounded-lg">
                            <input type="checkbox" checked readOnly className="w-5 h-5 rounded border-gray-300" />
                            <span className="text-sm text-teal-900">{intervention}</span>
                          </label>
                        ))}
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

                        <button className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                          <RefreshCw className="w-4 h-4" />
                          Reassess Falls Risk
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
                            Fall Risk Predictor
                          </div>
                          <div className="text-xs text-gray-600">
                            Real-time risk assessment & alerts
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'pressure' && (
                  <div className="space-y-4">
                    <div className={`border rounded-xl p-6 ${getRiskColor(patient.pressureInjuryRisk.level).border} ${getRiskColor(patient.pressureInjuryRisk.level).bg}`}>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">Braden Scale Assessment</h3>
                          <p className="text-sm text-gray-600">Lower score = Higher risk</p>
                        </div>
                        <div className={`w-20 h-20 rounded-full ${getRiskColor(patient.pressureInjuryRisk.level).badge} text-white flex items-center justify-center`}>
                          <div className="text-center">
                            <p className="text-2xl font-bold">{patient.pressureInjuryRisk.bradenScore}</p>
                            <p className="text-xs">Score</p>
                          </div>
                        </div>
                      </div>

                      <div className={`bg-white border ${getRiskColor(patient.pressureInjuryRisk.level).border} rounded-lg p-4`}>
                        <p className={`text-lg font-semibold ${getRiskColor(patient.pressureInjuryRisk.level).text} mb-2`}>
                          {patient.pressureInjuryRisk.level.toUpperCase()} RISK
                        </p>
                        <p className="text-sm text-gray-600">
                          Score ≤12: Very High Risk | 13-14: High Risk | 15-18: Moderate Risk | ≥19: Low Risk
                        </p>
                      </div>
                    </div>

                    <div className={`border rounded-xl p-4 ${patient.pressureInjuryRisk.nextTurn.includes('OVERDUE') ? 'border-red-300 bg-red-50 animate-pulse' : 'border-amber-200 bg-amber-50'}`}>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                          <Clock className="w-5 h-5 text-amber-600" />
                          Repositioning Schedule
                        </h3>
                        {patient.pressureInjuryRisk.nextTurn.includes('OVERDUE') && (
                          <div className="px-3 py-1 bg-red-600 text-white rounded-full text-xs font-bold flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" />
                            URGENT
                          </div>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white rounded-lg p-3 border border-gray-200">
                          <p className="text-xs text-gray-600 mb-1">Last Turn</p>
                          <p className="font-medium text-gray-900">{patient.pressureInjuryRisk.lastTurn}</p>
                        </div>
                        <div className={`rounded-lg p-3 ${patient.pressureInjuryRisk.nextTurn.includes('OVERDUE') ? 'bg-red-100 border-2 border-red-500' : 'bg-white border border-gray-200'}`}>
                          <p className="text-xs text-gray-600 mb-1">Next Turn</p>
                          <p className={`font-medium ${patient.pressureInjuryRisk.nextTurn.includes('OVERDUE') ? 'text-red-900' : 'text-gray-900'}`}>
                            {patient.pressureInjuryRisk.nextTurn}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border border-gray-200 rounded-xl p-4 bg-white">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <Eye className="w-5 h-5 text-primary-600" />
                        Skin Assessment
                      </h3>
                      <div className={`p-4 rounded-lg mb-3 ${patient.pressureInjuryRisk.skinAssessment.includes('Stage') ? 'bg-red-50 border border-red-200' : 'bg-teal-50 border border-teal-200'}`}>
                        <p className="text-sm font-medium text-gray-900 mb-3">{patient.pressureInjuryRisk.skinAssessment}</p>
                        <button className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
                          <Camera className="w-4 h-4" />
                          Photo Documentation
                        </button>
                      </div>
                    </div>

                    <div className="border border-gray-200 rounded-xl p-4 bg-white">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-teal-600" />
                        Active Interventions
                      </h3>
                      <div className="space-y-2">
                        {patient.pressureInjuryRisk.interventions.map((intervention, idx) => (
                          <label key={idx} className="flex items-center gap-3 p-3 bg-teal-50 border border-teal-200 rounded-lg">
                            <input type="checkbox" checked readOnly className="w-5 h-5 rounded border-gray-300" />
                            <span className="text-sm text-teal-900">{intervention}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <button className="w-full px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Document Turn & Reposition Now
                    </button>
                  </div>
                )}

                {activeTab === 'infection' && (
                  <div className="space-y-4">
                    {patient.infectionControl.isolation && (
                      <div className="border-2 border-primary-300 bg-primary-50 rounded-xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center">
                            <Shield className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">ISOLATION PRECAUTIONS</h3>
                            <p className="text-primary-700 font-medium">{patient.infectionControl.isolation}</p>
                          </div>
                        </div>
                        <div className="bg-white border border-primary-200 rounded-lg p-4">
                          <p className="text-sm font-semibold text-gray-900 mb-2">Required PPE:</p>
                          <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1.5 bg-primary-100 text-primary-700 border border-primary-200 rounded-full text-sm font-medium">Gown</span>
                            <span className="px-3 py-1.5 bg-primary-100 text-primary-700 border border-primary-200 rounded-full text-sm font-medium">Gloves</span>
                            <span className="px-3 py-1.5 bg-primary-100 text-primary-700 border border-primary-200 rounded-full text-sm font-medium">Hand Hygiene</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="border border-gray-200 rounded-xl p-4 bg-white">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <Droplets className="w-5 h-5 text-primary-600" />
                        Hand Hygiene Compliance
                      </h3>
                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary-500 to-primary-600 transition-all"
                            style={{ width: `${patient.infectionControl.handHygieneCompliance}%` }}
                          />
                        </div>
                        <span className="text-2xl font-bold text-gray-900">{patient.infectionControl.handHygieneCompliance}%</span>
                      </div>
                      <p className="text-sm text-gray-600">Last 24 hours (sensor-based tracking)</p>
                    </div>

                    <div className="border border-gray-200 rounded-xl p-4 bg-white">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-primary-600" />
                        Central Lines & Catheters
                      </h3>
                      <div className="space-y-3">
                        {patient.infectionControl.linesDayCount.centralLine && (
                          <div className="bg-primary-50 border border-primary-200 rounded-lg p-3">
                            <div className="flex items-center justify-between mb-2">
                              <p className="font-medium text-gray-900">Central Line</p>
                              <div className="px-3 py-1 bg-primary-500 text-white rounded-full text-sm font-bold">
                                Day {patient.infectionControl.linesDayCount.centralLine}
                              </div>
                            </div>
                            <p className="text-sm text-gray-600">CLABSI Prevention Bundle Active</p>
                          </div>
                        )}
                        {patient.infectionControl.linesDayCount.foley && (
                          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                            <div className="flex items-center justify-between mb-2">
                              <p className="font-medium text-gray-900">Foley Catheter</p>
                              <div className="px-3 py-1 bg-amber-500 text-white rounded-full text-sm font-bold">
                                Day {patient.infectionControl.linesDayCount.foley}
                              </div>
                            </div>
                            <p className="text-sm text-gray-600">CAUTI Prevention Bundle Active</p>
                          </div>
                        )}
                        {patient.infectionControl.linesDayCount.peripheralIV && (
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                            <div className="flex items-center justify-between mb-2">
                              <p className="font-medium text-gray-900">Peripheral IV</p>
                              <div className="px-3 py-1 bg-blue-500 text-white rounded-full text-sm font-bold">
                                Day {patient.infectionControl.linesDayCount.peripheralIV}
                              </div>
                            </div>
                            <p className="text-sm text-gray-600">Standard care protocol</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {patient.infectionControl.alerts.length > 0 && (
                      <div className="border border-amber-200 bg-amber-50 rounded-xl p-4">
                        <h3 className="font-semibold text-amber-900 mb-3 flex items-center gap-2">
                          <Bell className="w-5 h-5 text-amber-600" />
                          Active Alerts
                        </h3>
                        <div className="space-y-2">
                          {patient.infectionControl.alerts.map((alert, idx) => (
                            <div key={idx} className="flex items-start gap-2 bg-white border border-amber-200 rounded-lg p-3">
                              <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                              <p className="text-sm text-amber-900">{alert}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
