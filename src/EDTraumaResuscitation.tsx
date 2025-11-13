import React, { useState } from 'react';
import {
  AlertCircle,
  Heart,
  Activity,
  Zap,
  Clock,
  Users,
  CheckCircle2,
  User,
  Syringe,
  Droplet,
  Wind,
  Thermometer,
  Timer,
  FileText,
  TrendingUp,
  TrendingDown,
  ChevronRight,
  ChevronDown,
  Play,
  Pause,
  Check,
  AlertTriangle,
} from 'lucide-react';

type CodeType = 'blue' | 'stroke' | 'stemi' | 'sepsis' | 'trauma';
type CodeStatus = 'active' | 'paused' | 'resolved' | 'expired';
type TeamRole = 'team-leader' | 'airway' | 'chest-compressor' | 'medication' | 'iv-access' | 'documentation' | 'family-liaison';

interface CodeEvent {
  id: string;
  patientName: string;
  patientId: string;
  age: number;
  gender: 'M' | 'F';
  location: string;
  codeType: CodeType;
  status: CodeStatus;
  startTime: number;
  rhythm?: string;
  initialVitals: {
    hr: number;
    bp: string;
    spo2: number;
    temp: number;
    rr: number;
  };
  currentVitals?: {
    hr: number;
    bp: string;
    spo2: number;
    temp: number;
    rr: number;
  };
  teamMembers: TeamMember[];
  interventions: CodeIntervention[];
  elapsedTime: number;
}

interface TeamMember {
  role: TeamRole;
  name: string;
  pager?: string;
}

interface CodeIntervention {
  id: string;
  timestamp: number;
  intervention: string;
  performedBy: string;
  notes?: string;
}

