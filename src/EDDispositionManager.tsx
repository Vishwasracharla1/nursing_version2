import React, { useState } from 'react';
import {
  BusFront,
  Home,
  Building2,
  Ambulance,
  CheckCircle2,
  Clock,
  User,
  AlertCircle,
  FileText,
  Users,
  Bed,
  Heart,
  TrendingUp,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  XCircle,
  Phone,
} from 'lucide-react';

type DispositionType = 'admit' | 'discharge' | 'transfer' | 'observation' | 'ama' | 'deceased';
type DispositionStatus = 'pending' | 'arranging' | 'ready' | 'completed' | 'delayed';

interface PatientDisposition {
  id: string;
  patientName: string;
  patientId: string;
  age: number;
  gender: 'M' | 'F';
  arrivalTime: number;
  location: string;
  chiefComplaint: string;
  disposition: DispositionType;
  status: DispositionStatus;
  targetDestination?: string;
  physicianName: string;
  admittingService?: string;
  delayReason?: string;
  bedAssignment?: string;
  transportMode?: string;
  dischargeInstructions?: string;
  followUp?: string;
  timeInED: number;
  waitTime?: number;
}

const SAMPLE_DISPOSITIONS: PatientDisposition[] = [
  {
    id: 'PT-7701',
    patientName: 'Margaret Anderson',
    patientId: 'MRN-45821',
    age: 72,
    gender: 'F',
    arrivalTime: Date.now() - 14400000,
    location: 'Acute 3',
    chiefComplaint: 'Chest pain, elevated troponin',
    disposition: 'admit',
    status: 'arranging',
    targetDestination: 'Cardiology ICU',
    physicianName: 'Dr. Martinez',
    admittingService: 'Cardiology',
    timeInED: 240,
    waitTime: 45,
  },
  {
    id: 'PT-7702',
    patientName: 'James Wilson',
    patientId: 'MRN-45822',
    age: 28,
    gender: 'M',
    arrivalTime: Date.now() - 7200000,
    location: 'Fast Track 2',
    chiefComplaint: 'Ankle sprain',
    disposition: 'discharge',
    status: 'ready',
    physicianName: 'Dr. Chen',
    dischargeInstructions: 'RICE protocol, crutches provided',
    followUp: 'Orthopedics in 1 week',
    timeInED: 120,
  },
  {
    id: 'PT-7703',
    patientName: 'Sarah Thompson',
    patientId: 'MRN-45823',
    age: 55,
    gender: 'F',
    arrivalTime: Date.now() - 18000000,
    location: 'Acute 7',
    chiefComplaint: 'Acute stroke symptoms',
    disposition: 'transfer',
    status: 'arranging',
    targetDestination: 'Regional Stroke Center',
    physicianName: 'Dr. Patel',
    transportMode: 'Ambulance with critical care',
    timeInED: 300,
    waitTime: 90,
  },
  {
    id: 'PT-7704',
    patientName: 'Robert Kim',
    patientId: 'MRN-45824',
    age: 45,
    gender: 'M',
    arrivalTime: Date.now() - 10800000,
    location: 'Acute 5',
    chiefComplaint: 'Abdominal pain',
    disposition: 'observation',
    status: 'ready',
    targetDestination: 'Observation Unit',
    physicianName: 'Dr. Rodriguez',
    bedAssignment: 'OBS-12',
    timeInED: 180,
  },
  {
    id: 'PT-7705',
    patientName: 'Linda Martinez',
    patientId: 'MRN-45825',
    age: 38,
    gender: 'F',
    arrivalTime: Date.now() - 3600000,
    location: 'Acute 9',
    chiefComplaint: 'Migraine headache',
    disposition: 'discharge',
    status: 'completed',
    physicianName: 'Dr. Johnson',
    dischargeInstructions: 'Pain relieved, medications provided',
    followUp: 'PCP as needed',
    timeInED: 60,
  },
  {
    id: 'PT-7706',
    patientName: 'Michael Brown',
    patientId: 'MRN-45826',
    age: 68,
    gender: 'M',
    arrivalTime: Date.now() - 21600000,
    location: 'Acute 1',
    chiefComplaint: 'Sepsis, hypotension',
    disposition: 'admit',
    status: 'delayed',
    targetDestination: 'Medical ICU',
    physicianName: 'Dr. Lee',
    admittingService: 'Critical Care',
    delayReason: 'No ICU beds available',
    timeInED: 360,
    waitTime: 180,
  },
];

