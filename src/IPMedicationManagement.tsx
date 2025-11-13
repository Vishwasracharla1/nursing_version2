import React, { useState } from 'react';
import {
  Pill,
  Clock,
  AlertTriangle,
  CheckCircle2,
  User,
  Search,
  Syringe,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Shield,
  Bot,
  Activity,
  Sparkles,
} from 'lucide-react';

interface Medication {
  id: string;
  patientName: string;
  room: string;
  medication: string;
  dose: string;
  route: string;
  scheduledTime: string;
  status: 'due-now' | 'upcoming' | 'overdue' | 'completed' | 'refused';
  priority: 'stat' | 'high' | 'normal';
  allergies: string[];
  interactions: string[];
  prn: boolean;
  lastGiven?: string;
}

interface IVCalculation {
  medication: string;
  concentration: string;
  rate: string;
  compatible: boolean;
  warnings: string[];
}

const medicationData: Medication[] = [
  {
    id: 'MED-001',
    patientName: 'Ahmed Al-Mansouri',
    room: '412-A',
    medication: 'Ceftriaxone 1g',
    dose: '1g',
    route: 'IV',
    scheduledTime: '09:00',
    status: 'overdue',
    priority: 'high',
    allergies: [],
    interactions: [],
    prn: false,
  },
  {
    id: 'MED-002',
    patientName: 'Fatima Hassan',
    room: '408-B',
    medication: 'Insulin Aspart',
    dose: '8 units',
    route: 'SC',
    scheduledTime: '09:15',
    status: 'due-now',
    priority: 'high',
    allergies: [],
    interactions: [],
    prn: false,
    lastGiven: '08:15',
  },
  {
    id: 'MED-003',
    patientName: 'Mohammed Khalid',
    room: '415-A',
    medication: 'Warfarin 5mg',
    dose: '5mg',
    route: 'PO',
    scheduledTime: '09:30',
    status: 'upcoming',
    priority: 'high',
    allergies: [],
    interactions: ['Check INR before admin'],
    prn: false,
  },
  {
    id: 'MED-004',
    patientName: 'Sara Abdullah',
    room: '410-A',
    medication: 'Morphine 4mg',
    dose: '2-4mg',
    route: 'IV',
    scheduledTime: 'PRN',
    status: 'due-now',
    priority: 'normal',
    allergies: [],
    interactions: [],
    prn: true,
    lastGiven: '06:30',
  },
  {
    id: 'MED-005',
    patientName: 'Ahmed Al-Mansouri',
    room: '412-A',
    medication: 'Metformin 500mg',
    dose: '500mg',
    route: 'PO',
    scheduledTime: '09:00',
    status: 'completed',
    priority: 'normal',
    allergies: [],
    interactions: [],
    prn: false,
  },
];

const ivCalculations: IVCalculation[] = [
  {
    medication: 'Dopamine 400mg in 250ml D5W',
    concentration: '1600 mcg/ml',
    rate: '5 mcg/kg/min (70kg) = 13.1 ml/hr',
    compatible: true,
    warnings: [],
  },
  {
    medication: 'Heparin 25,000 units in 250ml NS',
    concentration: '100 units/ml',
    rate: '1000 units/hr = 10 ml/hr',
    compatible: true,
    warnings: ['Check aPTT before admin', 'Bleeding risk - monitor'],
  },
];