const SAMPLE_CODES: CodeEvent[] = [
  {
    id: 'CODE-001',
    patientName: 'John Martinez',
    patientId: 'PT-5501',
    age: 62,
    gender: 'M',
    location: 'Resus Bay 1',
    codeType: 'blue',
    status: 'active',
    startTime: Date.now() - 480000,
    rhythm: 'Ventricular Fibrillation',
    initialVitals: {
      hr: 0,
      bp: '0/0',
      spo2: 0,
      temp: 36.2,
      rr: 0,
    },
    currentVitals: {
      hr: 45,
      bp: '70/40',
      spo2: 88,
      temp: 36.2,
      rr: 12,
    },
    teamMembers: [
      { role: 'team-leader', name: 'Dr. Martinez', pager: '4521' },
      { role: 'airway', name: 'Dr. Chen' },
      { role: 'chest-compressor', name: 'RN Davis' },
      { role: 'medication', name: 'RN Wilson' },
      { role: 'iv-access', name: 'RN Thompson' },
      { role: 'documentation', name: 'RN Garcia' },
    ],
    interventions: [
      { id: 'int-1', timestamp: Date.now() - 480000, intervention: 'Code Blue called', performedBy: 'RN Davis' },
      { id: 'int-2', timestamp: Date.now() - 450000, intervention: 'CPR initiated', performedBy: 'RN Davis' },
      { id: 'int-3', timestamp: Date.now() - 420000, intervention: 'Epinephrine 1mg IV', performedBy: 'RN Wilson' },
      { id: 'int-4', timestamp: Date.now() - 390000, intervention: 'Defibrillation 200J', performedBy: 'Dr. Martinez' },
      { id: 'int-5', timestamp: Date.now() - 360000, intervention: 'Epinephrine 1mg IV', performedBy: 'RN Wilson' },
      { id: 'int-6', timestamp: Date.now() - 330000, intervention: 'Amiodarone 300mg IV', performedBy: 'RN Wilson' },
      { id: 'int-7', timestamp: Date.now() - 300000, intervention: 'Defibrillation 200J', performedBy: 'Dr. Martinez' },
      { id: 'int-8', timestamp: Date.now() - 270000, intervention: 'ROSC achieved', performedBy: 'Dr. Martinez', notes: 'Palpable pulse, BP 70/40' },
    ],
    elapsedTime: 8,
  },
  {
    id: 'CODE-002',
    patientName: 'Sarah Wilson',
    patientId: 'PT-5502',
    age: 58,
    gender: 'F',
    location: 'Trauma Bay 2',
    codeType: 'trauma',
    status: 'active',
    startTime: Date.now() - 720000,
    initialVitals: {
      hr: 135,
      bp: '65/42',
      spo2: 85,
      temp: 35.8,
      rr: 28,
    },
    currentVitals: {
      hr: 118,
      bp: '92/58',
      spo2: 94,
      temp: 36.0,
      rr: 22,
    },
    teamMembers: [
      { role: 'team-leader', name: 'Dr. Rodriguez', pager: '4522' },
      { role: 'airway', name: 'Dr. Patel' },
      { role: 'medication', name: 'RN Lee' },
      { role: 'documentation', name: 'RN Kim' },
    ],
    interventions: [
      { id: 'int-1', timestamp: Date.now() - 720000, intervention: 'Trauma activation', performedBy: 'EMS' },
      { id: 'int-2', timestamp: Date.now() - 690000, intervention: '2x large bore IV access', performedBy: 'RN Lee' },
      { id: 'int-3', timestamp: Date.now() - 660000, intervention: 'Rapid transfusion started', performedBy: 'RN Lee', notes: 'O-neg blood x2 units' },
      { id: 'int-4', timestamp: Date.now() - 630000, intervention: 'FAST exam performed', performedBy: 'Dr. Rodriguez', notes: 'Positive for free fluid' },
      { id: 'int-5', timestamp: Date.now() - 600000, intervention: 'Chest tube placed right', performedBy: 'Dr. Patel' },
    ],
    elapsedTime: 12,
  },
  {
    id: 'CODE-003',
    patientName: 'Robert Kim',
    patientId: 'PT-5503',
    age: 71,
    gender: 'M',
    location: 'Acute 5',
    codeType: 'stemi',
    status: 'resolved',
    startTime: Date.now() - 2700000,
    initialVitals: {
      hr: 95,
      bp: '145/92',
      spo2: 94,
      temp: 37.1,
      rr: 20,
    },
    teamMembers: [
      { role: 'team-leader', name: 'Dr. Johnson', pager: '4523' },
    ],
    interventions: [
      { id: 'int-1', timestamp: Date.now() - 2700000, intervention: 'STEMI alert activated', performedBy: 'Dr. Johnson' },
      { id: 'int-2', timestamp: Date.now() - 2640000, intervention: 'Aspirin 324mg PO', performedBy: 'RN Thompson' },
      { id: 'int-3', timestamp: Date.now() - 2580000, intervention: 'Clopidogrel 600mg PO', performedBy: 'RN Thompson' },
      { id: 'int-4', timestamp: Date.now() - 2520000, intervention: 'Heparin bolus', performedBy: 'RN Thompson' },
      { id: 'int-5', timestamp: Date.now() - 2460000, intervention: 'Cath lab activated', performedBy: 'Dr. Johnson' },
      { id: 'int-6', timestamp: Date.now() - 1800000, intervention: 'Patient to cath lab', performedBy: 'Transport' },
    ],
    elapsedTime: 45,
  },
];

