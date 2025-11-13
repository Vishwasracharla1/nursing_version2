import React, { useState } from 'react';
import {
  ClipboardList,
  CheckCircle2,
  Circle,
  AlertTriangle,
  User,
  Bot,
  Clock,
  UserCheck,
  FileText,
  Camera,
  Shield,
  Heart,
  Pill,
  Thermometer,
  Activity,
  Eye,
  Stethoscope,
  AlertCircle,
  XCircle,
  Printer,
  Phone,
  MessageSquare,
} from 'lucide-react';

interface ChecklistItem {
  id: string;
  label: string;
  critical: boolean;
  category: string;
  status: 'pending' | 'done' | 'na';
  completedBy?: string;
  time?: string;
}

interface Patient {
  id: string;
  name: string;
  mrn: string;
  dob: string;
  age: number;
  procedure: string;
  surgeon: string;
  roomNumber: string;
  scheduledTime: string;
  allergies: string[];
  vitals: {
    bp: string;
    hr: string;
    temp: string;
    spo2: string;
  };
  consent: boolean;
  siteMark: boolean;
  npoCompliant: boolean;
  labs: boolean;
}

const samplePatients: Patient[] = [
  {
    id: 'P001',
    name: 'Ahmed Al-Mansouri',
    mrn: '12345678',
    dob: '1965-03-15',
    age: 58,
    procedure: 'Right Total Knee Arthroplasty',
    surgeon: 'Dr. Mohammed Ali',
    roomNumber: 'OR-3',
    scheduledTime: '08:00',
    allergies: [],
    vitals: { bp: '138/85', hr: '78', temp: '36.8°C', spo2: '98%' },
    consent: true,
    siteMark: true,
    npoCompliant: true,
    labs: true,
  },
  {
    id: 'P002',
    name: 'Fatima Hassan',
    mrn: '87654321',
    dob: '1975-07-22',
    age: 48,
    procedure: 'Laparoscopic Cholecystectomy',
    surgeon: 'Dr. Sarah Khan',
    roomNumber: 'OR-2',
    scheduledTime: '10:00',
    allergies: ['Penicillin'],
    vitals: { bp: '128/78', hr: '72', temp: '36.9°C', spo2: '99%' },
    consent: true,
    siteMark: false,
    npoCompliant: true,
    labs: true,
  },
  {
    id: 'P003',
    name: 'Mohammed Khalid',
    mrn: '11223344',
    dob: '1952-11-08',
    age: 71,
    procedure: 'Coronary Artery Bypass Graft (CABG)',
    surgeon: 'Dr. Ali Abdullah',
    roomNumber: 'OR-1',
    scheduledTime: '07:00',
    allergies: ['Latex'],
    vitals: { bp: '145/92', hr: '68', temp: '36.7°C', spo2: '96%' },
    consent: true,
    siteMark: true,
    npoCompliant: true,
    labs: true,
  },
];

const checklistTemplate: ChecklistItem[] = [
  { id: '1', label: 'Verify patient identity with 2 identifiers', critical: true, category: 'Identity', status: 'pending' },
  { id: '2', label: 'Check wristband matches medical record', critical: true, category: 'Identity', status: 'pending' },
  { id: '3', label: 'Review all allergies with patient', critical: true, category: 'Allergies', status: 'pending' },
  { id: '4', label: 'Apply allergy band if allergies present', critical: true, category: 'Allergies', status: 'pending' },
  { id: '5', label: 'Verify informed consent signed', critical: true, category: 'Consent', status: 'pending' },
  { id: '6', label: 'Confirm consent matches procedure', critical: true, category: 'Consent', status: 'pending' },
  { id: '7', label: 'Verify surgical site marked by surgeon', critical: true, category: 'Site', status: 'pending' },
  { id: '8', label: 'Confirm site marking matches laterality', critical: true, category: 'Site', status: 'pending' },
  { id: '9', label: 'Verify NPO status per protocol', critical: true, category: 'NPO', status: 'pending' },
  { id: '10', label: 'Document last oral intake', critical: true, category: 'NPO', status: 'pending' },
  { id: '11', label: 'Review medical history and comorbidities', critical: false, category: 'History', status: 'pending' },
  { id: '12', label: 'Obtain baseline vital signs', critical: true, category: 'Vitals', status: 'pending' },
  { id: '13', label: 'Verify required pre-op labs complete', critical: true, category: 'Labs', status: 'pending' },
  { id: '14', label: 'Review current medications', critical: false, category: 'Meds', status: 'pending' },
  { id: '15', label: 'Confirm pre-op medications given', critical: false, category: 'Meds', status: 'pending' },
  { id: '16', label: 'Verify implants/devices available', critical: true, category: 'Equipment', status: 'pending' },
  { id: '17', label: 'Remove jewelry and personal items', critical: false, category: 'Prep', status: 'pending' },
  { id: '18', label: 'Verify surgical site skin prep done', critical: true, category: 'Prep', status: 'pending' },
];

