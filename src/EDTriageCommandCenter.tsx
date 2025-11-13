import React, { useState } from 'react';
import {
  Users,
  AlertTriangle,
  Clock,
  User,
  Heart,
  Thermometer,
  Activity,
  Droplets,
  Wind,
  Brain,
  ChevronRight,
  ChevronDown,
  Bell,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  Plus,
  MapPin,
  Timer,
  Zap,
} from 'lucide-react';

type ESILevel = 1 | 2 | 3 | 4 | 5;

interface TriagePatient {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F';
  arrivalTime: number;
  chiefComplaint: string;
  esiLevel: ESILevel;
  status: 'waiting' | 'in-triage' | 'triaged' | 'assigned' | 'in-treatment';
  vitals?: {
    bp: string;
    hr: number;
    rr: number;
    temp: number;
    spo2: number;
    pain: number;
  };
  location?: string;
  assignedTo?: string;
  flags: string[];
  waitTime: number;
}

const SAMPLE_PATIENTS: TriagePatient[] = [
  {
    id: 'PT-001',
    name: 'Sarah Mitchell',
    age: 34,
    gender: 'F',
    arrivalTime: Date.now() - 900000,
    chiefComplaint: 'Chest pain, radiating to left arm',
    esiLevel: 1,
    status: 'assigned',
    vitals: { bp: '160/95', hr: 118, rr: 24, temp: 37.2, spo2: 94, pain: 8 },
    location: 'Resus 1',
    assignedTo: 'Dr. Chen',
    flags: ['Cardiac', 'Urgent'],
    waitTime: 2,
  },
  {
    id: 'PT-002',
    name: 'James Cooper',
    age: 67,
    gender: 'M',
    arrivalTime: Date.now() - 1200000,
    chiefComplaint: 'Difficulty breathing, wheezing',
    esiLevel: 2,
    status: 'in-treatment',
    vitals: { bp: '145/88', hr: 102, rr: 28, temp: 37.8, spo2: 88, pain: 5 },
    location: 'Acute 3',
    assignedTo: 'Dr. Patel',
    flags: ['Respiratory', 'O2 Required'],
    waitTime: 8,
  },
  {
    id: 'PT-003',
    name: 'Emma Rodriguez',
    age: 28,
    gender: 'F',
    arrivalTime: Date.now() - 600000,
    chiefComplaint: 'Severe abdominal pain, vomiting',
    esiLevel: 2,
    status: 'triaged',
    vitals: { bp: '128/78', hr: 94, rr: 18, temp: 38.4, spo2: 98, pain: 9 },
    flags: ['Surgical consult needed'],
    waitTime: 10,
  },
  {
    id: 'PT-004',
    name: 'Michael Anderson',
    age: 45,
    gender: 'M',
    arrivalTime: Date.now() - 300000,
    chiefComplaint: 'Laceration to right forearm',
    esiLevel: 3,
    status: 'in-triage',
    vitals: { bp: '132/82', hr: 78, rr: 16, temp: 36.8, spo2: 99, pain: 6 },
    flags: ['Bleeding controlled'],
    waitTime: 5,
  },
  {
    id: 'PT-005',
    name: 'Lisa Thompson',
    age: 52,
    gender: 'F',
    arrivalTime: Date.now() - 2400000,
    chiefComplaint: 'Migraine headache',
    esiLevel: 3,
    status: 'waiting',
    flags: ['Frequent visitor'],
    waitTime: 40,
  },
  {
    id: 'PT-006',
    name: 'David Martinez',
    age: 19,
    gender: 'M',
    arrivalTime: Date.now() - 1800000,
    chiefComplaint: 'Ankle sprain, sports injury',
    esiLevel: 4,
    status: 'waiting',
    flags: [],
    waitTime: 30,
  },
  {
    id: 'PT-007',
    name: 'Patricia Wilson',
    age: 71,
    gender: 'F',
    arrivalTime: Date.now() - 180000,
    chiefComplaint: 'Medication refill request',
    esiLevel: 5,
    status: 'waiting',
    flags: [],
    waitTime: 3,
  },
];

