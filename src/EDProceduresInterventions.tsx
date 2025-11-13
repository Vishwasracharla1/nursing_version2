import React, { useState } from 'react';
import {
  Syringe,
  Activity,
  Heart,
  Droplet,
  Wind,
  Zap,
  Clock,
  CheckCircle2,
  User,
  AlertCircle,
  Timer,
  FileText,
  Camera,
  ChevronRight,
  ChevronDown,
  Play,
  Check,
  XCircle,
} from 'lucide-react';

type ProcedureType = 'iv-access' | 'catheter' | 'intubation' | 'ng-tube' | 'chest-tube' | 'lumbar-puncture' | 'cardioversion' | 'wound-care';
type ProcedureStatus = 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
type Priority = 'stat' | 'urgent' | 'routine';

interface Procedure {
  id: string;
  patientName: string;
  patientId: string;
  location: string;
  procedureType: ProcedureType;
  procedureName: string;
  priority: Priority;
  indication: string;
  orderedBy: string;
  orderedTime: number;
  status: ProcedureStatus;
  performedBy?: string;
  startTime?: number;
  completedTime?: number;
  attempts?: number;
  complications?: string;
  notes?: string;
  timeSinceOrder: number;
}

interface ProcedureStep {
  id: string;
  step: string;
  completed: boolean;
  timestamp?: number;
}

const SAMPLE_PROCEDURES: Procedure[] = [
  {
    id: 'PROC-001',
    patientName: 'Emma Wilson',
    patientId: 'PT-9901',
    location: 'Resus 1',
    procedureType: 'intubation',
    procedureName: 'Endotracheal Intubation',
    priority: 'stat',
    indication: 'Respiratory failure - decreased LOC',
    orderedBy: 'Dr. Martinez',
    orderedTime: Date.now() - 180000,
    status: 'in-progress',
    performedBy: 'Dr. Chen',
    startTime: Date.now() - 120000,
    attempts: 1,
    timeSinceOrder: 3,
  },
  {
    id: 'PROC-002',
    patientName: 'James Anderson',
    patientId: 'PT-9902',
    location: 'Trauma Bay 2',
    procedureType: 'chest-tube',
    procedureName: 'Chest Tube Insertion',
    priority: 'stat',
    indication: 'Tension pneumothorax',
    orderedBy: 'Dr. Rodriguez',
    orderedTime: Date.now() - 300000,
    status: 'scheduled',
    timeSinceOrder: 5,
  },
  {
    id: 'PROC-003',
    patientName: 'Sarah Kim',
    patientId: 'PT-9903',
    location: 'Acute 5',
    procedureType: 'iv-access',
    procedureName: 'Peripheral IV - 18G',
    priority: 'urgent',
    indication: 'Medication administration - sepsis',
    orderedBy: 'Dr. Patel',
    orderedTime: Date.now() - 420000,
    status: 'completed',
    performedBy: 'RN Davis',
    startTime: Date.now() - 400000,
    completedTime: Date.now() - 360000,
    attempts: 2,
    timeSinceOrder: 7,
  },
  {
    id: 'PROC-004',
    patientName: 'Michael Thompson',
    patientId: 'PT-9904',
    location: 'Acute 8',
    procedureType: 'catheter',
    procedureName: 'Foley Catheter Insertion',
    priority: 'routine',
    indication: 'Urinary retention',
    orderedBy: 'Dr. Johnson',
    orderedTime: Date.now() - 600000,
    status: 'scheduled',
    timeSinceOrder: 10,
  },
  {
    id: 'PROC-005',
    patientName: 'Linda Garcia',
    patientId: 'PT-9905',
    location: 'Acute 3',
    procedureType: 'ng-tube',
    procedureName: 'Nasogastric Tube Insertion',
    priority: 'urgent',
    indication: 'Gastric decompression - bowel obstruction',
    orderedBy: 'Dr. Lee',
    orderedTime: Date.now() - 240000,
    status: 'in-progress',
    performedBy: 'RN Wilson',
    startTime: Date.now() - 180000,
    timeSinceOrder: 4,
  },
];

const INTUBATION_STEPS: ProcedureStep[] = [
  { id: 's1', step: 'Pre-oxygenate patient (100% O2 x 3-5 min)', completed: true, timestamp: Date.now() - 600000 },
  { id: 's2', step: 'Prepare equipment (laryngoscope, ET tube, suction)', completed: true, timestamp: Date.now() - 540000 },
  { id: 's3', step: 'Administer induction agent (e.g., Etomidate)', completed: true, timestamp: Date.now() - 480000 },
  { id: 's4', step: 'Administer paralytic (e.g., Rocuronium)', completed: true, timestamp: Date.now() - 420000 },
  { id: 's5', step: 'Position patient (sniffing position)', completed: true, timestamp: Date.now() - 360000 },
  { id: 's6', step: 'Perform laryngoscopy and visualize cords', completed: false },
  { id: 's7', step: 'Insert ET tube through vocal cords', completed: false },
  { id: 's8', step: 'Inflate cuff and confirm placement (ETCO2)', completed: false },
  { id: 's9', step: 'Secure tube and obtain chest X-ray', completed: false },
  { id: 's10', step: 'Document procedure and post-intubation vitals', completed: false },
];

