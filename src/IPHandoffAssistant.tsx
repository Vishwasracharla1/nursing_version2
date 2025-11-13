import React, { useState } from 'react';
import {
  Users,
  Bot,
  Mic,
  Download,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Pill,
  FlaskConical,
  Activity,
  User,
  FileText,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';

interface Patient {
  id: string;
  name: string;
  room: string;
  diagnosis: string;
  situation: string;
  background: string;
  assessment: string;
  recommendation: string;
  pendingTasks: string[];
  criticalInfo: string[];
  medications: string[];
  labs: string[];
}

const patients: Patient[] = [
  {
    id: 'PT-001',
    name: 'Ahmed Al-Mansouri',
    room: '412-A',
    diagnosis: 'Pneumonia, Type 2 DM',
    situation: '58M admitted 3 days ago with community-acquired pneumonia. Currently on IV antibiotics day 3.',
    background: 'PMH: Type 2 DM, HTN. Allergies: Penicillin. Lives alone, son visits daily.',
    assessment: 'Improving clinically. Fever resolved. O2 sats stable on 2L NC. EWS decreased from 7→4.',
    recommendation: 'Continue Ceftriaxone x2 more days. Wean O2 as tolerated. Plan discharge in 48h if stable.',
    pendingTasks: [
      'IV site change due (day 3)',
      'Social work consult for home O2',
      'Discharge teaching started - continue',
    ],
    criticalInfo: [
      'High falls risk - bed alarm active',
      'Blood sugar trending high (last: 14.2 mmol/L)',
    ],
    medications: ['Ceftriaxone 1g IV Q24H', 'Insulin sliding scale', 'Metformin 500mg PO BID'],
    labs: ['Pending: Blood culture final results', 'CXR ordered for tomorrow AM'],
  },
  {
    id: 'PT-002',
    name: 'Fatima Hassan',
    room: '408-B',
    diagnosis: 'Post-op Day 2 Cholecystectomy',
    situation: '42F POD#2 laparoscopic cholecystectomy. Pain well controlled. Tolerating regular diet.',
    background: 'No significant PMH. Non-smoker. Works as teacher.',
    assessment: 'Recovering well. Ambulating in hallway. Bowel sounds present. Incisions clean/dry.',
    recommendation: 'D/C Foley today. Advance activity. Anticipate discharge tomorrow if no issues.',
    pendingTasks: ['Remove Foley catheter', 'Remove IV if tolerating PO', 'Discharge planning'],
    criticalInfo: [],
    medications: ['Morphine 2-4mg IV Q4H PRN', 'Acetaminophen 1g PO Q6H'],
    labs: [],
  },
];

export default function IPHandoffAssistant() {
  const [selectedPatient, setSelectedPatient] = useState<string>(patients[0].id);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [expandedPatient, setExpandedPatient] = useState<string | null>(null);

  const patient = patients.find((p) => p.id === selectedPatient);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  const totalTasks = patients.reduce((sum, p) => sum + p.pendingTasks.length, 0);
  const stablePatients = patients.filter(p => p.criticalInfo.length === 0).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Handoff Assistant</h1>
                <p className="text-sm text-gray-600">AI-Generated ISBAR Reports</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsRecording(!isRecording)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 shadow-md ${
                  isRecording
                    ? 'bg-red-600 text-white animate-pulse'
                    : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Mic className="w-4 h-4" />
                {isRecording ? 'Recording...' : 'Voice Handoff'}
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
                <Bot className="w-4 h-4" />
                AI Generate All
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 py-6 space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary-600" />
                <span className="text-sm font-medium text-gray-700">My Patients</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{patients.length}</span>
            </div>
            <p className="text-xs text-gray-600">Ready for handoff</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">Pending Tasks</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{totalTasks}</span>
            </div>
            <p className="text-xs text-gray-600">Next shift attention</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-medium text-gray-700">Stable Patients</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{stablePatients}</span>
            </div>
            <p className="text-xs text-gray-600">No critical issues</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">Patient List</h2>
            {patients.map((pt) => (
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
                        {pt.criticalInfo.length > 0 && (
                          <span className="px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-xs font-medium">
                            Critical Info
                          </span>
                        )}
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
                  {pt.pendingTasks.length > 0 && (
                    <div className="flex items-center gap-1 text-xs text-amber-700">
                      <Clock className="w-3 h-3" />
                      <span>{pt.pendingTasks.length} pending tasks</span>
                    </div>
                  )}
                </div>

                {expandedPatient === pt.id && (
                  <div className="px-4 pb-4 border-t border-gray-200 pt-3 bg-gray-50">
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs font-medium text-gray-700 mb-1">Medications</p>
                        <div className="space-y-1">
                          {pt.medications.map((med, idx) => (
                            <p key={idx} className="text-xs text-gray-600 flex items-start gap-1">
                              <Pill className="w-3 h-3 mt-0.5 flex-shrink-0" />
                              {med}
                            </p>
                          ))}
                        </div>
                      </div>
                      {pt.labs.length > 0 && (
                        <div>
                          <p className="text-xs font-medium text-gray-700 mb-1">Labs</p>
                          <div className="space-y-1">
                            {pt.labs.map((lab, idx) => (
                              <p key={idx} className="text-xs text-gray-600 flex items-start gap-1">
                                <FlaskConical className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                {lab}
                              </p>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="col-span-2 space-y-6">
            {patient && (
              <>
                <div className="bg-white border border-gray-200 rounded-xl shadow-card overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-gray-400">{patient.id}</span>
                        </div>
                        <h2 className="text-xl font-semibold text-gray-900 mb-1">{patient.name}</h2>
                        <p className="text-sm text-gray-600">
                          {patient.room} • {patient.diagnosis}
                        </p>
                      </div>
                      <button
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className="px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2 disabled:opacity-50"
                      >
                        <Sparkles className="w-4 h-4" />
                        {isGenerating ? 'Generating...' : 'Regenerate ISBAR'}
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div className="border-l-4 border-primary-500 bg-primary-50 rounded-r-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-primary-500 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                            I
                          </div>
                          <h3 className="font-semibold text-gray-900">IDENTIFICATION</h3>
                        </div>
                        <p className="text-sm text-gray-700 ml-10">
                          <span className="font-semibold">{patient.name}</span>, {patient.room},{' '}
                          {patient.diagnosis}
                        </p>
                      </div>

                      <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                            S
                          </div>
                          <h3 className="font-semibold text-gray-900">SITUATION</h3>
                        </div>
                        <p className="text-sm text-gray-700 ml-10">{patient.situation}</p>
                      </div>

                      <div className="border-l-4 border-teal-500 bg-teal-50 rounded-r-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-teal-500 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                            B
                          </div>
                          <h3 className="font-semibold text-gray-900">BACKGROUND</h3>
                        </div>
                        <p className="text-sm text-gray-700 ml-10">{patient.background}</p>
                      </div>

                      <div className="border-l-4 border-amber-500 bg-amber-50 rounded-r-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-amber-500 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                            A
                          </div>
                          <h3 className="font-semibold text-gray-900">ASSESSMENT</h3>
                        </div>
                        <p className="text-sm text-gray-700 ml-10">{patient.assessment}</p>
                      </div>

                      <div className="border-l-4 border-red-500 bg-red-50 rounded-r-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-red-500 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                            R
                          </div>
                          <h3 className="font-semibold text-gray-900">RECOMMENDATION</h3>
                        </div>
                        <p className="text-sm text-gray-700 ml-10">{patient.recommendation}</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                              <User className="w-4 h-4 text-white" />
                            </div>
                            <span>Nurse Action</span>
                          </div>

                          <button className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                            <Download className="w-4 h-4" />
                            Export PDF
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
                              ISBAR Generator
                            </div>
                            <div className="text-xs text-gray-600">
                              Auto-generated from patient chart
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white border border-gray-200 rounded-xl shadow-card p-4">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber-600" />
                      Pending Tasks
                    </h3>
                    {patient.pendingTasks.length > 0 ? (
                      <ul className="space-y-2">
                        {patient.pendingTasks.map((task, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-gray-500 italic">No pending tasks</p>
                    )}
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl shadow-card p-4">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      Critical Info
                    </h3>
                    {patient.criticalInfo.length > 0 ? (
                      <ul className="space-y-2">
                        {patient.criticalInfo.map((info, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-sm bg-red-50 border border-red-200 rounded-lg p-2"
                          >
                            <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                            <span className="text-red-800">{info}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-gray-500 italic">No critical alerts</p>
                    )}
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl shadow-card p-4">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Pill className="w-4 h-4 text-primary-600" />
                      Current Medications
                    </h3>
                    <ul className="space-y-2">
                      {patient.medications.map((med, idx) => (
                        <li key={idx} className="text-sm bg-primary-50 border border-primary-200 rounded-lg px-3 py-2 text-gray-700">
                          {med}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl shadow-card p-4">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <FlaskConical className="w-4 h-4 text-primary-600" />
                      Labs & Diagnostics
                    </h3>
                    {patient.labs.length > 0 ? (
                      <ul className="space-y-2">
                        {patient.labs.map((lab, idx) => (
                          <li key={idx} className="text-sm bg-primary-50 border border-primary-200 rounded-lg px-3 py-2 text-gray-700">
                            {lab}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-gray-500 italic">No pending labs</p>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
