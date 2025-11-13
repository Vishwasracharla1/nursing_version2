import React, { useState } from 'react';
import {
  Hash,
  CheckCircle2,
  AlertTriangle,
  Clock,
  User,
  Bot,
  Shield,
  Activity,
  Plus,
  Minus,
  Eye,
  Users,
  AlertCircle,
  FileText,
  Printer,
  XCircle,
  Camera,
  Phone,
  Play,
} from 'lucide-react';

interface CountItem {
  id: string;
  category: string;
  name: string;
  initial: number;
  added: number;
  final: number | null;
  expected: number;
  status: 'pending' | 'correct' | 'incorrect';
}

interface Case {
  id: string;
  patientName: string;
  mrn: string;
  procedure: string;
  surgeon: string;
  roomNumber: string;
  phase: 'baseline' | 'before-closure' | 'skin-closure' | 'final-count';
  status: 'not-started' | 'in-progress' | 'complete' | 'discrepancy';
}

const sampleCases: Case[] = [
  {
    id: 'C001',
    patientName: 'Ahmed Al-Mansouri',
    mrn: '12345678',
    procedure: 'Right Total Knee Arthroplasty',
    surgeon: 'Dr. Mohammed Ali',
    roomNumber: 'OR-3',
    phase: 'baseline',
    status: 'not-started',
  },
  {
    id: 'C002',
    patientName: 'Fatima Hassan',
    mrn: '87654321',
    procedure: 'Laparoscopic Cholecystectomy',
    surgeon: 'Dr. Sarah Khan',
    roomNumber: 'OR-2',
    phase: 'skin-closure',
    status: 'in-progress',
  },
  {
    id: 'C003',
    patientName: 'Mohammed Khalid',
    mrn: '11223344',
    procedure: 'Coronary Artery Bypass Graft',
    surgeon: 'Dr. Ali Abdullah',
    roomNumber: 'OR-1',
    phase: 'final-count',
    status: 'complete',
  },
];

const countTemplate: CountItem[] = [
  { id: '1', category: 'Sponges', name: 'Lap Sponges', initial: 10, added: 5, final: null, expected: 15, status: 'pending' },
  { id: '2', category: 'Sponges', name: 'Raytec 4x4', initial: 20, added: 10, final: null, expected: 30, status: 'pending' },
  { id: '3', category: 'Sponges', name: 'Raytec 4x8', initial: 10, added: 0, final: null, expected: 10, status: 'pending' },
  { id: '4', category: 'Sponges', name: 'Peanuts', initial: 15, added: 0, final: null, expected: 15, status: 'pending' },
  { id: '5', category: 'Sharps', name: 'Scalpel #10', initial: 2, added: 0, final: null, expected: 2, status: 'pending' },
  { id: '6', category: 'Sharps', name: 'Scalpel #15', initial: 1, added: 0, final: null, expected: 1, status: 'pending' },
  { id: '7', category: 'Sharps', name: 'Suture Needles', initial: 8, added: 4, final: null, expected: 12, status: 'pending' },
  { id: '8', category: 'Sharps', name: 'Hypodermic Needles', initial: 3, added: 2, final: null, expected: 5, status: 'pending' },
  { id: '9', category: 'Instruments', name: 'Hemostats', initial: 12, added: 0, final: null, expected: 12, status: 'pending' },
  { id: '10', category: 'Instruments', name: 'Retractors', initial: 6, added: 2, final: null, expected: 8, status: 'pending' },
  { id: '11', category: 'Instruments', name: 'Forceps', initial: 8, added: 0, final: null, expected: 8, status: 'pending' },
  { id: '12', category: 'Instruments', name: 'Scissors', initial: 4, added: 0, final: null, expected: 4, status: 'pending' },
  { id: '13', category: 'Other', name: 'Bovie Tips', initial: 2, added: 1, final: null, expected: 3, status: 'pending' },
  { id: '14', category: 'Other', name: 'Vessel Loops', initial: 4, added: 0, final: null, expected: 4, status: 'pending' },
];