export default function EDTraumaResuscitation() {
  const [codes, setCodes] = useState<CodeEvent[]>(SAMPLE_CODES);
  const [selectedCode, setSelectedCode] = useState<CodeEvent | null>(SAMPLE_CODES[0]);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['team', 'interventions', 'vitals']));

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

  const getCodeTypeColor = (codeType: CodeType) => {
    switch (codeType) {
      case 'blue': return 'bg-blue-600 text-white';
      case 'stroke': return 'bg-purple-600 text-white';
      case 'stemi': return 'bg-red-600 text-white';
      case 'sepsis': return 'bg-orange-600 text-white';
      case 'trauma': return 'bg-yellow-600 text-white';
    }
  };

  const getCodeTypeLabel = (codeType: CodeType) => {
    switch (codeType) {
      case 'blue': return 'Code Blue';
      case 'stroke': return 'Code Stroke';
      case 'stemi': return 'Code STEMI';
      case 'sepsis': return 'Sepsis Alert';
      case 'trauma': return 'Trauma Code';
    }
  };

  const getStatusColor = (status: CodeStatus) => {
    switch (status) {
      case 'active': return 'bg-red-100 text-red-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'expired': return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleLabel = (role: TeamRole) => {
    switch (role) {
      case 'team-leader': return 'Team Leader';
      case 'airway': return 'Airway';
      case 'chest-compressor': return 'Chest Compressions';
      case 'medication': return 'Medications';
      case 'iv-access': return 'IV Access';
      case 'documentation': return 'Documentation';
      case 'family-liaison': return 'Family Liaison';
    }
  };

  const updateCodeStatus = (codeId: string, status: CodeStatus) => {
    setCodes(prev => prev.map(code => {
      if (code.id === codeId) {
        const updated = { ...code, status };
        if (selectedCode?.id === codeId) {
          setSelectedCode(updated);
        }
        return updated;
      }
      return code;
    }));
  };

  const stats = {
    activeCodes: codes.filter(c => c.status === 'active').length,
    codeBlue: codes.filter(c => c.codeType === 'blue' && c.status === 'active').length,
    traumaCodes: codes.filter(c => c.codeType === 'trauma' && c.status === 'active').length,
    resolvedToday: codes.filter(c => c.status === 'resolved').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Trauma & Resuscitation Center</h1>
                <p className="text-sm text-gray-600">Code Management, Team Coordination & Critical Response</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {stats.activeCodes > 0 && (
                <div className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 rounded-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-red-900">{stats.activeCodes} Active Codes</span>
                </div>
              )}
              {stats.codeBlue > 0 && (
                <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg">
                  <Heart className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-900">{stats.codeBlue} Code Blue</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="p-6 max-w-[1920px] mx-auto">
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Active Codes</span>
              <AlertCircle className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.activeCodes}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Code Blue</span>
              <Heart className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.codeBlue}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Trauma Activations</span>
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.traumaCodes}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Resolved Today</span>
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.resolvedToday}</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Active Codes</h2>
              </div>

              <div className="divide-y divide-gray-100 max-h-[calc(100vh-300px)] overflow-y-auto">
                {codes.map((code) => (
                  <div
                    key={code.id}
                    onClick={() => setSelectedCode(code)}
                    className={`p-4 hover:bg-red-50 cursor-pointer transition-all ${
                      selectedCode?.id === code.id ? 'bg-red-50 border-l-4 border-red-500' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${getCodeTypeColor(code.codeType)}`}>
                        {getCodeTypeLabel(code.codeType)}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(code.status)}`}>
                        {code.status.toUpperCase()}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-gray-900 mb-1">{code.patientName}</h3>
                    <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                      <User className="w-3 h-3" />
                      <span>{code.age}{code.gender} • {code.patientId}</span>
                    </div>

                    <p className="text-sm text-gray-600 mb-2">{code.location}</p>

                    {code.rhythm && (
                      <div className="p-2 bg-red-50 border border-red-200 rounded text-xs text-red-800 mb-2">
                        <Activity className="w-3 h-3 inline mr-1" />
                        {code.rhythm}
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Timer className="w-3 h-3" />
                        <span>{code.elapsedTime}m elapsed</span>
                      </div>
                      <span className="text-xs text-gray-500">{code.teamMembers.length} team</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-2">
            {selectedCode ? (
              <div className="space-y-4">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 bg-gradient-to-r from-red-500 to-red-600 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold mb-1">{selectedCode.patientName}</h2>
                        <div className="flex items-center gap-3 text-sm">
                          <span>{selectedCode.age}{selectedCode.gender} • {selectedCode.patientId}</span>
                          <span>•</span>
                          <span>{selectedCode.location}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`inline-block px-4 py-2 rounded-lg text-sm font-bold ${getCodeTypeColor(selectedCode.codeType)} shadow-lg`}>
                          {getCodeTypeLabel(selectedCode.codeType)}
                        </div>
                        <div className="mt-2 text-2xl font-bold">
                          {selectedCode.elapsedTime} min
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    {selectedCode.rhythm && (
                      <div className="mb-6 p-4 bg-red-50 border-2 border-red-300 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Activity className="w-5 h-5 text-red-600" />
                            <span className="text-sm font-semibold text-red-900">Current Rhythm</span>
                          </div>
                          <span className="text-lg font-bold text-red-900">{selectedCode.rhythm}</span>
                        </div>
                      </div>
                    )}

                    <button
                      onClick={() => toggleSection('vitals')}
                      className="w-full flex items-center justify-between mb-4 pb-3 border-b border-gray-200"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">Vital Signs</h3>
                      {expandedSections.has('vitals') ? (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-500" />
                      )}
                    </button>

                    {expandedSections.has('vitals') && (
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <p className="text-xs text-blue-600 mb-2 font-semibold">Initial Vitals</p>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">HR:</span>
                              <span className="text-base font-bold text-gray-900">{selectedCode.initialVitals.hr} bpm</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">BP:</span>
                              <span className="text-base font-bold text-gray-900">{selectedCode.initialVitals.bp}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">SpO2:</span>
                              <span className="text-base font-bold text-gray-900">{selectedCode.initialVitals.spo2}%</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">RR:</span>
                              <span className="text-base font-bold text-gray-900">{selectedCode.initialVitals.rr}/min</span>
                            </div>
                          </div>
                        </div>

                        {selectedCode.currentVitals && (
                          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                            <p className="text-xs text-green-600 mb-2 font-semibold">Current Vitals</p>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">HR:</span>
                                <span className="text-base font-bold text-gray-900">{selectedCode.currentVitals.hr} bpm</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">BP:</span>
                                <span className="text-base font-bold text-gray-900">{selectedCode.currentVitals.bp}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">SpO2:</span>
                                <span className="text-base font-bold text-gray-900">{selectedCode.currentVitals.spo2}%</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">RR:</span>
                                <span className="text-base font-bold text-gray-900">{selectedCode.currentVitals.rr}/min</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    <button
                      onClick={() => toggleSection('team')}
                      className="w-full flex items-center justify-between mb-4 pb-3 border-b border-gray-200"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">Code Team</h3>
                      {expandedSections.has('team') ? (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-500" />
                      )}
                    </button>

                    {expandedSections.has('team') && (
                      <div className="grid grid-cols-2 gap-3 mb-6">
                        {selectedCode.teamMembers.map((member, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <p className="text-xs text-gray-500 mb-1">{getRoleLabel(member.role)}</p>
                            <p className="text-sm font-semibold text-gray-900">{member.name}</p>
                            {member.pager && (
                              <p className="text-xs text-gray-600">Pager: {member.pager}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    <button
                      onClick={() => toggleSection('interventions')}
                      className="w-full flex items-center justify-between mb-4 pb-3 border-b border-gray-200"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">Interventions Timeline</h3>
                      {expandedSections.has('interventions') ? (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-500" />
                      )}
                    </button>

                    {expandedSections.has('interventions') && (
                      <div className="space-y-3 mb-6">
                        {selectedCode.interventions.slice().reverse().map((intervention) => (
                          <div key={intervention.id} className="p-4 bg-gray-50 rounded-lg border-l-4 border-purple-500">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <p className="text-base font-semibold text-gray-900">{intervention.intervention}</p>
                                <p className="text-sm text-gray-600">By: {intervention.performedBy}</p>
                                {intervention.notes && (
                                  <p className="text-sm text-blue-600 mt-1">{intervention.notes}</p>
                                )}
                              </div>
                              <span className="text-xs text-gray-500">
                                {new Date(intervention.timestamp).toLocaleTimeString()}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-3">
                      {selectedCode.status === 'active' && (
                        <>
                          <button
                            onClick={() => updateCodeStatus(selectedCode.id, 'paused')}
                            className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                          >
                            <Pause className="w-5 h-5" />
                            Pause Code
                          </button>
                          <button
                            onClick={() => updateCodeStatus(selectedCode.id, 'resolved')}
                            className="flex-1 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                          >
                            <Check className="w-5 h-5" />
                            Resolve Code
                          </button>
                        </>
                      )}

                      {selectedCode.status === 'paused' && (
                        <button
                          onClick={() => updateCodeStatus(selectedCode.id, 'active')}
                          className="flex-1 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                          <Play className="w-5 h-5" />
                          Resume Code
                        </button>
                      )}

                      {selectedCode.status === 'resolved' && (
                        <div className="flex-1 px-6 py-3 bg-green-100 text-green-800 font-semibold rounded-lg flex items-center justify-center gap-2">
                          <CheckCircle2 className="w-5 h-5" />
                          Code Resolved
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Code Selected</h3>
                <p className="text-sm text-gray-600">Select an active code to view details and manage the response</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
