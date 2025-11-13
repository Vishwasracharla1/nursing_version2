import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Circle,
  Clock,
  User,
  Bot,
  Shield,
  UserCheck,
  Stethoscope,
  Activity,
  Pill,
  AlertTriangle,
  FileText,
  Users,
  Play,
  Pause,
  RotateCcw,
  Printer,
  Phone,
  MessageSquare,
} from 'lucide-react';

interface TimeOutItem {
  id: string;
  label: string;
  responder: string;
  critical: boolean;
  status: 'pending' | 'done';
  time?: string;
}

interface Case {
  id: string;
  patientName: string;
  mrn: string;
  age: number;
  procedure: string;
  surgeon: string;
  anesthesiologist: string;
  roomNumber: string;
  scheduledTime: string;
  site: string;
  laterality: string;
  allergies: string[];
  antibioticGiven: boolean;
  antibioticTime: string;
  teamPresent: boolean;
}

const sampleCases: Case[] = [
  {
    id: 'C001',
    patientName: 'Ahmed Al-Mansouri',
    mrn: '12345678',
    age: 58,
    procedure: 'Right Total Knee Arthroplasty',
    surgeon: 'Dr. Mohammed Ali',
    anesthesiologist: 'Dr. Fatima Hassan',
    roomNumber: 'OR-3',
    scheduledTime: '08:00',
    site: 'Right Knee',
    laterality: 'Right',
    allergies: [],
    antibioticGiven: true,
    antibioticTime: '07:45',
    teamPresent: true,
  },
  {
    id: 'C002',
    patientName: 'Fatima Hassan',
    mrn: '87654321',
    age: 48,
    procedure: 'Laparoscopic Cholecystectomy',
    surgeon: 'Dr. Sarah Khan',
    anesthesiologist: 'Dr. Ahmed Rashid',
    roomNumber: 'OR-2',
    scheduledTime: '10:00',
    site: 'Gallbladder',
    laterality: 'N/A',
    allergies: ['Penicillin'],
    antibioticGiven: false,
    antibioticTime: '',
    teamPresent: true,
  },
  {
    id: 'C003',
    patientName: 'Mohammed Khalid',
    mrn: '11223344',
    age: 71,
    procedure: 'Coronary Artery Bypass Graft (CABG)',
    surgeon: 'Dr. Ali Abdullah',
    anesthesiologist: 'Dr. Layla Omar',
    roomNumber: 'OR-1',
    scheduledTime: '07:00',
    site: 'Chest - Sternotomy',
    laterality: 'Midline',
    allergies: ['Latex'],
    antibioticGiven: true,
    antibioticTime: '06:50',
    teamPresent: true,
  },
];

const timeOutTemplate: TimeOutItem[] = [
  { id: '1', label: 'All team members introduce themselves', responder: 'All Team', critical: true, status: 'pending' },
  { id: '2', label: 'Confirm all required personnel present', responder: 'Circulating Nurse', critical: true, status: 'pending' },
  { id: '3', label: 'State patient name and MRN', responder: 'Circulating Nurse', critical: true, status: 'pending' },
  { id: '4', label: 'Confirm procedure to be performed', responder: 'Surgeon', critical: true, status: 'pending' },
  { id: '5', label: 'Verify procedure matches consent', responder: 'Circulating Nurse', critical: true, status: 'pending' },
  { id: '6', label: 'Confirm surgical site marked', responder: 'Surgeon', critical: true, status: 'pending' },
  { id: '7', label: 'Verify correct site and laterality', responder: 'Surgeon', critical: true, status: 'pending' },
  { id: '8', label: 'State all patient allergies', responder: 'Anesthesiologist', critical: true, status: 'pending' },
  { id: '9', label: 'Confirm allergy band present if needed', responder: 'Circulating Nurse', critical: true, status: 'pending' },
  { id: '10', label: 'Discuss anesthesia plan', responder: 'Anesthesiologist', critical: true, status: 'pending' },
  { id: '11', label: 'Confirm prophylactic antibiotics given', responder: 'Anesthesiologist', critical: true, status: 'pending' },
  { id: '12', label: 'Discuss anticipated blood loss', responder: 'Surgeon', critical: true, status: 'pending' },
  { id: '13', label: 'Confirm blood products available if needed', responder: 'Circulating Nurse', critical: false, status: 'pending' },
  { id: '14', label: 'Discuss critical steps and concerns', responder: 'Surgeon', critical: true, status: 'pending' },
  { id: '15', label: 'Review equipment and implants available', responder: 'Scrub Nurse', critical: true, status: 'pending' },
  { id: '16', label: 'Discuss patient positioning concerns', responder: 'All Team', critical: false, status: 'pending' },
  { id: '17', label: 'Confirm imaging available if needed', responder: 'Circulating Nurse', critical: false, status: 'pending' },
  { id: '18', label: 'Address any questions or concerns', responder: 'All Team', critical: true, status: 'pending' },
  { id: '19', label: 'Unanimous agreement to proceed', responder: 'All Team', critical: true, status: 'pending' },
  { id: '20', label: 'Time-Out documentation complete', responder: 'Circulating Nurse', critical: true, status: 'pending' },
];

