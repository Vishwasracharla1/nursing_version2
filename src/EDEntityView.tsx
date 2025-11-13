import React, { useState } from 'react';
import {
  Users,
  UserCheck,
  Bot,
  BedDouble,
  Ambulance,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Shield,
  Pill,
  Heart,
  Zap,
  Radio,
  Wifi,
  WifiOff,
  UserCog,
  Stethoscope,
  AlertCircle,
  Eye,
  TrendingUp,
} from 'lucide-react';

type TabType = 'patients' | 'nurses' | 'agents' | 'rooms' | 'arrivals';
type RiskBand = 'low' | 'medium' | 'high' | 'critical';
type NurseStatus = 'available' | 'busy' | 'break' | 'unavailable';
type AgentStatus = 'active' | 'monitoring' | 'alert' | 'offline';
type RoomStatus = 'available' | 'occupied' | 'cleaning' | 'blocked';
type AmbulanceStatus = 'enroute' | 'arrived' | 'departed';

interface Patient {
  id: string;
  name: string;
  mrn: string;
  dob: string;
  allergies: string[];
  riskBand: RiskBand;
  esi: number;
  chiefComplaint: string;
  arrivalTime: string;
  location: string;
}

interface Nurse {
  id: string;
  name: string;
  credentials: string;
  status: NurseStatus;
  assignedPatients: number;
  maxCapacity: number;
  shift: string;
  zone: string;
  specialty: string;
}

interface AIAgent {
  id: string;
  name: string;
  type: string;
  status: AgentStatus;
  description: string;
  activeAlerts: number;
  patientsMonitored: number;
  lastActivity: string;
  accuracy: number;
}

interface Room {
  id: string;
  number: string;
  zone: string;
  type: string;
  status: RoomStatus;
  patient?: string;
  assignedNurse?: string;
  equipment: string[];
}

interface Ambulance {
  id: string;
  unit: string;
  status: AmbulanceStatus;
  eta: string;
  patient: string;
  esi: number;
  chiefComplaint: string;
  vitals: string;
  location: string;
}

const patients: Patient[] = [
  {
    id: 'pt-001',
    name: 'Smith, John',
    mrn: 'MRN-123456',
    dob: '1965-03-15',
    allergies: ['Penicillin', 'Latex'],
    riskBand: 'high',
    esi: 2,
    chiefComplaint: 'Chest pain',
    arrivalTime: '08:15',
    location: 'Room 101',
  },
  {
    id: 'pt-002',
    name: 'Davis, Mary',
    mrn: 'MRN-234567',
    dob: '1978-07-22',
    allergies: [],
    riskBand: 'medium',
    esi: 3,
    chiefComplaint: 'Abdominal pain',
    arrivalTime: '08:42',
    location: 'Room 203',
  },
  {
    id: 'pt-003',
    name: 'Johnson, Robert',
    mrn: 'MRN-345678',
    dob: '1952-11-08',
    allergies: ['Aspirin', 'Codeine', 'Shellfish'],
    riskBand: 'critical',
    esi: 1,
    chiefComplaint: 'Cardiac arrest',
    arrivalTime: '09:10',
    location: 'Trauma Bay 1',
  },
  {
    id: 'pt-004',
    name: 'Williams, Emily',
    mrn: 'MRN-456789',
    dob: '1990-05-30',
    allergies: ['Sulfa drugs'],
    riskBand: 'low',
    esi: 4,
    chiefComplaint: 'Minor laceration',
    arrivalTime: '09:35',
    location: 'Fast Track 2',
  },
];

