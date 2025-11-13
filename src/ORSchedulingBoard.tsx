import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  User,
  Bot,
  Activity,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Plus,
  Edit3,
  Trash2,
  Filter,
  Download,
  RefreshCw,
  UserCheck,
  Stethoscope,
  Play,
  Pause,
  StopCircle,
} from 'lucide-react';

interface ORCase {
  id: string;
  patientName: string;
  mrn: string;
  age: number;
  procedure: string;
  surgeon: string;
  anesthesiologist: string;
  scrubNurse: string;
  circulatingNurse: string;
  roomNumber: string;
  scheduledStart: string;
  scheduledEnd: string;
  scheduledDuration: number;
  actualStart?: string;
  actualEnd?: string;
  actualDuration?: number;
  status: 'scheduled' | 'patient-arrived' | 'in-room' | 'anesthesia' | 'surgery' | 'closing' | 'complete' | 'cancelled' | 'delayed';
  priority: 'elective' | 'urgent' | 'emergency';
  caseType: 'Orthopedic' | 'General' | 'Cardiac' | 'Neurosurgery' | 'Vascular' | 'Urology' | 'Gynecology' | 'ENT' | 'Plastics';
  estimatedBloodLoss: string;
  specialEquipment: string[];
  implants: string[];
  anesthesiaType: string;
  patientLocation: string;
  consent: boolean;
  labs: boolean;
  imaging: boolean;
  delay?: {
    reason: string;
    duration: number;
  };
}

interface ORRoom {
  id: string;
  name: string;
  status: 'available' | 'occupied' | 'turnover' | 'cleaning' | 'blocked';
  currentCase?: string;
  nextCase?: string;
  turnoverStart?: string;
  turnoverExpectedEnd?: string;
  specialty: string[];
}

const sampleRooms: ORRoom[] = [
  {
    id: 'OR-1',
    name: 'OR-1',
    status: 'occupied',
    currentCase: 'CASE-001',
    nextCase: 'CASE-005',
    specialty: ['Cardiac', 'Vascular'],
  },
  {
    id: 'OR-2',
    name: 'OR-2',
    status: 'turnover',
    turnoverStart: '11:35',
    turnoverExpectedEnd: '12:05',
    nextCase: 'CASE-006',
    specialty: ['General', 'Urology'],
  },
  {
    id: 'OR-3',
    name: 'OR-3',
    status: 'occupied',
    currentCase: 'CASE-002',
    nextCase: 'CASE-007',
    specialty: ['Orthopedic'],
  },
  {
    id: 'OR-4',
    name: 'OR-4',
    status: 'available',
    nextCase: 'CASE-008',
    specialty: ['ENT', 'Plastics'],
  },
  {
    id: 'OR-5',
    name: 'OR-5',
    status: 'occupied',
    currentCase: 'CASE-003',
    specialty: ['Neurosurgery'],
  },
  {
    id: 'OR-6',
    name: 'OR-6',
    status: 'cleaning',
    turnoverStart: '14:15',
    turnoverExpectedEnd: '14:30',
    specialty: ['General', 'Gynecology'],
  },
];