export default function EDTriageCommandCenter() {
  const [patients, setPatients] = useState<TriagePatient[]>(SAMPLE_PATIENTS);
  const [selectedPatient, setSelectedPatient] = useState<TriagePatient | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterESI, setFilterESI] = useState<ESILevel | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [expandedVitals, setExpandedVitals] = useState(false);

  const getESIColor = (level: ESILevel) => {
    switch (level) {
      case 1: return 'bg-red-600 text-white';
      case 2: return 'bg-orange-500 text-white';
      case 3: return 'bg-yellow-500 text-white';
      case 4: return 'bg-green-500 text-white';
      case 5: return 'bg-blue-500 text-white';
    }
  };

  const getESILabel = (level: ESILevel) => {
    switch (level) {
      case 1: return 'Immediate';
      case 2: return 'Emergent';
      case 3: return 'Urgent';
      case 4: return 'Less Urgent';
      case 5: return 'Non-Urgent';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting': return 'bg-gray-100 text-gray-700';
      case 'in-triage': return 'bg-blue-100 text-blue-700';
      case 'triaged': return 'bg-purple-100 text-purple-700';
      case 'assigned': return 'bg-green-100 text-green-700';
      case 'in-treatment': return 'bg-teal-100 text-teal-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.chiefComplaint.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesESI = filterESI === 'all' || patient.esiLevel === filterESI;
    const matchesStatus = filterStatus === 'all' || patient.status === filterStatus;
    return matchesSearch && matchesESI && matchesStatus;
  });

  const stats = {
    total: patients.length,
    waiting: patients.filter(p => p.status === 'waiting').length,
    inTriage: patients.filter(p => p.status === 'in-triage').length,
    critical: patients.filter(p => p.esiLevel <= 2).length,
    avgWaitTime: Math.round(patients.reduce((sum, p) => sum + p.waitTime, 0) / patients.length),
  };

  const updatePatientVitals = (patientId: string, vitals: Partial<TriagePatient['vitals']>) => {
    setPatients(prev => prev.map(p =>
      p.id === patientId
        ? { ...p, vitals: { ...p.vitals!, ...vitals } }
        : p
    ));
    if (selectedPatient?.id === patientId) {
      setSelectedPatient(prev => prev ? { ...prev, vitals: { ...prev.vitals!, ...vitals } } : null);
    }
  };

  const updatePatientStatus = (patientId: string, status: TriagePatient['status']) => {
    setPatients(prev => prev.map(p =>
      p.id === patientId ? { ...p, status } : p
    ));
    if (selectedPatient?.id === patientId) {
      setSelectedPatient(prev => prev ? { ...prev, status } : null);
    }
  };

  const assignESILevel = (patientId: string, esiLevel: ESILevel) => {
    setPatients(prev => prev.map(p =>
      p.id === patientId ? { ...p, esiLevel, status: 'triaged' as const } : p
    ));
    if (selectedPatient?.id === patientId) {
      setSelectedPatient(prev => prev ? { ...prev, esiLevel, status: 'triaged' } : null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Triage Command Center</h1>
                <p className="text-sm text-gray-600">Emergency Department Patient Tracking</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-all shadow-sm">
                <Plus className="w-4 h-4" />
                New Arrival
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6 max-w-[1920px] mx-auto">
        <div className="grid grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Total Patients</span>
              <Users className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Waiting</span>
              <Clock className="w-5 h-5 text-amber-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.waiting}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">In Triage</span>
              <Activity className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.inTriage}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Critical (ESI 1-2)</span>
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.critical}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Avg Wait (min)</span>
              <Timer className="w-5 h-5 text-teal-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.avgWaitTime}</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search by name, ID, or complaint..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <select
                    value={filterESI}
                    onChange={(e) => setFilterESI(e.target.value === 'all' ? 'all' : parseInt(e.target.value) as ESILevel)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="all">All ESI Levels</option>
                    <option value="1">ESI 1 - Immediate</option>
                    <option value="2">ESI 2 - Emergent</option>
                    <option value="3">ESI 3 - Urgent</option>
                    <option value="4">ESI 4 - Less Urgent</option>
                    <option value="5">ESI 5 - Non-Urgent</option>
                  </select>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="all">All Statuses</option>
                    <option value="waiting">Waiting</option>
                    <option value="in-triage">In Triage</option>
                    <option value="triaged">Triaged</option>
                    <option value="assigned">Assigned</option>
                    <option value="in-treatment">In Treatment</option>
                  </select>
                </div>
              </div>

              <div className="divide-y divide-gray-100 max-h-[calc(100vh-350px)] overflow-y-auto">
                {filteredPatients.length === 0 ? (
                  <div className="p-12 text-center">
                    <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">No patients match your filters</p>
                  </div>
                ) : (
                  filteredPatients.map((patient) => (
                    <div
                      key={patient.id}
                      onClick={() => setSelectedPatient(patient)}
                      className={`p-4 hover:bg-purple-50 cursor-pointer transition-all ${
                        selectedPatient?.id === patient.id ? 'bg-purple-50 border-l-4 border-purple-500' : ''
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getESIColor(patient.esiLevel)}`}>
                          <span className="text-lg font-bold">{patient.esiLevel}</span>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="text-base font-semibold text-gray-900">{patient.name}</h3>
                                <span className="text-sm text-gray-500">({patient.age}{patient.gender})</span>
                                <span className="text-xs text-gray-400">{patient.id}</span>
                              </div>
                              <p className="text-sm text-gray-700 font-medium">{patient.chiefComplaint}</p>
                            </div>
                            <div className="text-right">
                              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(patient.status)}`}>
                                {patient.status.replace('-', ' ').toUpperCase()}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 text-xs text-gray-600">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>Wait: {patient.waitTime} min</span>
                            </div>
                            {patient.location && (
                              <div className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                <span>{patient.location}</span>
                              </div>
                            )}
                            {patient.assignedTo && (
                              <div className="flex items-center gap-1">
                                <User className="w-3 h-3" />
                                <span>{patient.assignedTo}</span>
                              </div>
                            )}
                            {patient.vitals && (
                              <div className="flex items-center gap-2">
                                <span className="flex items-center gap-1">
                                  <Heart className="w-3 h-3 text-red-500" />
                                  {patient.vitals.hr}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Activity className="w-3 h-3 text-blue-500" />
                                  {patient.vitals.spo2}%
                                </span>
                              </div>
                            )}
                          </div>

                          {patient.flags.length > 0 && (
                            <div className="flex items-center gap-2 mt-2">
                              {patient.flags.map((flag, idx) => (
                                <span key={idx} className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded">
                                  {flag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="col-span-1">
            {selectedPatient ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
                <div className="px-6 py-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-lg font-bold">Patient Details</h2>
                    <button
                      onClick={() => setSelectedPatient(null)}
                      className="p-1 hover:bg-purple-700 rounded transition-colors"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getESIColor(selectedPatient.esiLevel)} shadow-lg`}>
                      <span className="text-sm font-bold">{selectedPatient.esiLevel}</span>
                    </div>
                    <div>
                      <p className="font-semibold">{selectedPatient.name}</p>
                      <p className="text-sm text-purple-100">{selectedPatient.id}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4 max-h-[calc(100vh-300px)] overflow-y-auto">
                  <div>
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Demographics</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Age / Gender:</span>
                        <span className="font-medium text-gray-900">{selectedPatient.age} / {selectedPatient.gender}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Arrival:</span>
                        <span className="font-medium text-gray-900">
                          {new Date(selectedPatient.arrivalTime).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Chief Complaint</h3>
                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">{selectedPatient.chiefComplaint}</p>
                  </div>

                  <div>
                    <button
                      onClick={() => setExpandedVitals(!expandedVitals)}
                      className="w-full flex items-center justify-between text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2"
                    >
                      <span>Vital Signs</span>
                      {expandedVitals ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </button>

                    {expandedVitals && selectedPatient.vitals && (
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-red-50 p-3 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Heart className="w-4 h-4 text-red-600" />
                            <span className="text-xs font-medium text-red-900">HR</span>
                          </div>
                          <p className="text-2xl font-bold text-red-900">{selectedPatient.vitals.hr}</p>
                          <p className="text-xs text-red-700">bpm</p>
                        </div>

                        <div className="bg-blue-50 p-3 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Activity className="w-4 h-4 text-blue-600" />
                            <span className="text-xs font-medium text-blue-900">SpO2</span>
                          </div>
                          <p className="text-2xl font-bold text-blue-900">{selectedPatient.vitals.spo2}</p>
                          <p className="text-xs text-blue-700">%</p>
                        </div>

                        <div className="bg-purple-50 p-3 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Droplets className="w-4 h-4 text-purple-600" />
                            <span className="text-xs font-medium text-purple-900">BP</span>
                          </div>
                          <p className="text-xl font-bold text-purple-900">{selectedPatient.vitals.bp}</p>
                          <p className="text-xs text-purple-700">mmHg</p>
                        </div>

                        <div className="bg-orange-50 p-3 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Thermometer className="w-4 h-4 text-orange-600" />
                            <span className="text-xs font-medium text-orange-900">Temp</span>
                          </div>
                          <p className="text-2xl font-bold text-orange-900">{selectedPatient.vitals.temp}</p>
                          <p className="text-xs text-orange-700">°C</p>
                        </div>

                        <div className="bg-teal-50 p-3 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Wind className="w-4 h-4 text-teal-600" />
                            <span className="text-xs font-medium text-teal-900">RR</span>
                          </div>
                          <p className="text-2xl font-bold text-teal-900">{selectedPatient.vitals.rr}</p>
                          <p className="text-xs text-teal-700">breaths/min</p>
                        </div>

                        <div className="bg-pink-50 p-3 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Zap className="w-4 h-4 text-pink-600" />
                            <span className="text-xs font-medium text-pink-900">Pain</span>
                          </div>
                          <p className="text-2xl font-bold text-pink-900">{selectedPatient.vitals.pain}/10</p>
                          <p className="text-xs text-pink-700">scale</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Assign ESI Level</h3>
                    <div className="space-y-2">
                      {([1, 2, 3, 4, 5] as ESILevel[]).map((level) => (
                        <button
                          key={level}
                          onClick={() => assignESILevel(selectedPatient.id, level)}
                          className={`w-full flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
                            selectedPatient.esiLevel === level
                              ? 'border-purple-500 bg-purple-50'
                              : 'border-gray-200 hover:border-purple-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getESIColor(level)}`}>
                              <span className="text-sm font-bold">{level}</span>
                            </div>
                            <span className="text-sm font-medium text-gray-900">{getESILabel(level)}</span>
                          </div>
                          {selectedPatient.esiLevel === level && (
                            <CheckCircle2 className="w-5 h-5 text-purple-500" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Update Status</h3>
                    <div className="space-y-2">
                      {(['waiting', 'in-triage', 'triaged', 'assigned', 'in-treatment'] as const).map((status) => (
                        <button
                          key={status}
                          onClick={() => updatePatientStatus(selectedPatient.id, status)}
                          className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                            selectedPatient.status === status
                              ? 'bg-purple-500 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {status.replace('-', ' ').toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Patient Selected</h3>
                <p className="text-sm text-gray-600">Select a patient from the list to view details and manage triage</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