export default function EDProceduresInterventions() {
  const [procedures, setProcedures] = useState<Procedure[]>(SAMPLE_PROCEDURES);
  const [selectedProcedure, setSelectedProcedure] = useState<Procedure | null>(SAMPLE_PROCEDURES[0]);
  const [procedureSteps, setProcedureSteps] = useState<ProcedureStep[]>(INTUBATION_STEPS);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['details', 'steps']));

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

  const getProcedureTypeColor = (type: ProcedureType) => {
    switch (type) {
      case 'iv-access': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'catheter': return 'bg-teal-100 text-teal-800 border-teal-300';
      case 'intubation': return 'bg-red-100 text-red-800 border-red-300';
      case 'ng-tube': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'chest-tube': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'lumbar-puncture': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'cardioversion': return 'bg-pink-100 text-pink-800 border-pink-300';
      case 'wound-care': return 'bg-green-100 text-green-800 border-green-300';
    }
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'stat': return 'bg-red-600 text-white';
      case 'urgent': return 'bg-orange-500 text-white';
      case 'routine': return 'bg-blue-500 text-white';
    }
  };

  const getStatusColor = (status: ProcedureStatus) => {
    switch (status) {
      case 'scheduled': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
    }
  };

  const updateProcedureStatus = (procedureId: string, status: ProcedureStatus) => {
    setProcedures(prev => prev.map(proc => {
      if (proc.id === procedureId) {
        const updated = {
          ...proc,
          status,
          startTime: status === 'in-progress' && !proc.startTime ? Date.now() : proc.startTime,
          completedTime: status === 'completed' ? Date.now() : proc.completedTime,
        };
        if (selectedProcedure?.id === procedureId) {
          setSelectedProcedure(updated);
        }
        return updated;
      }
      return proc;
    }));
  };

  const toggleStep = (stepId: string) => {
    setProcedureSteps(prev => prev.map(step =>
      step.id === stepId
        ? { ...step, completed: !step.completed, timestamp: !step.completed ? Date.now() : step.timestamp }
        : step
    ));
  };

  const stats = {
    totalProcedures: procedures.length,
    statPriority: procedures.filter(p => p.priority === 'stat').length,
    inProgress: procedures.filter(p => p.status === 'in-progress').length,
    completed: procedures.filter(p => p.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Syringe className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">ED Procedures & Interventions</h1>
                <p className="text-sm text-gray-600">IV Access, Catheterization, Intubation & Critical Procedures</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 rounded-lg">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-red-900">{stats.statPriority} STAT</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 border border-purple-200 rounded-lg">
                <Activity className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-medium text-purple-900">{stats.inProgress} In Progress</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6 max-w-[1920px] mx-auto">
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Total Procedures</span>
              <Syringe className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.totalProcedures}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">STAT Priority</span>
              <Zap className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.statPriority}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">In Progress</span>
              <Activity className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.inProgress}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Completed</span>
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.completed}</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Active Procedures</h2>
              </div>

              <div className="divide-y divide-gray-100 max-h-[calc(100vh-300px)] overflow-y-auto">
                {procedures.map((procedure) => (
                  <div
                    key={procedure.id}
                    onClick={() => setSelectedProcedure(procedure)}
                    className={`p-4 hover:bg-purple-50 cursor-pointer transition-all ${
                      selectedProcedure?.id === procedure.id ? 'bg-purple-50 border-l-4 border-purple-500' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${getPriorityColor(procedure.priority)}`}>
                          {procedure.priority.toUpperCase()}
                        </span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(procedure.status)}`}>
                        {procedure.status.replace('-', ' ').toUpperCase()}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-gray-900 mb-1">{procedure.procedureName}</h3>
                    <span className={`inline-block px-2 py-1 rounded-lg text-xs font-medium border ${getProcedureTypeColor(procedure.procedureType)} mb-2`}>
                      {procedure.procedureType.replace('-', ' ').toUpperCase()}
                    </span>

                    <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                      <User className="w-3 h-3" />
                      <span>{procedure.patientName} • {procedure.patientId}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                      <AlertCircle className="w-3 h-3" />
                      <span>{procedure.indication}</span>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Timer className="w-3 h-3" />
                        <span>{procedure.timeSinceOrder}m ago</span>
                      </div>
                      <span className="text-xs text-gray-500">{procedure.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-2">
            {selectedProcedure ? (
              <div className="space-y-4">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold mb-1">{selectedProcedure.procedureName}</h2>
                        <div className="flex items-center gap-3 text-sm">
                          <span>{selectedProcedure.patientName}</span>
                          <span>•</span>
                          <span>{selectedProcedure.location}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`inline-block px-4 py-2 rounded-lg text-sm font-bold ${getPriorityColor(selectedProcedure.priority)} shadow-lg`}>
                          {selectedProcedure.priority.toUpperCase()}
                        </div>
                        <div className="mt-2">
                          <span className={`inline-block px-3 py-1 rounded-lg text-sm font-medium ${getStatusColor(selectedProcedure.status)}`}>
                            {selectedProcedure.status.replace('-', ' ').toUpperCase()}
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
                      <h3 className="text-lg font-semibold text-gray-900">Procedure Details</h3>
                      {expandedSections.has('details') ? (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-500" />
                      )}
                    </button>

                    {expandedSections.has('details') && (
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Patient</p>
                          <p className="text-base font-semibold text-gray-900">{selectedProcedure.patientName}</p>
                          <p className="text-sm text-gray-600">{selectedProcedure.patientId}</p>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Location</p>
                          <p className="text-base font-semibold text-gray-900">{selectedProcedure.location}</p>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Ordered By</p>
                          <p className="text-base font-semibold text-gray-900">{selectedProcedure.orderedBy}</p>
                          <p className="text-sm text-gray-600">
                            {new Date(selectedProcedure.orderedTime).toLocaleTimeString()}
                          </p>
                        </div>

                        {selectedProcedure.performedBy && (
                          <div className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 mb-1">Performed By</p>
                            <p className="text-base font-semibold text-gray-900">{selectedProcedure.performedBy}</p>
                          </div>
                        )}

                        {selectedProcedure.attempts && (
                          <div className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 mb-1">Attempts</p>
                            <p className="text-base font-semibold text-gray-900">{selectedProcedure.attempts}</p>
                          </div>
                        )}

                        <div className="col-span-2 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertCircle className="w-5 h-5 text-amber-600" />
                            <h4 className="text-sm font-semibold text-amber-900">Indication</h4>
                          </div>
                          <p className="text-sm text-amber-800">{selectedProcedure.indication}</p>
                        </div>
                      </div>
                    )}

                    {selectedProcedure.status === 'in-progress' && (
                      <>
                        <button
                          onClick={() => toggleSection('steps')}
                          className="w-full flex items-center justify-between mb-4 pb-3 border-b border-gray-200"
                        >
                          <h3 className="text-lg font-semibold text-gray-900">Procedure Steps</h3>
                          {expandedSections.has('steps') ? (
                            <ChevronDown className="w-5 h-5 text-gray-500" />
                          ) : (
                            <ChevronRight className="w-5 h-5 text-gray-500" />
                          )}
                        </button>

                        {expandedSections.has('steps') && (
                          <div className="space-y-3 mb-6">
                            {procedureSteps.map((step, index) => (
                              <div
                                key={step.id}
                                className={`p-4 rounded-lg border-2 transition-all ${
                                  step.completed
                                    ? 'bg-green-50 border-green-300'
                                    : 'bg-gray-50 border-gray-200 hover:border-purple-300'
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <button
                                    onClick={() => toggleStep(step.id)}
                                    className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                                      step.completed
                                        ? 'bg-green-500 border-green-500'
                                        : 'bg-white border-gray-300 hover:border-purple-500'
                                    }`}
                                  >
                                    {step.completed && <Check className="w-4 h-4 text-white" />}
                                  </button>
                                  <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                      <p className={`text-sm font-medium ${step.completed ? 'text-green-900 line-through' : 'text-gray-900'}`}>
                                        {index + 1}. {step.step}
                                      </p>
                                      {step.timestamp && (
                                        <span className="text-xs text-gray-500">
                                          {new Date(step.timestamp).toLocaleTimeString()}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    )}

                    <div className="flex items-center gap-3">
                      {selectedProcedure.status === 'scheduled' && (
                        <button
                          onClick={() => updateProcedureStatus(selectedProcedure.id, 'in-progress')}
                          className="flex-1 px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                          <Play className="w-5 h-5" />
                          Start Procedure
                        </button>
                      )}

                      {selectedProcedure.status === 'in-progress' && (
                        <button
                          onClick={() => updateProcedureStatus(selectedProcedure.id, 'completed')}
                          className="flex-1 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                          <Check className="w-5 h-5" />
                          Complete Procedure
                        </button>
                      )}

                      {selectedProcedure.status === 'completed' && (
                        <div className="flex-1 px-6 py-3 bg-green-100 text-green-800 font-semibold rounded-lg flex items-center justify-center gap-2">
                          <CheckCircle2 className="w-5 h-5" />
                          Procedure Completed
                        </div>
                      )}

                      {selectedProcedure.status !== 'completed' && selectedProcedure.status !== 'cancelled' && (
                        <button
                          onClick={() => updateProcedureStatus(selectedProcedure.id, 'cancelled')}
                          className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                          <XCircle className="w-5 h-5" />
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                <Syringe className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Procedure Selected</h3>
                <p className="text-sm text-gray-600">Select a procedure from the list to view details and track progress</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