const sampleCases: ORCase[] = [
  {
    id: 'CASE-001',
    patientName: 'Mohammed Khalid',
    mrn: '11223344',
    age: 72,
    procedure: 'Coronary Artery Bypass Graft (CABG)',
    surgeon: 'Dr. Ali Abdullah',
    anesthesiologist: 'Dr. Layla Omar',
    scrubNurse: 'Nurse Khalid',
    circulatingNurse: 'Nurse Zainab',
    roomNumber: 'OR-1',
    scheduledStart: '07:00',
    scheduledEnd: '12:00',
    scheduledDuration: 300,
    actualStart: '07:05',
    actualDuration: 280,
    status: 'surgery',
    priority: 'urgent',
    caseType: 'Cardiac',
    estimatedBloodLoss: '500-1000mL',
    specialEquipment: ['Cardiopulmonary bypass machine', 'TEE', 'Cell saver'],
    implants: [],
    anesthesiaType: 'General with arterial line',
    patientLocation: 'OR-1',
    consent: true,
    labs: true,
    imaging: true,
  },
  {
    id: 'CASE-002',
    patientName: 'Ahmed Al-Mansouri',
    mrn: '12345678',
    age: 58,
    procedure: 'Right Total Knee Arthroplasty',
    surgeon: 'Dr. Mohammed Ali',
    anesthesiologist: 'Dr. Fatima Hassan',
    scrubNurse: 'Nurse Ali',
    circulatingNurse: 'Nurse Fatima',
    roomNumber: 'OR-3',
    scheduledStart: '08:00',
    scheduledEnd: '11:00',
    scheduledDuration: 180,
    actualStart: '08:15',
    actualDuration: 145,
    status: 'closing',
    priority: 'elective',
    caseType: 'Orthopedic',
    estimatedBloodLoss: '200-400mL',
    specialEquipment: ['C-arm', 'Tourniquet'],
    implants: ['Total knee prosthesis'],
    anesthesiaType: 'Spinal with sedation',
    patientLocation: 'OR-3',
    consent: true,
    labs: true,
    imaging: true,
  },
  {
    id: 'CASE-003',
    patientName: 'Fatima Al-Rashid',
    mrn: '87654321',
    age: 48,
    procedure: 'L4-L5 Spinal Fusion',
    surgeon: 'Dr. Sarah Khan',
    anesthesiologist: 'Dr. Ahmed Rashid',
    scrubNurse: 'Nurse Omar',
    circulatingNurse: 'Nurse Layla',
    roomNumber: 'OR-5',
    scheduledStart: '09:00',
    scheduledEnd: '13:00',
    scheduledDuration: 240,
    actualStart: '09:10',
    actualDuration: 185,
    status: 'surgery',
    priority: 'elective',
    caseType: 'Neurosurgery',
    estimatedBloodLoss: '300-600mL',
    specialEquipment: ['Neuromonitoring', 'Microscope', 'C-arm'],
    implants: ['Pedicle screw system'],
    anesthesiaType: 'General',
    patientLocation: 'OR-5',
    consent: true,
    labs: true,
    imaging: true,
  },
  {
    id: 'CASE-004',
    patientName: 'Hassan Mohammed',
    mrn: '22334455',
    age: 45,
    procedure: 'Laparoscopic Cholecystectomy',
    surgeon: 'Dr. Omar Hassan',
    anesthesiologist: 'Dr. Zainab Ali',
    scrubNurse: 'Nurse Hassan',
    circulatingNurse: 'Nurse Amira',
    roomNumber: 'OR-2',
    scheduledStart: '10:00',
    scheduledEnd: '11:30',
    scheduledDuration: 90,
    status: 'patient-arrived',
    priority: 'elective',
    caseType: 'General',
    estimatedBloodLoss: '<100mL',
    specialEquipment: ['Laparoscopic tower'],
    implants: [],
    anesthesiaType: 'General',
    patientLocation: 'Pre-op holding',
    consent: true,
    labs: true,
    imaging: false,
  },
  {
    id: 'CASE-005',
    patientName: 'Aisha Ahmed',
    mrn: '33445566',
    age: 62,
    procedure: 'Abdominal Aortic Aneurysm Repair',
    surgeon: 'Dr. Ali Abdullah',
    anesthesiologist: 'Dr. Layla Omar',
    scrubNurse: 'Nurse Khalid',
    circulatingNurse: 'Nurse Zainab',
    roomNumber: 'OR-1',
    scheduledStart: '13:00',
    scheduledEnd: '18:00',
    scheduledDuration: 300,
    status: 'scheduled',
    priority: 'urgent',
    caseType: 'Vascular',
    estimatedBloodLoss: '1000-2000mL',
    specialEquipment: ['Cell saver', 'Vascular instruments'],
    implants: ['Aortic graft'],
    anesthesiaType: 'General with arterial line',
    patientLocation: 'Ward',
    consent: true,
    labs: true,
    imaging: true,
  },
  {
    id: 'CASE-006',
    patientName: 'Omar Khalid',
    mrn: '44556677',
    age: 55,
    procedure: 'Radical Prostatectomy',
    surgeon: 'Dr. Hassan Ali',
    anesthesiologist: 'Dr. Ahmed Rashid',
    scrubNurse: 'Nurse Omar',
    circulatingNurse: 'Nurse Layla',
    roomNumber: 'OR-2',
    scheduledStart: '12:30',
    scheduledEnd: '16:00',
    scheduledDuration: 210,
    status: 'scheduled',
    priority: 'elective',
    caseType: 'Urology',
    estimatedBloodLoss: '400-800mL',
    specialEquipment: ['Da Vinci robot'],
    implants: [],
    anesthesiaType: 'General',
    patientLocation: 'Ward',
    consent: true,
    labs: true,
    imaging: true,
  },
  {
    id: 'CASE-007',
    patientName: 'Layla Hassan',
    mrn: '55667788',
    age: 38,
    procedure: 'Left Total Hip Arthroplasty',
    surgeon: 'Dr. Mohammed Ali',
    anesthesiologist: 'Dr. Fatima Hassan',
    scrubNurse: 'Nurse Ali',
    circulatingNurse: 'Nurse Fatima',
    roomNumber: 'OR-3',
    scheduledStart: '12:00',
    scheduledEnd: '15:00',
    scheduledDuration: 180,
    status: 'scheduled',
    priority: 'elective',
    caseType: 'Orthopedic',
    estimatedBloodLoss: '300-500mL',
    specialEquipment: ['C-arm'],
    implants: ['Total hip prosthesis'],
    anesthesiaType: 'Spinal with sedation',
    patientLocation: 'Ward',
    consent: true,
    labs: true,
    imaging: true,
  },
  {
    id: 'CASE-008',
    patientName: 'Zainab Omar',
    mrn: '66778899',
    age: 29,
    procedure: 'Septoplasty with Turbinate Reduction',
    surgeon: 'Dr. Ahmed Hassan',
    anesthesiologist: 'Dr. Sarah Khan',
    scrubNurse: 'Nurse Hassan',
    circulatingNurse: 'Nurse Amira',
    roomNumber: 'OR-4',
    scheduledStart: '14:00',
    scheduledEnd: '16:00',
    scheduledDuration: 120,
    status: 'delayed',
    priority: 'elective',
    caseType: 'ENT',
    estimatedBloodLoss: '<100mL',
    specialEquipment: ['Endoscope'],
    implants: [],
    anesthesiaType: 'General',
    patientLocation: 'Pre-op holding',
    consent: true,
    labs: false,
    imaging: false,
    delay: {
      reason: 'Previous case running long',
      duration: 45,
    },
  },
];

