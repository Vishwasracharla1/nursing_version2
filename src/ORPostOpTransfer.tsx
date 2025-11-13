import React, { useState } from 'react';
import {
  UserCheck,
  Clock,
  Activity,
  Heart,
  Wind,
  Thermometer,
  Droplets,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  User,
  Bot,
  Bell,
  FileText,
  Pill,
  Syringe,
  Stethoscope,
  Eye,
  ArrowRight,
  ClipboardList,
  ChevronDown,
  ChevronUp,
  Phone,
  Printer,
  Shield,
  AlertCircle,
} from 'lucide-react';

interface VitalSigns {
  hr: number;
  bp: string;
  spo2: number;
  rr: number;
  temp: number;
  pain: number;
  consciousness: string;
}

interface HandoffItem {
  id: string;
  category: string;
  item: string;
  status: 'pending' | 'completed' | 'not-applicable';
  critical: boolean;
  verifiedBy?: string;
  timestamp?: string;
}

interface OutputDevice {
  id: string;
  type: 'drain' | 'catheter' | 'ng-tube' | 'chest-tube' | 'jp-drain';
  location: string;
  output: number;
  character: string;
}

interface PostOpMedication {
  id: string;
  name: string;
  dose: string;
  route: string;
  frequency: string;
  indication: string;
  given: boolean;
  givenTime?: string;
}

interface Transfer {
  id: string;
  patientName: string;
  mrn: string;
  age: number;
  procedure: string;
  surgeon: string;
  anesthesiologist: string;
  scrubNurse: string;
  roomNumber: string;
  status: 'preparing' | 'handoff' | 'in-transit' | 'arrived' | 'complete';
  destination: 'PACU' | 'ICU' | 'Ward' | 'HDU';
  procedureEndTime: string;
  transferInitiated?: string;
  transferCompleted?: string;
  vitals: VitalSigns;
  handoffItems: HandoffItem[];
  complications: string[];
  allergies: string[];
  bloodLoss: number;
  fluidsGiven: number;
  urineOutput: number;
  outputDevices: OutputDevice[];
  medications: PostOpMedication[];
  labsOrdered: string[];
  imaging: string[];
  specialInstructions: string[];
  givingProvider: string;
  receivingProvider: string;
  transportTeam: string[];
  equipmentNeeded: string[];
  airwayStatus: 'Extubated' | 'Intubated' | 'LMA' | 'Natural';
  oxygenSupport: string;
  ivAccess: string[];
  alerts: string[];
}