export default function IPMedicationManagement() {
  const [selectedTab, setSelectedTab] = useState<'med-pass' | 'iv-calc' | 'prn'>('med-pass');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [expandedMed, setExpandedMed] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'overdue':
        return 'border-red-200 bg-red-50';
      case 'due-now':
        return 'border-amber-200 bg-amber-50';
      case 'upcoming':
        return 'border-blue-200 bg-blue-50';
      case 'completed':
        return 'border-teal-200 bg-teal-50';
      case 'refused':
        return 'border-gray-200 bg-gray-50';
      default:
        return 'border-gray-200 bg-white';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'overdue':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'due-now':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'upcoming':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'completed':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const filteredMeds = medicationData.filter((med) => {
    if (filterStatus === 'all') return true;
    return med.status === filterStatus;
  });

  const dueCounts = {
    overdue: medicationData.filter((m) => m.status === 'overdue').length,
    dueNow: medicationData.filter((m) => m.status === 'due-now').length,
    upcoming: medicationData.filter((m) => m.status === 'upcoming').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <Pill className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Medication Management</h1>
                <p className="text-sm text-gray-600">Smart Medication Pass & BCMA</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
              <Bot className="w-4 h-4" />
              AI Optimize Route
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 py-6 space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-gray-700">Overdue</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{dueCounts.overdue}</span>
            </div>
            <p className="text-xs text-gray-600">Immediate attention required</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">Due Now</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{dueCounts.dueNow}</span>
            </div>
            <p className="text-xs text-gray-600">Within next 15 minutes</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Upcoming</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{dueCounts.upcoming}</span>
            </div>
            <p className="text-xs text-gray-600">Next hour</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-card overflow-hidden">
          <div className="border-b border-gray-200 px-6 py-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSelectedTab('med-pass')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedTab === 'med-pass'
                    ? 'bg-primary-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Medication Pass
              </button>
              <button
                onClick={() => setSelectedTab('iv-calc')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedTab === 'iv-calc'
                    ? 'bg-primary-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                IV Calculator
              </button>
              <button
                onClick={() => setSelectedTab('prn')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedTab === 'prn'
                    ? 'bg-primary-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                PRN Medications
              </button>
            </div>
          </div>

          {selectedTab === 'med-pass' && (
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search patient, room, or medication..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="all">All Status</option>
                  <option value="overdue">Overdue</option>
                  <option value="due-now">Due Now</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div className="space-y-3">
                {filteredMeds.map((med) => (
                  <div
                    key={med.id}
                    className={`border rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden ${getStatusColor(
                      med.status
                    )}`}
                  >
                    <div className="p-4">
                      <div className="flex items-start gap-4 mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-mono text-gray-400">{med.id}</span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusBadge(
                                med.status
                              )}`}
                            >
                              {med.status.replace('-', ' ').toUpperCase()}
                            </span>
                            {med.prn && (
                              <span className="px-2 py-0.5 bg-primary-50 text-primary-700 border border-primary-200 rounded-full text-xs font-medium">
                                PRN
                              </span>
                            )}
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {med.medication}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {med.dose} - {med.route} at {med.scheduledTime}
                          </p>
                        </div>
                        <button
                          onClick={() => setExpandedMed(expandedMed === med.id ? null : med.id)}
                          className="p-2 hover:bg-white/50 rounded-lg transition-colors"
                        >
                          {expandedMed === med.id ? (
                            <ChevronUp className="w-5 h-5 text-gray-400" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-400" />
                          )}
                        </button>
                      </div>

                      {med.interactions.length > 0 && (
                        <div className="mb-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-xs font-semibold text-amber-900 mb-1">
                                Interaction Alert
                              </p>
                              {med.interactions.map((interaction, idx) => (
                                <p key={idx} className="text-xs text-amber-700">
                                  {interaction}
                                </p>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                              <User className="w-4 h-4 text-white" />
                            </div>
                            <span>Nurse Action</span>
                          </div>

                          <div className="p-3 bg-white border border-gray-200 rounded-xl">
                            <p className="text-xs text-gray-600 mb-1">Patient</p>
                            <p className="text-sm font-semibold text-gray-900">{med.patientName}</p>
                            <p className="text-xs text-gray-600">{med.room}</p>
                          </div>

                          <button
                            disabled={med.status === 'completed'}
                            className={`w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                              med.status === 'completed'
                                ? 'bg-teal-50 text-teal-700 border-2 border-teal-200 cursor-not-allowed'
                                : 'bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5'
                            }`}
                          >
                            {med.status === 'completed' ? (
                              <span className="flex items-center justify-center gap-2">
                                <CheckCircle2 className="w-4 h-4" />
                                Administered
                              </span>
                            ) : (
                              'Administer Medication'
                            )}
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
                              BCMA Validator
                            </div>
                            <div className="text-xs text-gray-600">
                              5 Rights verification & barcode validation
                            </div>
                          </div>

                          {med.status !== 'completed' && (
                            <button className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                              <span className="flex items-center justify-center gap-2">
                                <Sparkles className="w-4 h-4" />
                                Verify BCMA
                              </span>
                            </button>
                          )}
                        </div>
                      </div>

                      {expandedMed === med.id && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                                <Shield className="w-4 h-4 text-primary-600" />
                                5 Rights Verification
                              </h4>
                              <div className="space-y-2 text-sm">
                                <label className="flex items-center gap-2">
                                  <input type="checkbox" className="rounded" />
                                  <span className="text-gray-700">Right Patient</span>
                                </label>
                                <label className="flex items-center gap-2">
                                  <input type="checkbox" className="rounded" />
                                  <span className="text-gray-700">Right Medication</span>
                                </label>
                                <label className="flex items-center gap-2">
                                  <input type="checkbox" className="rounded" />
                                  <span className="text-gray-700">Right Dose</span>
                                </label>
                                <label className="flex items-center gap-2">
                                  <input type="checkbox" className="rounded" />
                                  <span className="text-gray-700">Right Route</span>
                                </label>
                                <label className="flex items-center gap-2">
                                  <input type="checkbox" className="rounded" />
                                  <span className="text-gray-700">Right Time</span>
                                </label>
                              </div>
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                                <Activity className="w-4 h-4 text-primary-600" />
                                Pre-Administration
                              </h4>
                              <div className="space-y-1 text-xs text-gray-700">
                                <p>
                                  <span className="font-medium">Allergies:</span>{' '}
                                  {med.allergies.length > 0 ? med.allergies.join(', ') : 'None'}
                                </p>
                                <p>
                                  <span className="font-medium">Last Vitals:</span> BP 128/82, HR 78
                                </p>
                                {med.lastGiven && (
                                  <p>
                                    <span className="font-medium">Last Given:</span> {med.lastGiven}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedTab === 'iv-calc' && (
            <div className="p-6 space-y-6">
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Syringe className="w-5 h-5 text-primary-600" />
                  IV Drip Rate Calculator
                </h3>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Medication
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Dopamine"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Dose (mg)
                    </label>
                    <input
                      type="number"
                      placeholder="400"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Volume (ml)
                    </label>
                    <input
                      type="number"
                      placeholder="250"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>

                <button className="w-full px-4 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                  Calculate Rate
                </button>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Active IV Drips</h3>
                <div className="space-y-3">
                  {ivCalculations.map((iv, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-gray-200 rounded-xl p-4 shadow-card hover:shadow-card-hover transition-all"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-gray-900">{iv.medication}</p>
                          <p className="text-sm text-gray-600">
                            Concentration: {iv.concentration}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            iv.compatible
                              ? 'bg-teal-50 text-teal-700 border border-teal-200'
                              : 'bg-red-50 text-red-700 border border-red-200'
                          }`}
                        >
                          {iv.compatible ? 'Compatible' : 'Incompatible'}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-primary-600 mb-2">Rate: {iv.rate}</p>
                      {iv.warnings.length > 0 && (
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                          {iv.warnings.map((warning, wIdx) => (
                            <div key={wIdx} className="flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                              <p className="text-xs text-amber-700">{warning}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'prn' && (
            <div className="p-6 space-y-4">
              {medicationData
                .filter((m) => m.prn)
                .map((med) => (
                  <div
                    key={med.id}
                    className="bg-white border border-gray-200 rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden"
                  >
                    <div className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-0.5 bg-primary-50 text-primary-700 border border-primary-200 rounded-full text-xs font-medium">
                              PRN
                            </span>
                            <span className="text-xs font-mono text-gray-400">{med.id}</span>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {med.medication}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3">
                            {med.patientName} - {med.room}
                          </p>

                          <div className="p-3 bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-xl mb-3">
                            <div className="flex items-center gap-2 mb-1">
                              <Bot className="w-4 h-4 text-primary-600" />
                              <span className="text-xs font-semibold text-primary-600">
                                AI Suggestion
                              </span>
                            </div>
                            <p className="text-xs text-gray-700">
                              Patient reported pain 7/10 at 08:45. Consider administering 4mg dose.
                            </p>
                          </div>

                          <div className="grid grid-cols-3 gap-3 text-xs">
                            <div>
                              <p className="text-gray-600">Dose Range</p>
                              <p className="font-medium text-gray-900">{med.dose}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Route</p>
                              <p className="font-medium text-gray-900">{med.route}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Last Given</p>
                              <p className="font-medium text-gray-900">
                                {med.lastGiven || 'Not given'}
                              </p>
                            </div>
                          </div>
                        </div>

                        <button className="px-4 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                          Administer
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