export default function EDDispositionManager() {
  const [dispositions, setDispositions] = useState<PatientDisposition[]>(SAMPLE_DISPOSITIONS);
  const [selectedPatient, setSelectedPatient] = useState<PatientDisposition | null>(SAMPLE_DISPOSITIONS[0]);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['details', 'instructions']));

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

  const getDispositionColor = (disposition: DispositionType) => {
    switch (disposition) {
      case 'admit': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'discharge': return 'bg-green-100 text-green-800 border-green-300';
      case 'transfer': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'observation': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'ama': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'deceased': return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getDispositionIcon = (disposition: DispositionType) => {
    switch (disposition) {
      case 'admit': return Building2;
      case 'discharge': return Home;
      case 'transfer': return Ambulance;
      case 'observation': return Bed;
      case 'ama': return AlertCircle;
      case 'deceased': return Heart;
    }
  };

  const getDispositionLabel = (disposition: DispositionType) => {
    switch (disposition) {
      case 'admit': return 'Admit to Hospital';
      case 'discharge': return 'Discharge Home';
      case 'transfer': return 'Transfer Out';
      case 'observation': return 'Observation Unit';
      case 'ama': return 'AMA';
      case 'deceased': return 'Deceased';
    }
  };

  const getStatusColor = (status: DispositionStatus) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'arranging': return 'bg-blue-100 text-blue-800';
      case 'ready': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'delayed': return 'bg-red-100 text-red-800';
    }
  };

  const updateDispositionStatus = (patientId: string, status: DispositionStatus) => {
    setDispositions(prev => prev.map(disp => {
      if (disp.id === patientId) {
        const updated = { ...disp, status };
        if (selectedPatient?.id === patientId) {
          setSelectedPatient(updated);
        }
        return updated;
      }
      return disp;
    }));
  };

  const stats = {
    totalPending: dispositions.filter(d => d.status !== 'completed').length,
    admissions: dispositions.filter(d => d.disposition === 'admit' && d.status !== 'completed').length,
    discharges: dispositions.filter(d => d.disposition === 'discharge' && d.status !== 'completed').length,
    transfers: dispositions.filter(d => d.disposition === 'transfer' && d.status !== 'completed').length,
    avgEDTime: Math.round(dispositions.reduce((sum, d) => sum + d.timeInED, 0) / dispositions.length),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <BusFront className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">ED Disposition Manager</h1>
                <p className="text-sm text-gray-600">Admit, Discharge, Transfer & Observation Coordination</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">{stats.admissions} Admits</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
                <Home className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-900">{stats.discharges} Discharges</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6 max-w-[1920px] mx-auto">
        <div className="grid grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Pending Actions</span>
              <Clock className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.totalPending}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Admissions</span>
              <Building2 className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.admissions}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Discharges</span>
              <Home className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.discharges}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Transfers</span>
              <Ambulance className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.transfers}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Avg ED Time (min)</span>
              <TrendingUp className="w-5 h-5 text-teal-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.avgEDTime}</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Disposition Queue</h2>
              </div>

              <div className="divide-y divide-gray-100 max-h-[calc(100vh-300px)] overflow-y-auto">
                {dispositions.map((patient) => {
                  const DispositionIcon = getDispositionIcon(patient.disposition);
                  return (
                    <div
                      key={patient.id}
                      onClick={() => setSelectedPatient(patient)}
                      className={`p-4 hover:bg-teal-50 cursor-pointer transition-all ${
                        selectedPatient?.id === patient.id ? 'bg-teal-50 border-l-4 border-teal-500' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className={`px-3 py-1 rounded-lg text-xs font-medium border flex items-center gap-1 ${getDispositionColor(patient.disposition)}`}>
                            <DispositionIcon className="w-3 h-3" />
                            {getDispositionLabel(patient.disposition)}
                          </span>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(patient.status)}`}>
                          {patient.status.toUpperCase()}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-gray-900 mb-1">{patient.patientName}</h3>
                      <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                        <User className="w-3 h-3" />
                        <span>{patient.age}{patient.gender} • {patient.patientId}</span>
                      </div>

                      <p className="text-sm text-gray-600 mb-2">{patient.chiefComplaint}</p>

                      {patient.targetDestination && (
                        <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                          <ArrowRight className="w-3 h-3" />
                          <span className="font-medium">{patient.targetDestination}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200">
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Clock className="w-3 h-3" />
                          <span>{patient.timeInED}m in ED</span>
                        </div>
                        <span className="text-xs text-gray-500">{patient.location}</span>
                      </div>

                      {patient.delayReason && (
                        <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-800">
                          <AlertCircle className="w-3 h-3 inline mr-1" />
                          {patient.delayReason}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="col-span-2">
            {selectedPatient ? (
              <div className="space-y-4">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold mb-1">{selectedPatient.patientName}</h2>
                        <div className="flex items-center gap-3 text-sm">
                          <span>{selectedPatient.age}{selectedPatient.gender} • {selectedPatient.patientId}</span>
                          <span>•</span>
                          <span>{selectedPatient.location}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`inline-block px-4 py-2 rounded-lg text-sm font-bold ${getDispositionColor(selectedPatient.disposition)} shadow-lg`}>
                          {getDispositionLabel(selectedPatient.disposition)}
                        </div>
                        <div className="mt-2">
                          <span className={`inline-block px-3 py-1 rounded-lg text-sm font-medium ${getStatusColor(selectedPatient.status)}`}>
                            {selectedPatient.status.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <button
                      onClick={() => toggleSection('details')}
                      className="w-full flex items-center justify-between mb-4 pb-3 border-b border-gray-200"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">Disposition Details</h3>
                      {expandedSections.has('details') ? (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-500" />
                      )}
                    </button>

                    {expandedSections.has('details') && (
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Chief Complaint</p>
                          <p className="text-base font-semibold text-gray-900">{selectedPatient.chiefComplaint}</p>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Attending Physician</p>
                          <p className="text-base font-semibold text-gray-900">{selectedPatient.physicianName}</p>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Arrival Time</p>
                          <p className="text-base font-semibold text-gray-900">
                            {new Date(selectedPatient.arrivalTime).toLocaleTimeString()}
                          </p>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Time in ED</p>
                          <p className="text-base font-semibold text-gray-900">{selectedPatient.timeInED} minutes</p>
                        </div>

                        {selectedPatient.targetDestination && (
                          <div className="col-span-2 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <ArrowRight className="w-5 h-5 text-blue-600" />
                              <h4 className="text-sm font-semibold text-blue-900">Destination</h4>
                            </div>
                            <p className="text-sm text-blue-800">{selectedPatient.targetDestination}</p>
                          </div>
                        )}

                        {selectedPatient.admittingService && (
                          <div className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 mb-1">Admitting Service</p>
                            <p className="text-base font-semibold text-gray-900">{selectedPatient.admittingService}</p>
                          </div>
                        )}

                        {selectedPatient.bedAssignment && (
                          <div className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 mb-1">Bed Assignment</p>
                            <p className="text-base font-semibold text-gray-900">{selectedPatient.bedAssignment}</p>
                          </div>
                        )}

                        {selectedPatient.transportMode && (
                          <div className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 mb-1">Transport Mode</p>
                            <p className="text-base font-semibold text-gray-900">{selectedPatient.transportMode}</p>
                          </div>
                        )}

                        {selectedPatient.waitTime && (
                          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                            <p className="text-xs text-amber-600 mb-1">Wait Time for Bed/Transport</p>
                            <p className="text-base font-semibold text-amber-900">{selectedPatient.waitTime} minutes</p>
                          </div>
                        )}

                        {selectedPatient.delayReason && (
                          <div className="col-span-2 p-4 bg-red-50 border border-red-200 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <AlertCircle className="w-5 h-5 text-red-600" />
                              <h4 className="text-sm font-semibold text-red-900">Delay Reason</h4>
                            </div>
                            <p className="text-sm text-red-800">{selectedPatient.delayReason}</p>
                          </div>
                        )}
                      </div>
                    )}

                    {(selectedPatient.dischargeInstructions || selectedPatient.followUp) && (
                      <>
                        <button
                          onClick={() => toggleSection('instructions')}
                          className="w-full flex items-center justify-between mb-4 pb-3 border-b border-gray-200"
                        >
                          <h3 className="text-lg font-semibold text-gray-900">Discharge Instructions</h3>
                          {expandedSections.has('instructions') ? (
                            <ChevronDown className="w-5 h-5 text-gray-500" />
                          ) : (
                            <ChevronRight className="w-5 h-5 text-gray-500" />
                          )}
                        </button>

                        {expandedSections.has('instructions') && (
                          <div className="space-y-4 mb-6">
                            {selectedPatient.dischargeInstructions && (
                              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <FileText className="w-5 h-5 text-green-600" />
                                  <h4 className="text-sm font-semibold text-green-900">Instructions</h4>
                                </div>
                                <p className="text-sm text-green-800">{selectedPatient.dischargeInstructions}</p>
                              </div>
                            )}

                            {selectedPatient.followUp && (
                              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <Users className="w-5 h-5 text-blue-600" />
                                  <h4 className="text-sm font-semibold text-blue-900">Follow-up</h4>
                                </div>
                                <p className="text-sm text-blue-800">{selectedPatient.followUp}</p>
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    )}

                    <div className="flex items-center gap-3">
                      {selectedPatient.status === 'pending' && (
                        <button
                          onClick={() => updateDispositionStatus(selectedPatient.id, 'arranging')}
                          className="flex-1 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all"
                        >
                          Start Arranging
                        </button>
                      )}

                      {selectedPatient.status === 'arranging' && (
                        <button
                          onClick={() => updateDispositionStatus(selectedPatient.id, 'ready')}
                          className="flex-1 px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg transition-all"
                        >
                          Mark Ready
                        </button>
                      )}

                      {selectedPatient.status === 'ready' && (
                        <button
                          onClick={() => updateDispositionStatus(selectedPatient.id, 'completed')}
                          className="flex-1 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                          <CheckCircle2 className="w-5 h-5" />
                          Complete Disposition
                        </button>
                      )}

                      {selectedPatient.status === 'completed' && (
                        <div className="flex-1 px-6 py-3 bg-green-100 text-green-800 font-semibold rounded-lg flex items-center justify-center gap-2">
                          <CheckCircle2 className="w-5 h-5" />
                          Disposition Completed
                        </div>
                      )}

                      {selectedPatient.status === 'delayed' && (
                        <button
                          onClick={() => updateDispositionStatus(selectedPatient.id, 'arranging')}
                          className="flex-1 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all"
                        >
                          Resume Arranging
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                <BusFront className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Patient Selected</h3>
                <p className="text-sm text-gray-600">Select a patient from the queue to manage their disposition</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
