import React, { useState } from 'react';
import {
  CheckCircle2,
  Home,
  FileText,
  Pill,
  Calendar,
  AlertTriangle,
  CheckSquare,
  Clock,
  User,
  Bot,
  Download,
  Send,
  Video,
  BookOpen,
  Car,
  Heart,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';

interface DischargePatient {
  id: string;
  name: string;
  room: string;
  admitDate: string;
  diagnosis: string;
  dischargeDate: string;
  readinessScore: number;
  barriers: string[];
  checklist: DischargeChecklistItem[];
  medications: DischargeMedication[];
  followUp: FollowUpAppointment[];
  education: EducationItem[];
  transportation: string;
  homeSupport: string;
}

interface DischargeChecklistItem {
  id: string;
  item: string;
  completed: boolean;
  required: boolean;
  category: string;
}

interface DischargeMedication {
  id: string;
  name: string;
  dose: string;
  frequency: string;
  duration: string;
  instructions: string;
  reconciled: boolean;
}

interface FollowUpAppointment {
  id: string;
  specialty: string;
  provider: string;
  timeframe: string;
  scheduled: boolean;
  date?: string;
}

interface EducationItem {
  id: string;
  topic: string;
  completed: boolean;
  teachBackValidated: boolean;
  language: 'English' | 'Arabic';
  materials: string[];
}

const dischargePatients: DischargePatient[] = [
  {
    id: 'PT-001',
    name: 'Ahmed Al-Mansouri',
    room: '412-A',
    admitDate: '2025-11-02',
    diagnosis: 'Pneumonia, Type 2 DM',
    dischargeDate: '2025-11-06',
    readinessScore: 75,
    barriers: ['Home oxygen setup pending', 'Family education incomplete'],
    checklist: [
      { id: 'CL-001', item: 'Discharge order received', completed: true, required: true, category: 'Orders' },
      { id: 'CL-002', item: 'Final vitals recorded', completed: true, required: true, category: 'Clinical' },
      { id: 'CL-003', item: 'Medication reconciliation', completed: true, required: true, category: 'Medications' },
      { id: 'CL-004', item: 'Patient education completed', completed: false, required: true, category: 'Education' },
      { id: 'CL-005', item: 'Teach-back validated', completed: false, required: true, category: 'Education' },
      { id: 'CL-006', item: 'Follow-up appointments scheduled', completed: false, required: true, category: 'Follow-up' },
      { id: 'CL-007', item: 'Transportation arranged', completed: false, required: true, category: 'Logistics' },
      { id: 'CL-008', item: 'Home oxygen ordered', completed: false, required: true, category: 'DME' },
      { id: 'CL-009', item: 'Discharge summary signed', completed: false, required: true, category: 'Documentation' },
    ],
    medications: [
      { id: 'MED-001', name: 'Ceftriaxone', dose: '1g', frequency: 'Once daily', duration: '3 more days', instructions: 'Complete full course', reconciled: true },
      { id: 'MED-002', name: 'Metformin', dose: '500mg', frequency: 'Twice daily', duration: 'Ongoing', instructions: 'Take with meals', reconciled: true },
      { id: 'MED-003', name: 'Insulin Aspart', dose: 'Sliding scale', frequency: 'As needed', duration: 'Ongoing', instructions: 'Check blood sugar before meals', reconciled: true },
    ],
    followUp: [
      { id: 'FU-001', specialty: 'Primary Care', provider: 'Dr. Sarah Khan', timeframe: '1 week', scheduled: false },
      { id: 'FU-002', specialty: 'Pulmonology', provider: 'Dr. Ahmed Hassan', timeframe: '2 weeks', scheduled: false },
      { id: 'FU-003', specialty: 'Endocrinology', provider: 'Dr. Fatima Ali', timeframe: '1 month', scheduled: false },
    ],
    education: [
      { id: 'EDU-001', topic: 'Medication management', completed: true, teachBackValidated: true, language: 'English', materials: ['Medication list', 'Administration guide'] },
      { id: 'EDU-002', topic: 'Home oxygen use', completed: false, teachBackValidated: false, language: 'English', materials: ['Oxygen safety guide'] },
      { id: 'EDU-003', topic: 'Diabetes management', completed: false, teachBackValidated: false, language: 'English', materials: ['Blood glucose monitoring'] },
      { id: 'EDU-004', topic: 'Signs of infection', completed: false, teachBackValidated: false, language: 'English', materials: ['Warning signs sheet'] },
    ],
    transportation: 'Family pickup',
    homeSupport: 'Son will assist',
  },
  {
    id: 'PT-002',
    name: 'Fatima Hassan',
    room: '408-B',
    admitDate: '2025-11-04',
    diagnosis: 'Post-op cholecystectomy',
    dischargeDate: '2025-11-06',
    readinessScore: 95,
    barriers: [],
    checklist: [
      { id: 'CL-101', item: 'Discharge order received', completed: true, required: true, category: 'Orders' },
      { id: 'CL-102', item: 'Final vitals recorded', completed: true, required: true, category: 'Clinical' },
      { id: 'CL-103', item: 'Medication reconciliation', completed: true, required: true, category: 'Medications' },
      { id: 'CL-104', item: 'Patient education completed', completed: true, required: true, category: 'Education' },
      { id: 'CL-105', item: 'Teach-back validated', completed: true, required: true, category: 'Education' },
      { id: 'CL-106', item: 'Follow-up appointments scheduled', completed: true, required: true, category: 'Follow-up' },
      { id: 'CL-107', item: 'Transportation arranged', completed: true, required: true, category: 'Logistics' },
      { id: 'CL-108', item: 'Discharge summary signed', completed: false, required: true, category: 'Documentation' },
    ],
    medications: [
      { id: 'MED-101', name: 'Acetaminophen', dose: '1g', frequency: 'Every 6 hours', duration: 'As needed', instructions: 'For pain relief', reconciled: true },
    ],
    followUp: [
      { id: 'FU-101', specialty: 'Surgery', provider: 'Dr. Mohammed Ali', timeframe: '2 weeks', scheduled: true, date: '2025-11-20' },
    ],
    education: [
      { id: 'EDU-101', topic: 'Wound care', completed: true, teachBackValidated: true, language: 'Arabic', materials: ['Wound care guide'] },
      { id: 'EDU-102', topic: 'Activity restrictions', completed: true, teachBackValidated: true, language: 'Arabic', materials: ['Recovery timeline'] },
    ],
    transportation: 'Husband pickup',
    homeSupport: 'Family at home',
  },
];

export default function IPDischargePlanning() {
  const [selectedPatient, setSelectedPatient] = useState<string>(dischargePatients[0].id);
  const [activeTab, setActiveTab] = useState<'checklist' | 'education' | 'medications' | 'follow-up'>('checklist');
  const [expandedPatient, setExpandedPatient] = useState<string | null>(null);

  const patient = dischargePatients.find(p => p.id === selectedPatient);

  const getReadinessColor = (score: number) => {
    if (score >= 90) return 'bg-teal-500';
    if (score >= 70) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Orders': return <FileText className="w-4 h-4" />;
      case 'Clinical': return <Heart className="w-4 h-4" />;
      case 'Medications': return <Pill className="w-4 h-4" />;
      case 'Education': return <BookOpen className="w-4 h-4" />;
      case 'Follow-up': return <Calendar className="w-4 h-4" />;
      case 'Logistics': return <Car className="w-4 h-4" />;
      case 'DME': return <Home className="w-4 h-4" />;
      case 'Documentation': return <FileText className="w-4 h-4" />;
      default: return <CheckSquare className="w-4 h-4" />;
    }
  };

  if (!patient) return null;

  const completedItems = patient.checklist.filter(item => item.completed).length;
  const totalItems = patient.checklist.length;
  const progressPercentage = (completedItems / totalItems) * 100;

  const readyToDischarge = dischargePatients.filter(p => p.readinessScore >= 90).length;
  const withBarriers = dischargePatients.filter(p => p.barriers.length > 0).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Discharge Planning</h1>
                <p className="text-sm text-gray-600">Readiness & Education Tracking</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
              <Bot className="w-4 h-4" />
              AI Predict Barriers
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 py-6 space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Home className="w-5 h-5 text-primary-600" />
                <span className="text-sm font-medium text-gray-700">Planned Discharges</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{dischargePatients.length}</span>
            </div>
            <p className="text-xs text-gray-600">Today</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-medium text-gray-700">Ready to Discharge</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{readyToDischarge}</span>
            </div>
            <p className="text-xs text-gray-600">No barriers</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">Barriers Present</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{withBarriers}</span>
            </div>
            <p className="text-xs text-gray-600">Require intervention</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">Discharge Queue</h2>
            {dischargePatients.map((pt) => (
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
                        <div className={`px-3 py-1 rounded-full text-xs font-bold text-white ${getReadinessColor(pt.readinessScore)}`}>
                          {pt.readinessScore}%
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">{pt.name}</h3>
                      <p className="text-sm text-gray-600">{pt.room}</p>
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
                  <p className="text-xs text-gray-600 bg-white border border-gray-200 rounded px-2 py-1 mb-2">
                    {pt.diagnosis}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Calendar className="w-3 h-3" />
                    <span>Discharge: {pt.dischargeDate}</span>
                  </div>
                  {pt.barriers.length > 0 && (
                    <div className="mt-2 bg-amber-50 border border-amber-200 rounded px-2 py-1">
                      <p className="text-xs text-amber-800 font-medium flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        {pt.barriers.length} barrier(s)
                      </p>
                    </div>
                  )}
                </div>

                {expandedPatient === pt.id && (
                  <div className="px-4 pb-4 border-t border-gray-200 pt-3 bg-gray-50">
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs font-medium text-gray-700 mb-1">Transportation</p>
                        <p className="text-xs text-gray-600 flex items-center gap-1">
                          <Car className="w-3 h-3" />
                          {pt.transportation}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-700 mb-1">Home Support</p>
                        <p className="text-xs text-gray-600 flex items-center gap-1">
                          <Home className="w-3 h-3" />
                          {pt.homeSupport}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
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
                    <p className="text-sm text-gray-600">{patient.room} • {patient.diagnosis}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">Discharge Readiness</p>
                    <div className="flex items-center gap-3">
                      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getReadinessColor(patient.readinessScore)} transition-all`}
                          style={{ width: `${patient.readinessScore}%` }}
                        />
                      </div>
                      <span className="text-2xl font-bold text-gray-900">{patient.readinessScore}%</span>
                    </div>
                  </div>
                </div>

                {patient.barriers.length > 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-amber-900 mb-2">Discharge Barriers Identified</h3>
                        <ul className="space-y-1">
                          {patient.barriers.map((barrier, idx) => (
                            <li key={idx} className="text-sm text-amber-800 flex items-center gap-2">
                              <div className="w-1.5 h-1.5 bg-amber-600 rounded-full" />
                              {barrier}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2 mb-4 border-b border-gray-200">
                  <button
                    onClick={() => setActiveTab('checklist')}
                    className={`px-4 py-2 text-sm font-medium transition-all rounded-t-lg ${
                      activeTab === 'checklist'
                        ? 'text-primary-600 bg-primary-50 border-b-2 border-primary-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    Discharge Checklist
                  </button>
                  <button
                    onClick={() => setActiveTab('education')}
                    className={`px-4 py-2 text-sm font-medium transition-all rounded-t-lg ${
                      activeTab === 'education'
                        ? 'text-primary-600 bg-primary-50 border-b-2 border-primary-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    Patient Education
                  </button>
                  <button
                    onClick={() => setActiveTab('medications')}
                    className={`px-4 py-2 text-sm font-medium transition-all rounded-t-lg ${
                      activeTab === 'medications'
                        ? 'text-primary-600 bg-primary-50 border-b-2 border-primary-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    Medications
                  </button>
                  <button
                    onClick={() => setActiveTab('follow-up')}
                    className={`px-4 py-2 text-sm font-medium transition-all rounded-t-lg ${
                      activeTab === 'follow-up'
                        ? 'text-primary-600 bg-primary-50 border-b-2 border-primary-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    Follow-up
                  </button>
                </div>

                {activeTab === 'checklist' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm font-medium text-gray-700">
                        Progress: {completedItems} of {totalItems} completed
                      </p>
                      <div className="w-48 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary-500 to-primary-600 transition-all"
                          style={{ width: `${progressPercentage}%` }}
                        />
                      </div>
                    </div>

                    {Object.entries(
                      patient.checklist.reduce((acc, item) => {
                        if (!acc[item.category]) acc[item.category] = [];
                        acc[item.category].push(item);
                        return acc;
                      }, {} as Record<string, typeof patient.checklist>)
                    ).map(([category, items]) => (
                      <div key={category} className="border border-gray-200 rounded-xl p-4 bg-white">
                        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <div className="w-6 h-6 bg-primary-500 rounded-lg flex items-center justify-center text-white">
                            {getCategoryIcon(category)}
                          </div>
                          {category}
                        </h3>
                        <div className="space-y-2">
                          {items.map((item) => (
                            <label
                              key={item.id}
                              className={`flex items-center gap-3 p-3 rounded-lg transition-all cursor-pointer ${
                                item.completed
                                  ? 'bg-teal-50 border border-teal-200'
                                  : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={item.completed}
                                className="w-5 h-5 rounded border-gray-300"
                                readOnly
                              />
                              <span className={`flex-1 text-sm ${item.completed ? 'text-teal-900 line-through' : 'text-gray-900'}`}>
                                {item.item}
                              </span>
                              {item.required && !item.completed && (
                                <span className="px-2 py-1 bg-red-50 text-red-700 border border-red-200 text-xs font-medium rounded-full">
                                  Required
                                </span>
                              )}
                              {item.completed && (
                                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                              )}
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'education' && (
                  <div className="space-y-3">
                    {patient.education.map((edu) => (
                      <div
                        key={edu.id}
                        className={`border rounded-xl p-4 ${
                          edu.completed && edu.teachBackValidated
                            ? 'border-teal-200 bg-teal-50'
                            : 'border-gray-200 bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-1">{edu.topic}</h3>
                            <p className="text-sm text-gray-600">Language: {edu.language}</p>
                          </div>
                          <div className="flex gap-2">
                            {edu.completed ? (
                              <span className="px-3 py-1 bg-teal-50 text-teal-700 border border-teal-200 rounded-full text-xs font-medium flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" />
                                Completed
                              </span>
                            ) : (
                              <span className="px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-xs font-medium">
                                Pending
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2 mb-3">
                          <div className="flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-gray-600" />
                            <p className="text-sm font-medium text-gray-700">Materials:</p>
                          </div>
                          <div className="flex flex-wrap gap-2 ml-6">
                            {edu.materials.map((material, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-primary-50 text-primary-700 border border-primary-200 text-xs rounded-lg"
                              >
                                {material}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <label className="flex items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              checked={edu.teachBackValidated}
                              className="rounded border-gray-300"
                              readOnly
                            />
                            <span className={edu.teachBackValidated ? 'text-teal-700 font-medium' : 'text-gray-700'}>
                              Teach-back validated
                            </span>
                          </label>
                          {!edu.completed && (
                            <button className="ml-auto px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                              Start Education
                            </button>
                          )}
                        </div>
                      </div>
                    ))}

                    <button className="w-full px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                      <Video className="w-5 h-5" />
                      Launch Video Education Library
                    </button>
                  </div>
                )}

                {activeTab === 'medications' && (
                  <div className="space-y-3">
                    {patient.medications.map((med) => (
                      <div
                        key={med.id}
                        className="border border-gray-200 rounded-xl p-4 bg-white"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-gray-900">{med.name}</h3>
                              {med.reconciled && (
                                <span className="px-2 py-1 bg-teal-50 text-teal-700 border border-teal-200 rounded-full text-xs font-medium flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3" />
                                  Reconciled
                                </span>
                              )}
                            </div>
                            <div className="grid grid-cols-3 gap-3 text-sm">
                              <div>
                                <p className="text-gray-600 mb-1">Dose</p>
                                <p className="font-medium text-gray-900">{med.dose}</p>
                              </div>
                              <div>
                                <p className="text-gray-600 mb-1">Frequency</p>
                                <p className="font-medium text-gray-900">{med.frequency}</p>
                              </div>
                              <div>
                                <p className="text-gray-600 mb-1">Duration</p>
                                <p className="font-medium text-gray-900">{med.duration}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-primary-50 border border-primary-200 rounded-lg p-3">
                          <p className="text-sm font-semibold text-primary-900 mb-1">Patient Instructions</p>
                          <p className="text-sm text-primary-800">{med.instructions}</p>
                        </div>
                      </div>
                    ))}

                    <button className="w-full px-4 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                      <Download className="w-5 h-5" />
                      Generate Medication List (English + Arabic)
                    </button>
                  </div>
                )}

                {activeTab === 'follow-up' && (
                  <div className="space-y-3">
                    {patient.followUp.map((fu) => (
                      <div
                        key={fu.id}
                        className={`border rounded-xl p-4 ${
                          fu.scheduled
                            ? 'border-teal-200 bg-teal-50'
                            : 'border-amber-200 bg-amber-50'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-1">{fu.specialty}</h3>
                            <p className="text-sm text-gray-700">Provider: {fu.provider}</p>
                            <p className="text-sm text-gray-600">Required timeframe: {fu.timeframe}</p>
                          </div>
                          {fu.scheduled ? (
                            <span className="px-3 py-1 bg-teal-100 text-teal-700 border border-teal-200 rounded-full text-xs font-medium flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              Scheduled
                            </span>
                          ) : (
                            <span className="px-3 py-1 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-medium">
                              Not Scheduled
                            </span>
                          )}
                        </div>

                        {fu.scheduled && fu.date ? (
                          <div className="bg-white border border-teal-200 rounded-lg p-3 flex items-center gap-3">
                            <Calendar className="w-5 h-5 text-teal-600" />
                            <div>
                              <p className="text-sm font-semibold text-teal-900">Appointment Scheduled</p>
                              <p className="text-sm text-teal-800">{fu.date}</p>
                            </div>
                          </div>
                        ) : (
                          <button className="w-full px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                            <Calendar className="w-4 h-4" />
                            Schedule Appointment
                          </button>
                        )}
                      </div>
                    ))}

                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">Transportation</p>
                          <div className="flex items-center gap-2">
                            <Car className="w-4 h-4 text-gray-600" />
                            <p className="text-sm text-gray-900">{patient.transportation}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">Home Support</p>
                          <div className="flex items-center gap-2">
                            <Home className="w-4 h-4 text-gray-600" />
                            <p className="text-sm text-gray-900">{patient.homeSupport}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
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

                <button className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-white border-2 border-gray-200 text-gray-700 hover:bg-gray-50 transition-all">
                  Save Progress
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <span>AI Agent</span>
                </div>

                <button className="w-full px-4 py-3 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  Complete Discharge
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