const handoffTemplate: HandoffItem[] = [
  { id: 'h1', category: 'Patient Identification', item: 'Patient identity confirmed with two identifiers', status: 'pending', critical: true },
  { id: 'h2', category: 'Patient Identification', item: 'Allergy status communicated', status: 'pending', critical: true },
  { id: 'h3', category: 'Procedure', item: 'Procedure performed stated and confirmed', status: 'pending', critical: true },
  { id: 'h4', category: 'Procedure', item: 'Surgical site and laterality verified', status: 'pending', critical: true },
  { id: 'h5', category: 'Procedure', item: 'Procedure duration and complications discussed', status: 'pending', critical: true },
  { id: 'h6', category: 'Anesthesia', item: 'Anesthesia type and duration communicated', status: 'pending', critical: true },
  { id: 'h7', category: 'Anesthesia', item: 'Airway management and extubation details', status: 'pending', critical: true },
  { id: 'h8', category: 'Anesthesia', item: 'Medications given intraoperatively reviewed', status: 'pending', critical: true },
  { id: 'h9', category: 'Vital Signs', item: 'Current vital signs reported and stable', status: 'pending', critical: true },
  { id: 'h10', category: 'Vital Signs', item: 'Hemodynamic stability confirmed', status: 'pending', critical: true },
  { id: 'h11', category: 'Fluid Balance', item: 'Estimated blood loss communicated', status: 'pending', critical: true },
  { id: 'h12', category: 'Fluid Balance', item: 'IV fluids and blood products given', status: 'pending', critical: true },
  { id: 'h13', category: 'Fluid Balance', item: 'Urine output during case reported', status: 'pending', critical: false },
  { id: 'h14', category: 'Drains & Lines', item: 'All drains, tubes, and catheters identified', status: 'pending', critical: true },
  { id: 'h15', category: 'Drains & Lines', item: 'IV access sites and types documented', status: 'pending', critical: true },
  { id: 'h16', category: 'Pain Management', item: 'Pain assessment and management plan', status: 'pending', critical: true },
  { id: 'h17', category: 'Pain Management', item: 'Pain medications given and response', status: 'pending', critical: false },
  { id: 'h18', category: 'Laboratory', item: 'Pending labs and critical results', status: 'pending', critical: false },
  { id: 'h19', category: 'Laboratory', item: 'Blood products available if needed', status: 'pending', critical: false },
  { id: 'h20', category: 'Orders', item: 'Post-op orders reviewed and clarified', status: 'pending', critical: true },
  { id: 'h21', category: 'Orders', item: 'DVT prophylaxis plan communicated', status: 'pending', critical: true },
  { id: 'h22', category: 'Orders', item: 'Antibiotic continuation or discontinuation', status: 'pending', critical: true },
  { id: 'h23', category: 'Monitoring', item: 'Monitoring requirements specified', status: 'pending', critical: true },
  { id: 'h24', category: 'Monitoring', item: 'Neurological status assessment', status: 'pending', critical: true },
  { id: 'h25', category: 'Special Concerns', item: 'Any concerns or special needs discussed', status: 'pending', critical: true },
  { id: 'h26', category: 'Special Concerns', item: 'Family notification status', status: 'pending', critical: false },
  { id: 'h27', category: 'Equipment', item: 'All required equipment ready for transfer', status: 'pending', critical: true },
  { id: 'h28', category: 'Equipment', item: 'Oxygen and suction available for transport', status: 'pending', critical: true },
  { id: 'h29', category: 'Documentation', item: 'Operative report available or dictated', status: 'pending', critical: false },
  { id: 'h30', category: 'Documentation', item: 'Questions answered and contact provided', status: 'pending', critical: true },
];