const nurses: Nurse[] = [
  {
    id: 'rn-001',
    name: 'Johnson, Sarah',
    credentials: 'RN, BSN, CEN',
    status: 'busy',
    assignedPatients: 4,
    maxCapacity: 4,
    shift: 'Day (7a-7p)',
    zone: 'Zone A - Critical',
    specialty: 'Emergency/Trauma',
  },
  {
    id: 'rn-002',
    name: 'Williams, Mike',
    credentials: 'RN, MSN',
    status: 'available',
    assignedPatients: 2,
    maxCapacity: 4,
    shift: 'Day (7a-7p)',
    zone: 'Zone B - Acute',
    specialty: 'Emergency',
  },
  {
    id: 'rn-003',
    name: 'Chen, Amy',
    credentials: 'RN, BSN',
    status: 'break',
    assignedPatients: 0,
    maxCapacity: 5,
    shift: 'Day (7a-7p)',
    zone: 'Zone C - Fast Track',
    specialty: 'Fast Track',
  },
  {
    id: 'rn-004',
    name: 'Martinez, Carlos',
    credentials: 'RN, CCRN',
    status: 'busy',
    assignedPatients: 3,
    maxCapacity: 3,
    shift: 'Day (7a-7p)',
    zone: 'Zone A - Critical',
    specialty: 'Critical Care',
  },
];

const aiAgents: AIAgent[] = [
  {
    id: 'agent-001',
    name: 'TriageBot',
    type: 'Triage Assistant',
    status: 'active',
    description: 'AI-powered ESI calculation and early warning score monitoring',
    activeAlerts: 2,
    patientsMonitored: 12,
    lastActivity: '2 min ago',
    accuracy: 97.5,
  },
  {
    id: 'agent-002',
    name: 'MedSafe-DH',
    type: 'Medication Safety',
    status: 'monitoring',
    description: 'Real-time medication verification, allergy checking, and interaction detection',
    activeAlerts: 0,
    patientsMonitored: 8,
    lastActivity: '5 min ago',
    accuracy: 99.2,
  },
  {
    id: 'agent-003',
    name: 'SepsisGuard',
    type: 'Sepsis Detection',
    status: 'alert',
    description: 'Continuous sepsis screening using SIRS criteria and lactate monitoring',
    activeAlerts: 1,
    patientsMonitored: 12,
    lastActivity: 'Just now',
    accuracy: 94.8,
  },
];

const rooms: Room[] = [
  {
    id: 'room-001',
    number: '101',
    zone: 'Zone A',
    type: 'Critical Care',
    status: 'occupied',
    patient: 'Smith, John',
    assignedNurse: 'Johnson, Sarah',
    equipment: ['Monitor', 'O2', 'IV Pump', 'Defib'],
  },
  {
    id: 'room-002',
    number: '102',
    zone: 'Zone A',
    type: 'Critical Care',
    status: 'available',
    equipment: ['Monitor', 'O2', 'IV Pump', 'Defib'],
  },
  {
    id: 'room-003',
    number: '103',
    zone: 'Zone A',
    type: 'Trauma Bay',
    status: 'occupied',
    patient: 'Johnson, Robert',
    assignedNurse: 'Martinez, Carlos',
    equipment: ['Monitor', 'O2', 'IV Pump', 'Defib', 'Ventilator', 'Crash Cart'],
  },
  {
    id: 'room-004',
    number: '201',
    zone: 'Zone B',
    type: 'Acute Care',
    status: 'cleaning',
    equipment: ['Monitor', 'O2', 'IV Pump'],
  },
  {
    id: 'room-005',
    number: '202',
    zone: 'Zone B',
    type: 'Acute Care',
    status: 'occupied',
    patient: 'Davis, Mary',
    assignedNurse: 'Williams, Mike',
    equipment: ['Monitor', 'O2', 'IV Pump'],
  },
  {
    id: 'room-006',
    number: '301',
    zone: 'Zone C',
    type: 'Fast Track',
    status: 'available',
    equipment: ['Basic Supplies'],
  },
  {
    id: 'room-007',
    number: '302',
    zone: 'Zone C',
    type: 'Fast Track',
    status: 'occupied',
    patient: 'Williams, Emily',
    assignedNurse: 'Chen, Amy',
    equipment: ['Basic Supplies'],
  },
  {
    id: 'room-008',
    number: '303',
    zone: 'Zone C',
    type: 'Fast Track',
    status: 'blocked',
    equipment: ['Basic Supplies'],
  },
];