export default function ORSchedulingBoard() {
  const [rooms, setRooms] = useState<ORRoom[]>(sampleRooms);
  const [cases, setCases] = useState<ORCase[]>(sampleCases);
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [selectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'board' | 'timeline'>('board');

  const selected = cases.find(c => c.id === selectedCase);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500', text: 'text-gray-700' };
      case 'patient-arrived': return { bg: 'bg-blue-50', border: 'border-blue-200', badge: 'bg-blue-500', text: 'text-blue-700' };
      case 'in-room': return { bg: 'bg-indigo-50', border: 'border-indigo-200', badge: 'bg-indigo-500', text: 'text-indigo-700' };
      case 'anesthesia': return { bg: 'bg-purple-50', border: 'border-purple-200', badge: 'bg-purple-500', text: 'text-purple-700' };
      case 'surgery': return { bg: 'bg-amber-50', border: 'border-amber-200', badge: 'bg-amber-500', text: 'text-amber-700' };
      case 'closing': return { bg: 'bg-teal-50', border: 'border-teal-200', badge: 'bg-teal-500', text: 'text-teal-700' };
      case 'complete': return { bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-green-500', text: 'text-green-700' };
      case 'cancelled': return { bg: 'bg-red-50', border: 'border-red-200', badge: 'bg-red-500', text: 'text-red-700' };
      case 'delayed': return { bg: 'bg-orange-50', border: 'border-orange-200', badge: 'bg-orange-500', text: 'text-orange-700' };
      default: return { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500', text: 'text-gray-700' };
    }
  };

  const getRoomStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'occupied': return 'bg-red-500';
      case 'turnover': return 'bg-amber-500';
      case 'cleaning': return 'bg-blue-500';
      case 'blocked': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'emergency': return 'bg-red-100 text-red-700 border-red-200';
      case 'urgent': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'elective': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const scheduledCount = cases.filter(c => c.status === 'scheduled').length;
  const inProgressCount = cases.filter(c => ['patient-arrived', 'in-room', 'anesthesia', 'surgery', 'closing'].includes(c.status)).length;
  const completeCount = cases.filter(c => c.status === 'complete').length;
  const delayedCount = cases.filter(c => c.status === 'delayed').length;

  const availableRooms = rooms.filter(r => r.status === 'available').length;
  const occupiedRooms = rooms.filter(r => r.status === 'occupied').length;

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">OR Scheduling Board</h1>
                <p className="text-sm text-gray-500">Real-time case tracking & room management</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200">
                <Calendar className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">
                  {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>
              <button className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
              <button className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <Bot className="w-4 h-4" />
                AI Scheduling Assistant
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="px-6 py-6 space-y-6">
        <div className="grid grid-cols-6 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Scheduled</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{scheduledCount}</span>
            </div>
            <p className="text-xs text-gray-500">Awaiting start</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">In Progress</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{inProgressCount}</span>
            </div>
            <p className="text-xs text-gray-500">Active cases</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">Complete</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{completeCount}</span>
            </div>
            <p className="text-xs text-gray-500">Finished today</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <span className="text-sm font-medium text-gray-700">Delayed</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{delayedCount}</span>
            </div>
            <p className="text-xs text-gray-500">Behind schedule</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">Available</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{availableRooms}</span>
            </div>
            <p className="text-xs text-gray-500">Open rooms</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-gray-700">Occupied</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{occupiedRooms}</span>
            </div>
            <p className="text-xs text-gray-500">In use</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">OR Room Status</h2>
          <div className="grid grid-cols-6 gap-3">
            {rooms.map((room) => (
              <div
                key={room.id}
                className={`p-4 rounded-lg border-2 ${
                  room.status === 'available' ? 'border-green-200 bg-green-50' :
                  room.status === 'occupied' ? 'border-red-200 bg-red-50' :
                  room.status === 'turnover' ? 'border-amber-200 bg-amber-50' :
                  room.status === 'cleaning' ? 'border-blue-200 bg-blue-50' :
                  'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-gray-900">{room.name}</span>
                  <div className={`w-3 h-3 rounded-full ${getRoomStatusColor(room.status)}`} />
                </div>
                <p className="text-xs font-semibold capitalize mb-2"
                   style={{
                     color: room.status === 'available' ? '#059669' :
                            room.status === 'occupied' ? '#DC2626' :
                            room.status === 'turnover' ? '#D97706' :
                            room.status === 'cleaning' ? '#2563EB' : '#6B7280'
                   }}>
                  {room.status}
                </p>
                {room.currentCase && (
                  <p className="text-xs text-gray-600 mb-1">
                    Current: {cases.find(c => c.id === room.currentCase)?.patientName || 'Unknown'}
                  </p>
                )}
                {room.nextCase && (
                  <p className="text-xs text-gray-600">
                    Next: {cases.find(c => c.id === room.nextCase)?.patientName || 'Unknown'}
                  </p>
                )}
                {room.turnoverExpectedEnd && (
                  <p className="text-xs text-gray-600">
                    Ready: {room.turnoverExpectedEnd}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Today's Cases ({cases.length})</h2>
              <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add Case
              </button>
            </div>

            {cases.map((caseItem) => {
              const statusColors = getStatusColor(caseItem.status);
              const timeInfo = caseItem.actualStart
                ? `Started: ${caseItem.actualStart}`
                : `Scheduled: ${caseItem.scheduledStart}`;

              return (
                <div
                  key={caseItem.id}
                  className={`border rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden cursor-pointer ${
                    selectedCase === caseItem.id
                      ? 'border-purple-500 bg-purple-50'
                      : `${statusColors.border} bg-white`
                  }`}
                  onClick={() => setSelectedCase(caseItem.id)}
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-gray-400">{caseItem.id}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${statusColors.badge}`}>
                            {caseItem.status.toUpperCase().replace('-', ' ')}
                          </span>
                          <span className="px-2 py-0.5 bg-purple-100 text-purple-700 border border-purple-200 rounded-full text-xs font-bold">
                            {caseItem.roomNumber}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${getPriorityColor(caseItem.priority)}`}>
                            {caseItem.priority.toUpperCase()}
                          </span>
                          <span className="px-2 py-0.5 bg-teal-100 text-teal-700 border border-teal-200 rounded-full text-xs font-bold">
                            {caseItem.caseType}
                          </span>
                          {caseItem.delay && (
                            <span className="px-2 py-0.5 bg-orange-100 text-orange-700 border border-orange-200 rounded-full text-xs font-bold flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              +{caseItem.delay.duration}min
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{caseItem.patientName}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span>{caseItem.age}yo</span>
                          <span>MRN: {caseItem.mrn}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {timeInfo}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3">
                      <p className="text-xs text-gray-600 mb-1">Procedure</p>
                      <p className="text-sm font-semibold text-gray-900">{caseItem.procedure}</p>
                      <div className="flex items-center justify-between text-xs text-gray-600 mt-1">
                        <span>Surgeon: {caseItem.surgeon}</span>
                        <span>Duration: {caseItem.scheduledDuration}min</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className={`rounded-lg p-2 ${caseItem.consent ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                        <div className="flex items-center gap-1 mb-1">
                          {caseItem.consent ? (
                            <CheckCircle2 className="w-3 h-3 text-green-600" />
                          ) : (
                            <XCircle className="w-3 h-3 text-red-600" />
                          )}
                          <p className="text-xs text-gray-600">Consent</p>
                        </div>
                        <p className="text-xs font-bold text-gray-900">{caseItem.consent ? 'Signed' : 'Missing'}</p>
                      </div>
                      <div className={`rounded-lg p-2 ${caseItem.labs ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                        <div className="flex items-center gap-1 mb-1">
                          {caseItem.labs ? (
                            <CheckCircle2 className="w-3 h-3 text-green-600" />
                          ) : (
                            <XCircle className="w-3 h-3 text-red-600" />
                          )}
                          <p className="text-xs text-gray-600">Labs</p>
                        </div>
                        <p className="text-xs font-bold text-gray-900">{caseItem.labs ? 'Done' : 'Pending'}</p>
                      </div>
                      <div className={`rounded-lg p-2 ${caseItem.imaging ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'}`}>
                        <div className="flex items-center gap-1 mb-1">
                          {caseItem.imaging ? (
                            <CheckCircle2 className="w-3 h-3 text-green-600" />
                          ) : (
                            <XCircle className="w-3 h-3 text-gray-400" />
                          )}
                          <p className="text-xs text-gray-600">Imaging</p>
                        </div>
                        <p className="text-xs font-bold text-gray-900">{caseItem.imaging ? 'Done' : 'N/A'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-4">
            {selected ? (
              <>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-mono text-gray-400">{selected.id}</span>
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-1">{selected.patientName}</h2>
                  <p className="text-sm text-gray-600 mb-4">{selected.procedure}</p>

                  {selected.delay && (
                    <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <AlertTriangle className="w-5 h-5 text-orange-600" />
                        <span className="text-sm font-bold text-orange-900">Delayed</span>
                      </div>
                      <p className="text-xs text-orange-700">{selected.delay.reason}</p>
                      <p className="text-xs text-orange-700 font-bold mt-1">+{selected.delay.duration} minutes</p>
                    </div>
                  )}

                  <div className="mb-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-purple-900">Case Status</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${getStatusColor(selected.status).badge} text-white`}>
                        {selected.status.toUpperCase().replace('-', ' ')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-purple-700">
                      <span>Room: {selected.roomNumber}</span>
                      <span className={`px-2 py-0.5 rounded border text-xs font-bold ${getPriorityColor(selected.priority)}`}>
                        {selected.priority.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Timing</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-600">Scheduled Start:</span>
                        <span className="font-semibold text-gray-900">{selected.scheduledStart}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-600">Scheduled End:</span>
                        <span className="font-semibold text-gray-900">{selected.scheduledEnd}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-blue-50 border border-blue-200 rounded">
                        <span className="text-gray-600">Duration:</span>
                        <span className="font-bold text-gray-900">{selected.scheduledDuration} min</span>
                      </div>
                      {selected.actualStart && (
                        <div className="flex justify-between p-2 bg-green-50 border border-green-200 rounded">
                          <span className="text-gray-600">Actual Start:</span>
                          <span className="font-bold text-gray-900">{selected.actualStart}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Surgical Team</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                        <Stethoscope className="w-4 h-4 text-gray-600" />
                        <div>
                          <p className="text-gray-600">Surgeon</p>
                          <p className="font-semibold text-gray-900">{selected.surgeon}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                        <User className="w-4 h-4 text-gray-600" />
                        <div>
                          <p className="text-gray-600">Anesthesiologist</p>
                          <p className="font-semibold text-gray-900">{selected.anesthesiologist}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                        <UserCheck className="w-4 h-4 text-gray-600" />
                        <div>
                          <p className="text-gray-600">Scrub Nurse</p>
                          <p className="font-semibold text-gray-900">{selected.scrubNurse}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Pre-Op Checklist</h3>
                    <div className="space-y-2">
                      <div className={`flex items-center justify-between p-2 rounded ${selected.consent ? 'bg-green-50' : 'bg-red-50'}`}>
                        <span className="text-xs text-gray-700">Consent</span>
                        {selected.consent ? (
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-600" />
                        )}
                      </div>
                      <div className={`flex items-center justify-between p-2 rounded ${selected.labs ? 'bg-green-50' : 'bg-red-50'}`}>
                        <span className="text-xs text-gray-700">Labs</span>
                        {selected.labs ? (
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-600" />
                        )}
                      </div>
                      <div className={`flex items-center justify-between p-2 rounded ${selected.imaging ? 'bg-green-50' : 'bg-gray-50'}`}>
                        <span className="text-xs text-gray-700">Imaging</span>
                        {selected.imaging ? (
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-gray-400" />
                        )}
                      </div>
                    </div>
                  </div>

                  {selected.specialEquipment.length > 0 && (
                    <div className="mb-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-2">Special Equipment</h3>
                      <div className="space-y-1">
                        {selected.specialEquipment.map((equipment, idx) => (
                          <div key={idx} className="p-2 bg-blue-50 border border-blue-200 rounded text-xs">
                            • {equipment}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                        <div className="w-7 h-7 bg-purple-500 rounded-lg flex items-center justify-center">
                          <User className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-xs">Team</span>
                      </div>
                      <button className="w-full px-3 py-2 rounded-lg text-xs font-semibold bg-purple-500 hover:bg-purple-600 text-white transition-colors flex items-center justify-center gap-1">
                        <Edit3 className="w-3 h-3" />
                        Edit Case
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                        <div className="w-7 h-7 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-xs">AI Agent</span>
                      </div>
                      <div className="p-2 bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg">
                        <div className="text-xs font-semibold text-purple-600">ScheduleAI</div>
                        <div className="text-xs text-gray-600">Optimizing</div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Select a case to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