const sampleTransfers: Transfer[] = [
  {
    id: 'TRN-001',
    patientName: 'Ahmed Al-Mansouri',
    mrn: '12345678',
    age: 58,
    procedure: 'Right Total Knee Arthroplasty',
    surgeon: 'Dr. Mohammed Ali',
    anesthesiologist: 'Dr. Fatima Hassan',
    scrubNurse: 'Nurse Ali',
    roomNumber: 'OR-3',
    status: 'handoff',
    destination: 'PACU',
    procedureEndTime: '10:35',
    transferInitiated: '10:40',
    givingProvider: 'Dr. Fatima Hassan',
    receivingProvider: 'Nurse Sarah (PACU)',
    transportTeam: ['Nurse Omar', 'Tech Ahmed'],
    vitals: {
      hr: 78,
      bp: '125/78',
      spo2: 98,
      rr: 14,
      temp: 36.7,
      pain: 3,
      consciousness: 'Alert, oriented x3',
    },
    handoffItems: JSON.parse(JSON.stringify(handoffTemplate)).map((item: HandoffItem, idx: number) => ({
      ...item,
      status: idx < 15 ? 'completed' : 'pending',
      verifiedBy: idx < 15 ? 'Dr. Fatima Hassan' : undefined,
      timestamp: idx < 15 ? '10:42' : undefined,
    })),
    complications: [],
    allergies: [],
    bloodLoss: 250,
    fluidsGiven: 1200,
    urineOutput: 350,
    outputDevices: [
      { id: 'd1', type: 'drain', location: 'Intra-articular (right knee)', output: 15, character: 'Serosanguinous' },
      { id: 'd2', type: 'catheter', location: 'Urinary catheter', output: 350, character: 'Clear yellow' },
    ],
    medications: [
      { id: 'm1', name: 'Morphine', dose: '4mg', route: 'IV', frequency: 'PRN q4h', indication: 'Pain', given: true, givenTime: '10:30' },
      { id: 'm2', name: 'Ondansetron', dose: '4mg', route: 'IV', frequency: 'PRN q6h', indication: 'Nausea', given: true, givenTime: '10:32' },
      { id: 'm3', name: 'Cefazolin', dose: '2g', route: 'IV', frequency: 'Post-op x1', indication: 'Prophylaxis', given: false },
    ],
    labsOrdered: ['CBC', 'BMP', 'Coagulation panel'],
    imaging: [],
    specialInstructions: [
      'Knee immobilizer in place',
      'Ice therapy to right knee',
      'DVT prophylaxis with enoxaparin',
      'Physical therapy consult in AM',
    ],
    equipmentNeeded: ['Portable oxygen', 'Suction', 'Monitor'],
    airwayStatus: 'Extubated',
    oxygenSupport: '2L NC',
    ivAccess: ['18G right forearm', '20G left hand'],
    alerts: [],
  },
  {
    id: 'TRN-002',
    patientName: 'Fatima Hassan',
    mrn: '87654321',
    age: 48,
    procedure: 'Laparoscopic Cholecystectomy',
    surgeon: 'Dr. Sarah Khan',
    anesthesiologist: 'Dr. Ahmed Rashid',
    scrubNurse: 'Nurse Omar',
    roomNumber: 'OR-2',
    status: 'complete',
    destination: 'PACU',
    procedureEndTime: '11:35',
    transferInitiated: '11:40',
    transferCompleted: '11:52',
    givingProvider: 'Dr. Ahmed Rashid',
    receivingProvider: 'Nurse Layla (PACU)',
    transportTeam: ['Nurse Khalid', 'Tech Hassan'],
    vitals: {
      hr: 82,
      bp: '118/72',
      spo2: 99,
      rr: 16,
      temp: 36.9,
      pain: 2,
      consciousness: 'Alert, oriented x3',
    },
    handoffItems: JSON.parse(JSON.stringify(handoffTemplate)).map((item: HandoffItem) => ({
      ...item,
      status: 'completed',
      verifiedBy: 'Dr. Ahmed Rashid',
      timestamp: '11:42',
    })),
    complications: [],
    allergies: ['Penicillin - Rash'],
    bloodLoss: 50,
    fluidsGiven: 800,
    urineOutput: 250,
    outputDevices: [
      { id: 'd1', type: 'catheter', location: 'Urinary catheter (to be removed)', output: 250, character: 'Clear yellow' },
    ],
    medications: [
      { id: 'm1', name: 'Fentanyl', dose: '50mcg', route: 'IV', frequency: 'PRN q1h', indication: 'Pain', given: true, givenTime: '11:30' },
      { id: 'm2', name: 'Ondansetron', dose: '4mg', route: 'IV', frequency: 'PRN q6h', indication: 'Nausea', given: true, givenTime: '11:32' },
      { id: 'm3', name: 'Ketorolac', dose: '30mg', route: 'IV', frequency: 'q6h x4 doses', indication: 'Pain', given: true, givenTime: '11:28' },
    ],
    labsOrdered: [],
    imaging: [],
    specialInstructions: [
      'NPO until fully alert',
      'Remove urinary catheter when ambulatory',
      'Diet advancement as tolerated',
      'Discharge planning for same day discharge',
    ],
    equipmentNeeded: ['Portable oxygen', 'Monitor'],
    airwayStatus: 'Extubated',
    oxygenSupport: 'Room air',
    ivAccess: ['18G left forearm'],
    alerts: [],
  },
  {
    id: 'TRN-003',
    patientName: 'Mohammed Khalid',
    mrn: '11223344',
    age: 72,
    procedure: 'Coronary Artery Bypass Graft (CABG)',
    surgeon: 'Dr. Ali Abdullah',
    anesthesiologist: 'Dr. Layla Omar',
    scrubNurse: 'Nurse Khalid',
    roomNumber: 'OR-1',
    status: 'preparing',
    destination: 'ICU',
    procedureEndTime: '11:15',
    givingProvider: 'Dr. Layla Omar',
    receivingProvider: 'Dr. Hassan (ICU)',
    transportTeam: ['ICU RN', 'Respiratory Therapist'],
    vitals: {
      hr: 85,
      bp: '105/62',
      spo2: 96,
      rr: 12,
      temp: 36.2,
      pain: 0,
      consciousness: 'Sedated, intubated',
    },
    handoffItems: JSON.parse(JSON.stringify(handoffTemplate)),
    complications: ['Prolonged CPB time (185 min)', 'Difficulty weaning from bypass', 'Required high-dose inotropic support'],
    allergies: ['Latex - Anaphylaxis'],
    bloodLoss: 950,
    fluidsGiven: 3600,
    urineOutput: 800,
    outputDevices: [
      { id: 'd1', type: 'chest-tube', location: 'Left pleural', output: 120, character: 'Serosanguinous' },
      { id: 'd2', type: 'chest-tube', location: 'Mediastinal #1', output: 85, character: 'Serosanguinous' },
      { id: 'd3', type: 'chest-tube', location: 'Mediastinal #2', output: 75, character: 'Serosanguinous' },
      { id: 'd4', type: 'catheter', location: 'Urinary catheter', output: 800, character: 'Clear yellow' },
    ],
    medications: [
      { id: 'm1', name: 'Norepinephrine', dose: '0.15mcg/kg/min', route: 'IV infusion', frequency: 'Continuous', indication: 'Vasopressor', given: true, givenTime: '07:30' },
      { id: 'm2', name: 'Epinephrine', dose: '0.05mcg/kg/min', route: 'IV infusion', frequency: 'Continuous', indication: 'Inotrope', given: true, givenTime: '09:45' },
      { id: 'm3', name: 'Propofol', dose: '50mcg/kg/min', route: 'IV infusion', frequency: 'Continuous', indication: 'Sedation', given: true, givenTime: '11:00' },
      { id: 'm4', name: 'Fentanyl', dose: '1mcg/kg/hr', route: 'IV infusion', frequency: 'Continuous', indication: 'Analgesia', given: true, givenTime: '11:00' },
      { id: 'm5', name: 'Tranexamic Acid', dose: '1g', route: 'IV', frequency: 'Intraop', indication: 'Antifibrinolytic', given: true, givenTime: '08:00' },
    ],
    labsOrdered: ['ABG', 'CBC', 'BMP', 'Cardiac enzymes', 'Coagulation panel'],
    imaging: ['CXR portable'],
    specialInstructions: [
      'Maintain MAP >65 mmHg',
      'Wean inotropes as tolerated',
      'Monitor chest tube output closely',
      'Repeat ABG in 1 hour',
      'TEE showed improved LV function post-revascularization',
      'Triple vessel CABG: LIMA-LAD, SVG-RCA, SVG-OM',
      'Pacing wires in place - epicardial',
    ],
    equipmentNeeded: ['Transport ventilator', 'Portable monitor', 'Infusion pumps x4', 'Oxygen', 'Suction', 'Emergency medications'],
    airwayStatus: 'Intubated',
    oxygenSupport: 'Ventilator: FiO2 60%, PEEP 8, TV 550, RR 12',
    ivAccess: ['Arterial line right radial', 'Central line right IJ (triple lumen)', '18G left forearm'],
    alerts: ['Requires ICU-level monitoring', 'High-dose vasopressor/inotrope support', 'Watch for arrhythmias'],
  },
];