export default function ORTimeOutProtocol() {
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [checklist, setChecklist] = useState<TimeOutItem[]>(timeOutTemplate);
  const [timeOutStarted, setTimeOutStarted] = useState(false);
  const [timeOutComplete, setTimeOutComplete] = useState(false);
  const [startTime, setStartTime] = useState<string>('');

  const caseData = sampleCases.find(c => c.id === selectedCase);

  const toggleItem = (id: string) => {
    setChecklist(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              status: item.status === 'done' ? 'pending' : 'done',
              time: item.status === 'done' ? undefined : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            }
          : item
      )
    );
  };

  const startTimeOut = () => {
    setTimeOutStarted(true);
    setStartTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  };

  const completeTimeOut = () => {
    const allDone = checklist.every(item => item.status === 'done');
    if (allDone) {
      setTimeOutComplete(true);
    }
  };

  const resetTimeOut = () => {
    setChecklist(timeOutTemplate);
    setTimeOutStarted(false);
    setTimeOutComplete(false);
    setStartTime('');
  };

  const totalItems = checklist.length;
  const doneItems = checklist.filter(i => i.status === 'done').length;
  const criticalItems = checklist.filter(i => i.critical);
  const criticalDone = criticalItems.filter(i => i.status === 'done').length;
  const progress = Math.round((doneItems / totalItems) * 100);

  const pendingCount = sampleCases.filter(c => !c.teamPresent).length;
  const readyCount = sampleCases.filter(c => c.teamPresent).length;

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Surgical Time-Out Protocol</h1>
                <p className="text-sm text-gray-500">WHO Surgical Safety Checklist - Before Incision</p>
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
                <span className="text-sm font-medium text-gray-700">Total Cases</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{sampleCases.length}</span>
            </div>
            <p className="text-xs text-gray-500">Scheduled today</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Pending</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{pendingCount}</span>
            </div>
            <p className="text-xs text-gray-500">Awaiting time-out</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">Ready</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{readyCount}</span>
            </div>
            <p className="text-xs text-gray-500">Team present</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-700">Compliance</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">100%</span>
            </div>
            <p className="text-xs text-gray-500">Time-out rate</p>
          </div>
        </div>

        {!caseData ? (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Case for Time-Out</h2>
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
                          <span className="text-sm text-gray-600">{c.scheduledTime}</span>
                          {c.allergies.length > 0 && (
                            <span className="px-2 py-1 bg-red-100 text-red-700 border border-red-200 rounded-lg text-xs font-bold flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              ALLERGY
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{c.procedure}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          MRN: {c.mrn} • {c.age}yo • Site: {c.site} ({c.laterality})
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {c.teamPresent ? (
                          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                            <Users className="w-5 h-5 text-white" />
                          </div>
                        ) : (
                          <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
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
                        {timeOutComplete && (
                          <span className="px-3 py-1 bg-green-100 text-green-700 border border-green-200 rounded-lg text-sm font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" />
                            TIME-OUT COMPLETE
                          </span>
                        )}
                        {caseData.allergies.length > 0 && (
                          <span className="px-3 py-1 bg-red-100 text-red-700 border border-red-200 rounded-lg text-sm font-bold flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            ALLERGY: {caseData.allergies.join(', ')}
                          </span>
                        )}
                      </div>
                      <p className="text-lg text-gray-700 mb-2">{caseData.procedure}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>MRN: {caseData.mrn}</span>
                        <span>{caseData.age} years old</span>
                        <span>Site: {caseData.site}</span>
                        <span className="font-bold">Laterality: {caseData.laterality}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedCase(null);
                        resetTimeOut();
                      }}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                    >
                      Change Case
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <Stethoscope className="w-4 h-4 text-blue-600" />
                        <span className="text-xs text-gray-600">Surgeon</span>
                      </div>
                      <p className="text-sm font-bold text-gray-900">{caseData.surgeon}</p>
                    </div>
                    <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <Activity className="w-4 h-4 text-purple-600" />
                        <span className="text-xs text-gray-600">Anesthesiologist</span>
                      </div>
                      <p className="text-sm font-bold text-gray-900">{caseData.anesthesiologist}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {!timeOutStarted ? (
                    <div className="text-center py-12">
                      <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Play className="w-10 h-10 text-purple-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Ready to Begin Time-Out</h3>
                      <p className="text-sm text-gray-600 mb-6 max-w-md mx-auto">
                        Ensure all team members are present and focused. No distractions allowed during time-out.
                      </p>
                      <button
                        onClick={startTimeOut}
                        className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white text-lg font-semibold rounded-lg transition-colors flex items-center gap-2 mx-auto"
                      >
                        <Play className="w-5 h-5" />
                        Start Time-Out
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">Time-Out Checklist</h3>
                        <div className="flex items-center gap-2">
                          {startTime && (
                            <span className="text-sm text-gray-600">Started: {startTime}</span>
                          )}
                          {!timeOutComplete && (
                            <button
                              onClick={resetTimeOut}
                              className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-medium rounded-lg transition-colors flex items-center gap-1"
                            >
                              <RotateCcw className="w-3 h-3" />
                              Reset
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2 mb-6">
                        {checklist.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => !timeOutComplete && toggleItem(item.id)}
                            disabled={timeOutComplete}
                            className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                              item.status === 'done'
                                ? 'bg-green-50 border-green-300'
                                : 'bg-white border-gray-200 hover:border-purple-400'
                            } ${timeOutComplete ? 'cursor-not-allowed' : ''}`}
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
                                <div className="flex items-center justify-between mb-1">
                                  <p className={`text-sm font-medium ${item.status === 'done' ? 'text-gray-600 line-through' : 'text-gray-900'}`}>
                                    {item.label}
                                  </p>
                                  <span className="text-xs text-gray-600 italic">{item.responder}</span>
                                </div>
                                {item.critical && item.status !== 'done' && (
                                  <span className="inline-block px-2 py-0.5 bg-red-100 text-red-700 border border-red-200 rounded text-xs font-bold">
                                    CRITICAL
                                  </span>
                                )}
                                {item.time && (
                                  <p className="text-xs text-gray-600 mt-1">✓ Verified at {item.time}</p>
                                )}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>

                      {!timeOutComplete && progress === 100 && (
                        <button
                          onClick={completeTimeOut}
                          className="w-full px-6 py-4 bg-green-500 hover:bg-green-600 text-white text-lg font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                        >
                          <CheckCircle2 className="w-6 h-6" />
                          Complete Time-Out & Proceed to Surgery
                        </button>
                      )}

                      {timeOutComplete && (
                        <div className="p-6 bg-green-50 border-2 border-green-300 rounded-xl text-center">
                          <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-3" />
                          <h3 className="text-lg font-bold text-green-900 mb-2">Time-Out Complete</h3>
                          <p className="text-sm text-green-800">All team members confirmed. Cleared to proceed with surgery.</p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress</h3>

                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Completion</span>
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
                    Call Team Member
                  </button>
                  <button className="w-full px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Pause className="w-4 h-4" />
                    Pause Procedure
                  </button>
                  <button className="w-full px-4 py-3 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Report Issue
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-purple-900">AI Safety Monitor</h3>
                    <p className="text-xs text-purple-700">Real-time guidance</p>
                  </div>
                </div>
                <p className="text-xs text-purple-800 leading-relaxed">
                  {timeOutComplete
                    ? 'Time-out complete. All safety protocols verified.'
                    : 'Ensure all critical items are verified before proceeding.'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