const ambulances: Ambulance[] = [
  {
    id: 'amb-001',
    unit: 'Medic 15',
    status: 'enroute',
    eta: '8 minutes',
    patient: 'Unknown Male, ~45yo',
    esi: 1,
    chiefComplaint: 'STEMI Alert - Chest pain with ST elevation',
    vitals: 'BP 90/60, HR 118, RR 24, SpO2 88%',
    location: '2.3 miles away on I-95 North',
  },
  {
    id: 'amb-002',
    unit: 'Medic 22',
    status: 'enroute',
    eta: '15 minutes',
    patient: 'Garcia, Maria - 72yo',
    esi: 2,
    chiefComplaint: 'Fall with head injury',
    vitals: 'BP 145/88, HR 92, RR 18, SpO2 95%',
    location: '4.7 miles away on Main Street',
  },
  {
    id: 'amb-003',
    unit: 'Medic 8',
    status: 'arrived',
    eta: 'At bay',
    patient: 'Thompson, James - 58yo',
    esi: 2,
    chiefComplaint: 'Difficulty breathing, possible pneumonia',
    vitals: 'BP 132/78, HR 102, RR 28, SpO2 89% on RA',
    location: 'Ambulance Bay 2',
  },
];

export default function EDEntityView() {
  const [activeTab, setActiveTab] = useState<TabType>('patients');

  const getRiskBandColor = (risk: RiskBand) => {
    switch (risk) {
      case 'low': return 'bg-green-100 text-green-700 border-green-300';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'high': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'critical': return 'bg-red-100 text-red-700 border-red-300';
    }
  };

  const getNurseStatusColor = (status: NurseStatus) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-700 border-green-300';
      case 'busy': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'break': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'unavailable': return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getAgentStatusColor = (status: AgentStatus) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700 border-green-300';
      case 'monitoring': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'alert': return 'bg-red-100 text-red-700 border-red-300';
      case 'offline': return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getRoomStatusColor = (status: RoomStatus) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-700 border-green-300';
      case 'occupied': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'cleaning': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'blocked': return 'bg-red-100 text-red-700 border-red-300';
    }
  };

  const getAmbulanceStatusColor = (status: AmbulanceStatus) => {
    switch (status) {
      case 'enroute': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'arrived': return 'bg-green-100 text-green-700 border-green-300';
      case 'departed': return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getESIColor = (esi: number) => {
    switch (esi) {
      case 1: return 'bg-red-100 text-red-700 border-red-300';
      case 2: return 'bg-orange-100 text-orange-700 border-orange-300';
      case 3: return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 4: return 'bg-green-100 text-green-700 border-green-300';
      case 5: return 'bg-blue-100 text-blue-700 border-blue-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                <Eye className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">ED Entity View</h1>
                <p className="text-sm text-gray-500">Comprehensive entity management and real-time status monitoring</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mt-6">
            <button
              onClick={() => setActiveTab('patients')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'patients'
                  ? 'bg-red-100 text-red-700 border-2 border-red-300'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:bg-gray-50'
              }`}
            >
              <Users className="w-4 h-4" />
              Patients
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                activeTab === 'patients' ? 'bg-red-200 text-red-800' : 'bg-gray-200 text-gray-700'
              }`}>
                {patients.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('nurses')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'nurses'
                  ? 'bg-red-100 text-red-700 border-2 border-red-300'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:bg-gray-50'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              Nurses
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                activeTab === 'nurses' ? 'bg-red-200 text-red-800' : 'bg-gray-200 text-gray-700'
              }`}>
                {nurses.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('agents')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'agents'
                  ? 'bg-red-100 text-red-700 border-2 border-red-300'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:bg-gray-50'
              }`}
            >
              <Bot className="w-4 h-4" />
              AI Agents
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                activeTab === 'agents' ? 'bg-red-200 text-red-800' : 'bg-gray-200 text-gray-700'
              }`}>
                {aiAgents.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('rooms')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'rooms'
                  ? 'bg-red-100 text-red-700 border-2 border-red-300'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:bg-gray-50'
              }`}
            >
              <BedDouble className="w-4 h-4" />
              Rooms/Beds
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                activeTab === 'rooms' ? 'bg-red-200 text-red-800' : 'bg-gray-200 text-gray-700'
              }`}>
                {rooms.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('arrivals')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'arrivals'
                  ? 'bg-red-100 text-red-700 border-2 border-red-300'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:bg-gray-50'
              }`}
            >
              <Ambulance className="w-4 h-4" />
              Arrivals
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                activeTab === 'arrivals' ? 'bg-red-200 text-red-800' : 'bg-gray-200 text-gray-700'
              }`}>
                {ambulances.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Patients Tab */}
        {activeTab === 'patients' && (
          <div className="grid grid-cols-2 gap-6">
            {patients.map((patient) => (
              <div key={patient.id} className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{patient.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-mono text-gray-500">{patient.mrn}</span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-500">DOB: {patient.dob}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 text-xs font-bold rounded-md border ${getESIColor(patient.esi)}`}>
                    ESI {patient.esi}
                  </span>
                </div>

                {/* Risk Band */}
                <div className="mb-4">
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Risk Band</div>
                  <span className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm font-bold rounded-lg border-2 ${getRiskBandColor(patient.riskBand)}`}>
                    <Shield className="w-4 h-4" />
                    {patient.riskBand.toUpperCase()}
                  </span>
                </div>

                {/* Allergies */}
                <div className="mb-4">
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Allergies</div>
                  {patient.allergies.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {patient.allergies.map((allergy, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-red-50 text-red-700 text-xs font-semibold rounded-md border border-red-200 flex items-center gap-1"
                        >
                          <AlertTriangle className="w-3 h-3" />
                          {allergy}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-md border border-green-200">
                      No Known Allergies
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="space-y-2 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-sm">
                    <Activity className="w-4 h-4 text-gray-500" />
                    <span className="font-medium text-gray-900">{patient.chiefComplaint}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span>Arrived: {patient.arrivalTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span>{patient.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Nurses Tab */}
        {activeTab === 'nurses' && (
          <div className="grid grid-cols-2 gap-6">
            {nurses.map((nurse) => (
              <div key={nurse.id} className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Stethoscope className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{nurse.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">{nurse.credentials}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 text-xs font-bold rounded-md border ${getNurseStatusColor(nurse.status)}`}>
                    {nurse.status.toUpperCase()}
                  </span>
                </div>

                {/* Patient Load */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Patient Load</div>
                    <span className="text-sm font-bold text-gray-900">
                      {nurse.assignedPatients} / {nurse.maxCapacity}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        nurse.assignedPatients >= nurse.maxCapacity
                          ? 'bg-red-500'
                          : nurse.assignedPatients >= nurse.maxCapacity * 0.75
                          ? 'bg-yellow-500'
                          : 'bg-green-500'
                      }`}
                      style={{ width: `${(nurse.assignedPatients / nurse.maxCapacity) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-900">{nurse.shift}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-900">{nurse.zone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <UserCog className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-900">{nurse.specialty}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* AI Agents Tab */}
        {activeTab === 'agents' && (
          <div className="grid grid-cols-1 gap-6">
            {aiAgents.map((agent) => (
              <div key={agent.id} className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center">
                      <Bot className="w-8 h-8 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{agent.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">{agent.type}</p>
                      <p className="text-sm text-gray-600 mt-2">{agent.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 text-xs font-bold rounded-md border flex items-center gap-2 ${getAgentStatusColor(agent.status)}`}>
                      {agent.status === 'active' && <Wifi className="w-3 h-3" />}
                      {agent.status === 'monitoring' && <Radio className="w-3 h-3" />}
                      {agent.status === 'alert' && <AlertCircle className="w-3 h-3" />}
                      {agent.status === 'offline' && <WifiOff className="w-3 h-3" />}
                      {agent.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {/* Active Alerts */}
                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                      <span className="text-xs font-semibold text-red-600 uppercase tracking-wide">Active Alerts</span>
                    </div>
                    <div className="text-3xl font-bold text-red-700">{agent.activeAlerts}</div>
                  </div>

                  {/* Patients Monitored */}
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Eye className="w-5 h-5 text-blue-600" />
                      <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Monitoring</span>
                    </div>
                    <div className="text-3xl font-bold text-blue-700">{agent.patientsMonitored}</div>
                    <div className="text-xs text-blue-600 mt-1">patients</div>
                  </div>

                  {/* Accuracy */}
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <span className="text-xs font-semibold text-green-600 uppercase tracking-wide">Accuracy</span>
                    </div>
                    <div className="text-3xl font-bold text-green-700">{agent.accuracy}%</div>
                  </div>

                  {/* Last Activity */}
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-5 h-5 text-purple-600" />
                      <span className="text-xs font-semibold text-purple-600 uppercase tracking-wide">Last Activity</span>
                    </div>
                    <div className="text-lg font-bold text-purple-700">{agent.lastActivity}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Rooms Tab */}
        {activeTab === 'rooms' && (
          <div className="grid grid-cols-4 gap-6">
            {rooms.map((room) => (
              <div key={room.id} className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <BedDouble className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">Room {room.number}</h3>
                      <p className="text-xs text-gray-500">{room.type}</p>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <span className={`inline-block px-3 py-1 text-xs font-bold rounded-md border ${getRoomStatusColor(room.status)}`}>
                    {room.status.toUpperCase()}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <MapPin className="w-3 h-3" />
                    <span>{room.zone}</span>
                  </div>
                  {room.patient && (
                    <div className="flex items-center gap-2 text-xs text-gray-900 font-medium">
                      <Users className="w-3 h-3" />
                      <span>{room.patient}</span>
                    </div>
                  )}
                  {room.assignedNurse && (
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Stethoscope className="w-3 h-3" />
                      <span>{room.assignedNurse}</span>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-gray-200">
                  <div className="text-xs font-medium text-gray-500 mb-2">Equipment:</div>
                  <div className="flex flex-wrap gap-1">
                    {room.equipment.map((eq, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded">
                        {eq}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Arrivals Tab */}
        {activeTab === 'arrivals' && (
          <div className="space-y-6">
            {ambulances.map((amb) => (
              <div key={amb.id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className={`p-4 border-b-2 ${
                  amb.status === 'enroute'
                    ? 'bg-yellow-50 border-yellow-300'
                    : amb.status === 'arrived'
                    ? 'bg-green-50 border-green-300'
                    : 'bg-gray-50 border-gray-300'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                        amb.status === 'enroute'
                          ? 'bg-yellow-200'
                          : amb.status === 'arrived'
                          ? 'bg-green-200'
                          : 'bg-gray-200'
                      }`}>
                        <Ambulance className={`w-7 h-7 ${
                          amb.status === 'enroute'
                            ? 'text-yellow-700'
                            : amb.status === 'arrived'
                            ? 'text-green-700'
                            : 'text-gray-700'
                        }`} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{amb.unit}</h3>
                        <div className="flex items-center gap-3 mt-1">
                          <span className={`px-3 py-1 text-xs font-bold rounded-md border ${getAmbulanceStatusColor(amb.status)}`}>
                            {amb.status.toUpperCase()}
                          </span>
                          <span className={`px-3 py-1 text-xs font-bold rounded-md border ${getESIColor(amb.esi)}`}>
                            ESI {amb.esi}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">ETA</div>
                      <div className="text-2xl font-bold text-gray-900">{amb.eta}</div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">Patient Information</div>
                      <div className="space-y-3">
                        <div>
                          <div className="text-sm font-semibold text-gray-900 mb-1">{amb.patient}</div>
                          <div className="flex items-start gap-2">
                            <Activity className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-700">{amb.chiefComplaint}</span>
                          </div>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Heart className="w-4 h-4 text-blue-600" />
                            <span className="text-xs font-semibold text-blue-900 uppercase">Vitals</span>
                          </div>
                          <span className="text-sm text-blue-800 font-mono">{amb.vitals}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">Location & Status</div>
                      <div className="space-y-3">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{amb.location}</span>
                        </div>
                        {amb.status === 'enroute' && (
                          <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                            <div className="flex items-center gap-2">
                              <Zap className="w-4 h-4 text-yellow-600" />
                              <span className="text-xs font-semibold text-yellow-900">Preparing bay and team</span>
                            </div>
                          </div>
                        )}
                        {amb.status === 'arrived' && (
                          <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-600" />
                              <span className="text-xs font-semibold text-green-900">Ready for patient transfer</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