export default function ORPostOpTransfer() {
  const [transfers, setTransfers] = useState<Transfer[]>(sampleTransfers);
  const [selectedTransfer, setSelectedTransfer] = useState<string | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>('handoff');

  const selected = transfers.find(t => t.id === selectedTransfer);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'preparing': return { bg: 'bg-blue-50', border: 'border-blue-200', badge: 'bg-blue-500' };
      case 'handoff': return { bg: 'bg-purple-50', border: 'border-purple-200', badge: 'bg-purple-500' };
      case 'in-transit': return { bg: 'bg-amber-50', border: 'border-amber-200', badge: 'bg-amber-500' };
      case 'arrived': return { bg: 'bg-teal-50', border: 'border-teal-200', badge: 'bg-teal-500' };
      case 'complete': return { bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-green-500' };
      default: return { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500' };
    }
  };

  const getDestinationColor = (destination: string) => {
    switch (destination) {
      case 'PACU': return 'bg-teal-100 text-teal-700 border-teal-200';
      case 'ICU': return 'bg-red-100 text-red-700 border-red-200';
      case 'Ward': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'HDU': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const toggleHandoffItem = (transferId: string, itemId: string) => {
    setTransfers(prev =>
      prev.map(t =>
        t.id === transferId
          ? {
              ...t,
              handoffItems: t.handoffItems.map(item =>
                item.id === itemId
                  ? {
                      ...item,
                      status: item.status === 'completed' ? 'pending' : 'completed',
                      verifiedBy: item.status === 'completed' ? undefined : 'Current User',
                      timestamp: item.status === 'completed' ? undefined : new Date().toLocaleTimeString(),
                    }
                  : item
              ),
            }
          : t
      )
    );
  };

  const categories = selected ? Array.from(new Set(selected.handoffItems.map(item => item.category))) : [];

  const getCategoryProgress = (category: string) => {
    if (!selected) return 0;
    const categoryItems = selected.handoffItems.filter(item => item.category === category);
    const completed = categoryItems.filter(item => item.status === 'completed').length;
    return categoryItems.length > 0 ? Math.round((completed / categoryItems.length) * 100) : 0;
  };

  const totalProgress = selected
    ? Math.round((selected.handoffItems.filter(item => item.status === 'completed').length / selected.handoffItems.length) * 100)
    : 0;

  const preparingCount = transfers.filter(t => t.status === 'preparing').length;
  const handoffCount = transfers.filter(t => t.status === 'handoff').length;
  const transitCount = transfers.filter(t => t.status === 'in-transit').length;
  const completeCount = transfers.filter(t => t.status === 'complete').length;

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Post-Op Patient Transfer</h1>
                <p className="text-sm text-gray-500">Safe handoff & patient transport coordination</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <Printer className="w-4 h-4" />
                Print Handoff
              </button>
              <button className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <Bot className="w-4 h-4" />
                AI Handoff Assistant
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
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Preparing</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{preparingCount}</span>
            </div>
            <p className="text-xs text-gray-500">Getting ready</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-700">Handoff</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{handoffCount}</span>
            </div>
            <p className="text-xs text-gray-500">Information transfer</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <ArrowRight className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">In Transit</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{transitCount}</span>
            </div>
            <p className="text-xs text-gray-500">Moving patient</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">Complete</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{completeCount}</span>
            </div>
            <p className="text-xs text-gray-500">Transfer done</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">Active Transfers</h2>

            {transfers.map((transfer) => {
              const statusColors = getStatusColor(transfer.status);
              const handoffProgress = Math.round(
                (transfer.handoffItems.filter(item => item.status === 'completed').length / transfer.handoffItems.length) * 100
              );

              return (
                <div
                  key={transfer.id}
                  className={`border rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden cursor-pointer ${
                    selectedTransfer === transfer.id
                      ? 'border-purple-500 bg-purple-50'
                      : `${statusColors.border} bg-white`
                  }`}
                  onClick={() => setSelectedTransfer(transfer.id)}
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-gray-400">{transfer.id}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${statusColors.badge}`}>
                            {transfer.status.toUpperCase().replace('-', ' ')}
                          </span>
                          <span className="px-2 py-0.5 bg-purple-100 text-purple-700 border border-purple-200 rounded-full text-xs font-bold">
                            {transfer.roomNumber}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${getDestinationColor(transfer.destination)}`}>
                            → {transfer.destination}
                          </span>
                          {transfer.complications.length > 0 && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 border border-red-200 rounded-full text-xs font-bold flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              COMPLICATIONS
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{transfer.patientName}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span>{transfer.age}yo</span>
                          <span>MRN: {transfer.mrn}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            End: {transfer.procedureEndTime}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-purple-600">{handoffProgress}%</div>
                        <div className="text-xs text-gray-600">Handoff</div>
                      </div>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3">
                      <p className="text-xs text-gray-600 mb-1">Procedure</p>
                      <p className="text-sm font-semibold text-gray-900">{transfer.procedure}</p>
                      <div className="flex items-center justify-between text-xs text-gray-600 mt-1">
                        <span>Surgeon: {transfer.surgeon}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      <div className="bg-red-50 border border-red-200 rounded-lg p-2">
                        <div className="flex items-center gap-1 mb-1">
                          <Heart className="w-3 h-3 text-red-600" />
                          <p className="text-xs text-gray-600">HR</p>
                        </div>
                        <p className="text-sm font-bold text-gray-900">{transfer.vitals.hr} bpm</p>
                      </div>
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-2">
                        <div className="flex items-center gap-1 mb-1">
                          <Activity className="w-3 h-3 text-blue-600" />
                          <p className="text-xs text-gray-600">BP</p>
                        </div>
                        <p className="text-sm font-bold text-gray-900">{transfer.vitals.bp}</p>
                      </div>
                      <div className="bg-teal-50 border border-teal-200 rounded-lg p-2">
                        <div className="flex items-center gap-1 mb-1">
                          <Wind className="w-3 h-3 text-teal-600" />
                          <p className="text-xs text-gray-600">SpO2</p>
                        </div>
                        <p className="text-sm font-bold text-gray-900">{transfer.vitals.spo2}%</p>
                      </div>
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-2">
                        <div className="flex items-center gap-1 mb-1">
                          <AlertCircle className="w-3 h-3 text-amber-600" />
                          <p className="text-xs text-gray-600">Pain</p>
                        </div>
                        <p className="text-sm font-bold text-gray-900">{transfer.vitals.pain}/10</p>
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

                  {selected.complications.length > 0 && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-5 h-5 text-red-600" />
                        <span className="text-sm font-bold text-red-900">Intraoperative Complications</span>
                      </div>
                      {selected.complications.map((comp, idx) => (
                        <p key={idx} className="text-xs text-red-700 mb-1">• {comp}</p>
                      ))}
                    </div>
                  )}

                  {selected.alerts.length > 0 && (
                    <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Bell className="w-5 h-5 text-amber-600" />
                        <span className="text-sm font-bold text-amber-900">Special Alerts</span>
                      </div>
                      {selected.alerts.map((alert, idx) => (
                        <p key={idx} className="text-xs text-amber-700 mb-1">• {alert}</p>
                      ))}
                    </div>
                  )}

                  <div className="mb-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-purple-900">Handoff Progress</span>
                      <div className="text-2xl font-bold text-purple-900">{totalProgress}%</div>
                    </div>
                    <div className="w-full bg-purple-200 rounded-full h-2">
                      <div
                        className="bg-purple-600 h-2 rounded-full transition-all"
                        style={{ width: `${totalProgress}%` }}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Transfer Team</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-600">Giving:</span>
                        <span className="font-semibold text-gray-900">{selected.givingProvider}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-600">Receiving:</span>
                        <span className="font-semibold text-gray-900">{selected.receivingProvider}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-600">Destination:</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-bold border ${getDestinationColor(selected.destination)}`}>
                          {selected.destination}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Current Vitals</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between p-2 bg-red-50 rounded">
                        <span className="text-gray-600">Heart Rate:</span>
                        <span className="font-bold text-gray-900">{selected.vitals.hr} bpm</span>
                      </div>
                      <div className="flex justify-between p-2 bg-blue-50 rounded">
                        <span className="text-gray-600">Blood Pressure:</span>
                        <span className="font-bold text-gray-900">{selected.vitals.bp} mmHg</span>
                      </div>
                      <div className="flex justify-between p-2 bg-teal-50 rounded">
                        <span className="text-gray-600">SpO2:</span>
                        <span className="font-bold text-gray-900">{selected.vitals.spo2}%</span>
                      </div>
                      <div className="flex justify-between p-2 bg-green-50 rounded">
                        <span className="text-gray-600">Respiratory Rate:</span>
                        <span className="font-bold text-gray-900">{selected.vitals.rr} /min</span>
                      </div>
                      <div className="flex justify-between p-2 bg-orange-50 rounded">
                        <span className="text-gray-600">Temperature:</span>
                        <span className="font-bold text-gray-900">{selected.vitals.temp}°C</span>
                      </div>
                      <div className="flex justify-between p-2 bg-amber-50 rounded">
                        <span className="text-gray-600">Pain Score:</span>
                        <span className="font-bold text-gray-900">{selected.vitals.pain}/10</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Airway & Oxygen</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-600">Airway:</span>
                        <span className="font-semibold text-gray-900">{selected.airwayStatus}</span>
                      </div>
                      <div className="p-2 bg-teal-50 border border-teal-200 rounded">
                        <span className="text-gray-600">O2 Support: </span>
                        <span className="font-semibold text-gray-900">{selected.oxygenSupport}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                        <div className="w-7 h-7 bg-purple-500 rounded-lg flex items-center justify-center">
                          <User className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-xs">Team</span>
                      </div>
                      <button className="w-full px-3 py-2 rounded-lg text-xs font-semibold bg-purple-500 hover:bg-purple-600 text-white transition-colors flex items-center justify-center gap-1">
                        <Phone className="w-3 h-3" />
                        Call Receiving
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
                        <div className="text-xs font-semibold text-purple-600">Handoff AI</div>
                        <div className="text-xs text-gray-600">Checklist</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="border-b border-gray-200">
                    <button
                      onClick={() => setExpandedSection(expandedSection === 'handoff' ? null : 'handoff')}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-900">Handoff Checklist</span>
                        <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">
                          {selected.handoffItems.filter(i => i.status === 'completed').length}/{selected.handoffItems.length}
                        </span>
                      </div>
                      {expandedSection === 'handoff' ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </button>

                    {expandedSection === 'handoff' && (
                      <div className="max-h-96 overflow-y-auto">
                        {categories.map((category) => {
                          const categoryItems = selected.handoffItems.filter(item => item.category === category);
                          const progress = getCategoryProgress(category);

                          return (
                            <div key={category} className="border-b border-gray-200 last:border-b-0">
                              <div className="px-4 py-2 bg-gray-50 flex items-center justify-between">
                                <span className="text-xs font-semibold text-gray-700">{category}</span>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs text-gray-600">{progress}%</span>
                                  <div className="w-12 bg-gray-200 rounded-full h-1.5">
                                    <div
                                      className={`h-1.5 rounded-full ${progress === 100 ? 'bg-green-500' : 'bg-purple-500'}`}
                                      style={{ width: `${progress}%` }}
                                    />
                                  </div>
                                </div>
                              </div>
                              <div className="px-4 py-2 space-y-1">
                                {categoryItems.map((item) => (
                                  <div key={item.id} className="flex items-start gap-2 py-1">
                                    <button
                                      onClick={() => toggleHandoffItem(selected.id, item.id)}
                                      className="mt-0.5"
                                    >
                                      {item.status === 'completed' ? (
                                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                                      ) : (
                                        <XCircle className="w-4 h-4 text-gray-400" />
                                      )}
                                    </button>
                                    <div className="flex-1">
                                      <p className={`text-xs ${item.status === 'completed' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                                        {item.item}
                                      </p>
                                      {item.critical && item.status !== 'completed' && (
                                        <span className="text-xs text-red-600 font-bold">CRITICAL</span>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="border-b border-gray-200">
                    <button
                      onClick={() => setExpandedSection(expandedSection === 'devices' ? null : 'devices')}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-900">Drains & Lines</span>
                        <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">
                          {selected.outputDevices.length}
                        </span>
                      </div>
                      {expandedSection === 'devices' ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </button>

                    {expandedSection === 'devices' && (
                      <div className="p-4 space-y-2">
                        {selected.outputDevices.map((device) => (
                          <div key={device.id} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-semibold text-gray-900 capitalize">
                                {device.type.replace('-', ' ')}
                              </span>
                              <span className="text-sm font-bold text-blue-700">{device.output} mL</span>
                            </div>
                            <p className="text-xs text-gray-700">{device.location}</p>
                            <p className="text-xs text-gray-600">Character: {device.character}</p>
                          </div>
                        ))}

                        <div className="pt-2 border-t border-blue-200">
                          <h4 className="text-xs font-semibold text-gray-900 mb-2">IV Access</h4>
                          {selected.ivAccess.map((access, idx) => (
                            <div key={idx} className="p-2 bg-white border border-blue-200 rounded text-xs mb-1">
                              {access}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="border-b border-gray-200">
                    <button
                      onClick={() => setExpandedSection(expandedSection === 'meds' ? null : 'meds')}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-900">Medications</span>
                        <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">
                          {selected.medications.length}
                        </span>
                      </div>
                      {expandedSection === 'meds' ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </button>

                    {expandedSection === 'meds' && (
                      <div className="p-4 space-y-2">
                        {selected.medications.map((med) => (
                          <div
                            key={med.id}
                            className={`p-3 rounded-lg border ${
                              med.given ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'
                            }`}
                          >
                            <div className="flex items-start justify-between mb-1">
                              <div>
                                <p className="text-sm font-semibold text-gray-900">{med.name}</p>
                                <p className="text-xs text-gray-600">{med.indication}</p>
                              </div>
                              {med.given ? (
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                              ) : (
                                <Clock className="w-4 h-4 text-amber-600" />
                              )}
                            </div>
                            <div className="flex items-center justify-between text-xs text-gray-600">
                              <span className="font-semibold">{med.dose} {med.route}</span>
                              <span>{med.frequency}</span>
                            </div>
                            {med.given && med.givenTime && (
                              <p className="text-xs text-gray-600 mt-1">Given at {med.givenTime}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="border-b border-gray-200">
                    <button
                      onClick={() => setExpandedSection(expandedSection === 'instructions' ? null : 'instructions')}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-900">Special Instructions</span>
                        <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">
                          {selected.specialInstructions.length}
                        </span>
                      </div>
                      {expandedSection === 'instructions' ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </button>

                    {expandedSection === 'instructions' && (
                      <div className="p-4">
                        <div className="space-y-2">
                          {selected.specialInstructions.map((instruction, idx) => (
                            <div key={idx} className="flex items-start gap-2 p-2 bg-purple-50 border border-purple-200 rounded-lg">
                              <Shield className="w-4 h-4 text-purple-600 mt-0.5" />
                              <p className="text-xs text-gray-900">{instruction}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <UserCheck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Select a transfer to manage handoff</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