export default function ORPreOpChecklist() {
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [checklist, setChecklist] = useState<ChecklistItem[]>(checklistTemplate);
  const [showAllItems, setShowAllItems] = useState(false);

  const patient = samplePatients.find(p => p.id === selectedPatient);

  const toggleItem = (id: string) => {
    setChecklist(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              status: item.status === 'done' ? 'pending' : 'done',
              completedBy: item.status === 'done' ? undefined : 'Current User',
              time: item.status === 'done' ? undefined : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            }
          : item
      )
    );
  };

  const markAllDone = () => {
    setChecklist(prev =>
      prev.map(item => ({
        ...item,
        status: 'done',
        completedBy: 'Current User',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }))
    );
  };

  const totalItems = checklist.length;
  const doneItems = checklist.filter(i => i.status === 'done').length;
  const criticalItems = checklist.filter(i => i.critical);
  const criticalDone = criticalItems.filter(i => i.status === 'done').length;
  const progress = Math.round((doneItems / totalItems) * 100);

  const pendingCount = samplePatients.filter(p => !p.consent || !p.npoCompliant).length;
  const readyCount = samplePatients.filter(p => p.consent && p.npoCompliant).length;

  const itemsToShow = showAllItems ? checklist : checklist.filter(i => i.critical);

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <ClipboardList className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Pre-Operative Checklist</h1>
                <p className="text-sm text-gray-500">Patient verification & safety screening</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <Printer className="w-4 h-4" />
                Print
              </button>
              <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <Bot className="w-4 h-4" />
                AI Assistant
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="px-6 py-6 space-y-6">
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Total Patients</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{samplePatients.length}</span>
            </div>
            <p className="text-xs text-gray-500">Scheduled today</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">In Progress</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{pendingCount}</span>
            </div>
            <p className="text-xs text-gray-500">Being verified</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">Ready</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{readyCount}</span>
            </div>
            <p className="text-xs text-gray-500">Cleared for OR</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-700">Compliance</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">100%</span>
            </div>
            <p className="text-xs text-gray-500">Safety checks</p>
          </div>
        </div>

        {!patient ? (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Patient</h2>
              <div className="space-y-3">
                {samplePatients.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPatient(p.id)}
                    className="w-full text-left p-4 border-2 border-gray-200 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{p.name}</h3>
                          <span className="px-2 py-1 bg-purple-100 text-purple-700 border border-purple-200 rounded-lg text-xs font-bold">
                            {p.roomNumber}
                          </span>
                          <span className="text-sm text-gray-600">{p.scheduledTime}</span>
                          {p.allergies.length > 0 && (
                            <span className="px-2 py-1 bg-red-100 text-red-700 border border-red-200 rounded-lg text-xs font-bold flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              ALLERGY
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{p.procedure}</p>
                        <p className="text-xs text-gray-500 mt-1">MRN: {p.mrn} • {p.age}yo • Surgeon: {p.surgeon}</p>
                      </div>
                      <div className="flex gap-2">
                        {p.consent ? (
                          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5 text-white" />
                          </div>
                        ) : (
                          <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                            <XCircle className="w-5 h-5 text-white" />
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-4">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-2xl font-bold text-gray-900">{patient.name}</h2>
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 border border-purple-200 rounded-lg text-sm font-bold">
                          {patient.roomNumber}
                        </span>
                        {patient.allergies.length > 0 && (
                          <span className="px-3 py-1 bg-red-100 text-red-700 border border-red-200 rounded-lg text-sm font-bold flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            ALLERGY: {patient.allergies.join(', ')}
                          </span>
                        )}
                      </div>
                      <p className="text-lg text-gray-700 mb-2">{patient.procedure}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>MRN: {patient.mrn}</span>
                        <span>DOB: {patient.dob}</span>
                        <span>{patient.age} years old</span>
                        <span>Scheduled: {patient.scheduledTime}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedPatient(null)}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                    >
                      Change Patient
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Heart className="w-4 h-4 text-red-600" />
                        <span className="text-xs text-gray-600">BP</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{patient.vitals.bp}</p>
                    </div>
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Activity className="w-4 h-4 text-red-600" />
                        <span className="text-xs text-gray-600">HR</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{patient.vitals.hr} bpm</p>
                    </div>
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Thermometer className="w-4 h-4 text-orange-600" />
                        <span className="text-xs text-gray-600">Temp</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{patient.vitals.temp}</p>
                    </div>
                    <div className="bg-teal-50 border border-teal-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Activity className="w-4 h-4 text-teal-600" />
                        <span className="text-xs text-gray-600">SpO2</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{patient.vitals.spo2}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">Pre-Op Checklist</h3>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setShowAllItems(!showAllItems)}
                        className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-medium rounded-lg transition-colors"
                      >
                        {showAllItems ? 'Show Critical Only' : 'Show All Items'}
                      </button>
                      <button
                        onClick={markAllDone}
                        className="px-3 py-1.5 bg-purple-500 hover:bg-purple-600 text-white text-xs font-medium rounded-lg transition-colors"
                      >
                        Mark All Done
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {itemsToShow.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => toggleItem(item.id)}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                          item.status === 'done'
                            ? 'bg-green-50 border-green-300 hover:border-green-400'
                            : 'bg-white border-gray-200 hover:border-purple-400'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5">
                            {item.status === 'done' ? (
                              <CheckCircle2 className="w-6 h-6 text-green-600" />
                            ) : (
                              <Circle className="w-6 h-6 text-gray-400" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <p className={`text-sm font-medium ${item.status === 'done' ? 'text-gray-600 line-through' : 'text-gray-900'}`}>
                                {item.label}
                              </p>
                              {item.critical && item.status !== 'done' && (
                                <span className="px-2 py-0.5 bg-red-100 text-red-700 border border-red-200 rounded text-xs font-bold">
                                  CRITICAL
                                </span>
                              )}
                            </div>
                            {item.completedBy && (
                              <p className="text-xs text-gray-600">
                                ✓ Completed by {item.completedBy} at {item.time}
                              </p>
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress</h3>

                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Overall Completion</span>
                    <span className="text-2xl font-bold text-purple-600">{progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-purple-600 h-4 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-purple-600" />
                        <span className="text-sm font-medium text-purple-900">Critical Items</span>
                      </div>
                      <span className="text-lg font-bold text-purple-900">
                        {criticalDone}/{criticalItems.length}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Total Items</span>
                      <span className="text-lg font-bold text-gray-900">
                        {doneItems}/{totalItems}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full px-4 py-3 bg-purple-500 hover:bg-purple-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" />
                    Call Surgeon
                  </button>
                  <button className="w-full px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Contact Anesthesia
                  </button>
                  <button className="w-full px-4 py-3 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <UserCheck className="w-4 h-4" />
                    Clear for OR
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-purple-900">AI Safety Assistant</h3>
                    <p className="text-xs text-purple-700">Real-time verification</p>
                  </div>
                </div>
                <p className="text-xs text-purple-800 leading-relaxed">
                  All critical safety items verified. Patient is ready for surgical procedure.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