export default function ORSurgicalCountManager() {
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [counts, setCounts] = useState<CountItem[]>(countTemplate);
  const [currentPhase, setCurrentPhase] = useState<string>('baseline');
  const [witnessName, setWitnessName] = useState('');

  const caseData = sampleCases.find(c => c.id === selectedCase);

  const updateCount = (id: string, value: number) => {
    setCounts(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newFinal = value;
          const newStatus = newFinal === item.expected ? 'correct' : 'incorrect';
          return { ...item, final: newFinal, status: newStatus };
        }
        return item;
      })
    );
  };

  const addItem = (id: string) => {
    setCounts(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, added: item.added + 1, expected: item.initial + item.added + 1 }
          : item
      )
    );
  };

  const categories = ['Sponges', 'Sharps', 'Instruments', 'Other'];
  const totalExpected = counts.reduce((sum, item) => sum + item.expected, 0);
  const totalCounted = counts.filter(i => i.final !== null).length;
  const correctCounts = counts.filter(i => i.status === 'correct').length;
  const incorrectCounts = counts.filter(i => i.status === 'incorrect').length;
  const progress = Math.round((totalCounted / counts.length) * 100);

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <Hash className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Surgical Count Manager</h1>
                <p className="text-sm text-gray-500">Real-time count tracking & discrepancy detection</p>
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
                <Activity className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Active Cases</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{sampleCases.length}</span>
            </div>
            <p className="text-xs text-gray-500">Currently tracking</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">Complete</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {sampleCases.filter(c => c.status === 'complete').length}
              </span>
            </div>
            <p className="text-xs text-gray-500">All counts correct</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-gray-700">Discrepancies</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {sampleCases.filter(c => c.status === 'discrepancy').length}
              </span>
            </div>
            <p className="text-xs text-gray-500">Need resolution</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-700">Compliance</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">100%</span>
            </div>
            <p className="text-xs text-gray-500">Count accuracy</p>
          </div>
        </div>

        {!caseData ? (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Case for Counting</h2>
              <div className="space-y-3">
                {sampleCases.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCase(c.id)}
                    className="w-full text-left p-4 border-2 border-gray-200 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{c.patientName}</h3>
                          <span className="px-2 py-1 bg-purple-100 text-purple-700 border border-purple-200 rounded-lg text-xs font-bold">
                            {c.roomNumber}
                          </span>
                          <span className={`px-2 py-1 rounded-lg text-xs font-bold ${
                            c.status === 'complete' ? 'bg-green-100 text-green-700 border border-green-200' :
                            c.status === 'discrepancy' ? 'bg-red-100 text-red-700 border border-red-200' :
                            'bg-blue-100 text-blue-700 border border-blue-200'
                          }`}>
                            {c.phase.toUpperCase().replace('-', ' ')}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{c.procedure}</p>
                        <p className="text-xs text-gray-500 mt-1">MRN: {c.mrn} • Surgeon: {c.surgeon}</p>
                      </div>
                      <div className="flex gap-2">
                        {c.status === 'complete' ? (
                          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5 text-white" />
                          </div>
                        ) : c.status === 'discrepancy' ? (
                          <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                            <AlertTriangle className="w-5 h-5 text-white" />
                          </div>
                        ) : (
                          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                            <Clock className="w-5 h-5 text-white" />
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
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-2xl font-bold text-gray-900">{caseData.patientName}</h2>
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 border border-purple-200 rounded-lg text-sm font-bold">
                          {caseData.roomNumber}
                        </span>
                      </div>
                      <p className="text-lg text-gray-700 mb-2">{caseData.procedure}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>MRN: {caseData.mrn}</span>
                        <span>Surgeon: {caseData.surgeon}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedCase(null)}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                    >
                      Change Case
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-3">
                    {['baseline', 'before-closure', 'skin-closure', 'final-count'].map((phase) => (
                      <button
                        key={phase}
                        onClick={() => setCurrentPhase(phase)}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          currentPhase === phase
                            ? 'bg-purple-50 border-purple-500'
                            : 'bg-white border-gray-200 hover:border-purple-300'
                        }`}
                      >
                        <p className={`text-xs font-bold ${currentPhase === phase ? 'text-purple-900' : 'text-gray-700'}`}>
                          {phase.toUpperCase().replace('-', ' ')}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6">
                  {categories.map((category) => {
                    const categoryItems = counts.filter(i => i.category === category);
                    const categoryTotal = categoryItems.reduce((sum, i) => sum + i.expected, 0);

                    return (
                      <div key={category} className="mb-6">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-lg font-semibold text-gray-900">{category}</h3>
                          <span className="text-sm font-bold text-gray-600">Total: {categoryTotal}</span>
                        </div>

                        <div className="space-y-2">
                          {categoryItems.map((item) => (
                            <div
                              key={item.id}
                              className={`p-4 rounded-xl border-2 transition-all ${
                                item.status === 'correct'
                                  ? 'bg-green-50 border-green-300'
                                  : item.status === 'incorrect'
                                  ? 'bg-red-50 border-red-300'
                                  : 'bg-white border-gray-200'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center gap-3 mb-2">
                                    <p className="text-sm font-semibold text-gray-900">{item.name}</p>
                                    {item.status === 'correct' && (
                                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                                    )}
                                    {item.status === 'incorrect' && (
                                      <AlertTriangle className="w-5 h-5 text-red-600" />
                                    )}
                                  </div>
                                  <div className="flex items-center gap-4 text-xs text-gray-600">
                                    <span>Initial: <strong className="text-gray-900">{item.initial}</strong></span>
                                    <span>Added: <strong className="text-gray-900">{item.added}</strong></span>
                                    <span>Expected: <strong className="text-purple-600 text-sm">{item.expected}</strong></span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-3">
                                  <button
                                    onClick={() => addItem(item.id)}
                                    className="w-8 h-8 bg-blue-500 hover:bg-blue-600 text-white rounded-lg flex items-center justify-center transition-colors"
                                  >
                                    <Plus className="w-4 h-4" />
                                  </button>

                                  <div className="flex items-center gap-2">
                                    <button
                                      onClick={() => item.final !== null && updateCount(item.id, Math.max(0, item.final - 1))}
                                      className="w-10 h-10 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg flex items-center justify-center transition-colors font-bold text-lg"
                                    >
                                      −
                                    </button>
                                    <input
                                      type="number"
                                      value={item.final ?? ''}
                                      onChange={(e) => updateCount(item.id, parseInt(e.target.value) || 0)}
                                      className="w-20 h-10 text-center text-2xl font-bold border-2 border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                      placeholder="0"
                                    />
                                    <button
                                      onClick={() => updateCount(item.id, (item.final ?? 0) + 1)}
                                      className="w-10 h-10 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg flex items-center justify-center transition-colors font-bold text-lg"
                                    >
                                      +
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Count Summary</h3>

                <div className="space-y-4 mb-6">
                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Total Items</span>
                      <span className="text-3xl font-bold text-gray-900">{totalExpected}</span>
                    </div>
                    <p className="text-xs text-gray-500">Expected count</p>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Progress</span>
                      <span className="text-2xl font-bold text-blue-700">{progress}%</span>
                    </div>
                    <div className="w-full bg-blue-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-medium text-green-900">Correct</span>
                      </div>
                      <span className="text-lg font-bold text-green-900">{correctCounts}</span>
                    </div>
                  </div>

                  {incorrectCounts > 0 && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5 text-red-600" />
                          <span className="text-sm font-medium text-red-900">Discrepancies</span>
                        </div>
                        <span className="text-lg font-bold text-red-900">{incorrectCounts}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Witness Name</label>
                  <input
                    type="text"
                    value={witnessName}
                    onChange={(e) => setWitnessName(e.target.value)}
                    placeholder="Enter witness name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                {incorrectCounts === 0 && progress === 100 && (
                  <button className="w-full px-4 py-3 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    Complete Count
                  </button>
                )}

                {incorrectCounts > 0 && (
                  <button className="w-full px-4 py-3 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Resolve Discrepancy
                  </button>
                )}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full px-4 py-3 bg-purple-500 hover:bg-purple-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" />
                    Call Surgeon
                  </button>
                  <button className="w-full px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Camera className="w-4 h-4" />
                    Order X-Ray
                  </button>
                  <button className="w-full px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Play className="w-4 h-4" />
                    Recount All
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-purple-900">AI Count Assistant</h3>
                    <p className="text-xs text-purple-700">Real-time monitoring</p>
                  </div>
                </div>
                <p className="text-xs text-purple-800 leading-relaxed">
                  {incorrectCounts > 0
                    ? `${incorrectCounts} discrepancy detected. Verify all items before proceeding.`
                    : progress === 100
                    ? 'All counts verified. Ready to proceed.'
                    : 'Continue counting all items.'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
