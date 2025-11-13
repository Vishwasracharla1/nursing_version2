import React, { useState } from 'react';
import {
  FileText,
  Clock,
  User,
  Bot,
  CheckCircle2,
  Activity,
  Scissors,
  Droplets,
  AlertTriangle,
  Camera,
  Mic,
  ChevronDown,
  ChevronUp,
  Plus,
  Edit3,
  Save,
  Eye,
  Printer,
  MessageSquare,
} from 'lucide-react';

interface SurgicalEvent {
  id: string;
  timestamp: string;
  type: 'incision' | 'dissection' | 'resection' | 'anastomosis' | 'closure' | 'complication' | 'finding' | 'other';
  description: string;
  details?: string;
  documentedBy: string;
  critical: boolean;
}

interface Finding {
  id: string;
  category: string;
  finding: string;
  severity: 'normal' | 'abnormal' | 'critical';
  action: string;
  timestamp: string;
}

interface Specimen {
  id: string;
  name: string;
  type: string;
  container: string;
  sent_to: string;
  timestamp: string;
}

interface IntraOpCase {
  id: string;
  patientName: string;
  mrn: string;
  procedure: string;
  surgeon: string;
  assistant: string;
  scrubNurse: string;
  circulatingNurse: string;
  anesthesiologist: string;
  roomNumber: string;
  status: 'pre-op' | 'incision' | 'dissection' | 'critical-step' | 'closing' | 'complete';
  startTime: string;
  incisionTime?: string;
  closureTime?: string;
  endTime?: string;
  elapsedTime: number;
  events: SurgicalEvent[];
  findings: Finding[];
  specimens: Specimen[];
  bloodLoss: number;
  fluids: {
    crystalloid: number;
    colloid: number;
    blood: number;
  };
  complications: string[];
  implants: string[];
  drains: string[];
  notes: string;
}

const sampleCases: IntraOpCase[] = [
  {
    id: 'IOP-001',
    patientName: 'Ahmed Al-Mansouri',
    mrn: '12345678',
    procedure: 'Right Total Knee Arthroplasty',
    surgeon: 'Dr. Mohammed Ali',
    assistant: 'Dr. Sarah',
    scrubNurse: 'Nurse Ali',
    circulatingNurse: 'Nurse Fatima',
    anesthesiologist: 'Dr. Fatima Hassan',
    roomNumber: 'OR-3',
    status: 'critical-step',
    startTime: '08:00',
    incisionTime: '08:25',
    elapsedTime: 145,
    events: [
      {
        id: 'ev1',
        timestamp: '08:25',
        type: 'incision',
        description: 'Midline incision over right knee',
        details: 'Anterior approach, medial parapatellar arthrotomy',
        documentedBy: 'Dr. Mohammed Ali',
        critical: true,
      },
      {
        id: 'ev2',
        timestamp: '08:45',
        type: 'resection',
        description: 'Distal femoral cut completed',
        details: '6mm resection with intramedullary guide',
        documentedBy: 'Dr. Mohammed Ali',
        critical: true,
      },
      {
        id: 'ev3',
        timestamp: '09:05',
        type: 'resection',
        description: 'Proximal tibial cut completed',
        details: '8mm resection perpendicular to mechanical axis',
        documentedBy: 'Dr. Mohammed Ali',
        critical: true,
      },
      {
        id: 'ev4',
        timestamp: '09:30',
        type: 'finding',
        description: 'Trial components placed',
        details: 'Size 4 femoral, size 3 tibial, 10mm polyethylene',
        documentedBy: 'Dr. Mohammed Ali',
        critical: false,
      },
    ],
    findings: [
      {
        id: 'f1',
        category: 'Pathology',
        finding: 'Severe osteoarthritis with bone-on-bone wear',
        severity: 'abnormal',
        action: 'Proceeding with total knee replacement',
        timestamp: '08:30',
      },
      {
        id: 'f2',
        category: 'Anatomical',
        finding: 'Intact collateral ligaments',
        severity: 'normal',
        action: 'Standard implants appropriate',
        timestamp: '08:35',
      },
    ],
    specimens: [],
    bloodLoss: 250,
    fluids: {
      crystalloid: 1200,
      colloid: 0,
      blood: 0,
    },
    complications: [],
    implants: ['Knee prosthesis - pending final sizing'],
    drains: ['Intra-articular drain planned'],
    notes: 'Procedure progressing as planned. Excellent bone quality noted.',
  },
  {
    id: 'IOP-002',
    patientName: 'Fatima Hassan',
    mrn: '87654321',
    procedure: 'Laparoscopic Cholecystectomy',
    surgeon: 'Dr. Sarah Khan',
    assistant: 'Dr. Ahmed',
    scrubNurse: 'Nurse Omar',
    circulatingNurse: 'Nurse Layla',
    anesthesiologist: 'Dr. Ahmed Rashid',
    roomNumber: 'OR-2',
    status: 'closing',
    startTime: '10:00',
    incisionTime: '10:15',
    closureTime: '11:20',
    elapsedTime: 95,
    events: [
      {
        id: 'ev1',
        timestamp: '10:15',
        type: 'incision',
        description: 'Port placement completed',
        details: '4 ports: umbilical (camera), epigastric, RUQ x2',
        documentedBy: 'Dr. Sarah Khan',
        critical: true,
      },
      {
        id: 'ev2',
        timestamp: '10:25',
        type: 'dissection',
        description: 'Calot\'s triangle dissected',
        details: 'Critical view of safety achieved',
        documentedBy: 'Dr. Sarah Khan',
        critical: true,
      },
      {
        id: 'ev3',
        timestamp: '10:40',
        type: 'resection',
        description: 'Cystic artery clipped and divided',
        details: '2 clips proximally, 1 distally',
        documentedBy: 'Dr. Sarah Khan',
        critical: true,
      },
      {
        id: 'ev4',
        timestamp: '10:45',
        type: 'resection',
        description: 'Cystic duct clipped and divided',
        details: '2 clips proximally, 1 distally',
        documentedBy: 'Dr. Sarah Khan',
        critical: true,
      },
      {
        id: 'ev5',
        timestamp: '11:00',
        type: 'resection',
        description: 'Gallbladder dissected from liver bed',
        details: 'Hemostasis achieved with electrocautery',
        documentedBy: 'Dr. Sarah Khan',
        critical: false,
      },
      {
        id: 'ev6',
        timestamp: '11:20',
        type: 'closure',
        description: 'Port sites being closed',
        details: 'Fascial closure at umbilical port',
        documentedBy: 'Dr. Sarah Khan',
        critical: false,
      },
    ],
    findings: [
      {
        id: 'f1',
        category: 'Pathology',
        finding: 'Chronic cholecystitis with multiple gallstones',
        severity: 'abnormal',
        action: 'Gallbladder removed',
        timestamp: '10:20',
      },
      {
        id: 'f2',
        category: 'Anatomical',
        finding: 'No adhesions, normal anatomy',
        severity: 'normal',
        action: 'Straightforward dissection',
        timestamp: '10:25',
      },
    ],
    specimens: [
      {
        id: 's1',
        name: 'Gallbladder',
        type: 'Tissue',
        container: 'Formalin',
        sent_to: 'Pathology',
        timestamp: '11:10',
      },
    ],
    bloodLoss: 50,
    fluids: {
      crystalloid: 800,
      colloid: 0,
      blood: 0,
    },
    complications: [],
    implants: [],
    drains: [],
    notes: 'Uncomplicated laparoscopic cholecystectomy. Critical view of safety confirmed.',
  },
  {
    id: 'IOP-003',
    patientName: 'Mohammed Khalid',
    mrn: '11223344',
    procedure: 'Coronary Artery Bypass Graft (CABG)',
    surgeon: 'Dr. Ali Abdullah',
    assistant: 'Dr. Omar Hassan',
    scrubNurse: 'Nurse Khalid',
    circulatingNurse: 'Nurse Zainab',
    anesthesiologist: 'Dr. Layla Omar',
    roomNumber: 'OR-1',
    status: 'critical-step',
    startTime: '07:00',
    incisionTime: '07:30',
    elapsedTime: 280,
    events: [
      {
        id: 'ev1',
        timestamp: '07:30',
        type: 'incision',
        description: 'Median sternotomy performed',
        details: 'Sternal saw used, pericardium opened',
        documentedBy: 'Dr. Ali Abdullah',
        critical: true,
      },
      {
        id: 'ev2',
        timestamp: '08:00',
        type: 'dissection',
        description: 'LIMA harvested',
        details: 'Left internal mammary artery harvested to LAD',
        documentedBy: 'Dr. Ali Abdullah',
        critical: true,
      },
      {
        id: 'ev3',
        timestamp: '08:30',
        type: 'dissection',
        description: 'Saphenous vein graft harvested',
        details: 'Left leg, adequate length and quality',
        documentedBy: 'Dr. Omar Hassan',
        critical: false,
      },
      {
        id: 'ev4',
        timestamp: '09:15',
        type: 'other',
        description: 'Cardiopulmonary bypass initiated',
        details: 'Aortic and venous cannulation completed',
        documentedBy: 'Dr. Ali Abdullah',
        critical: true,
      },
      {
        id: 'ev5',
        timestamp: '09:45',
        type: 'anastomosis',
        description: 'LIMA to LAD anastomosis',
        details: '8-0 Prolene running suture',
        documentedBy: 'Dr. Ali Abdullah',
        critical: true,
      },
      {
        id: 'ev6',
        timestamp: '10:30',
        type: 'anastomosis',
        description: 'SVG to RCA anastomosis',
        details: 'Proximal and distal anastomoses completed',
        documentedBy: 'Dr. Ali Abdullah',
        critical: true,
      },
      {
        id: 'ev7',
        timestamp: '11:00',
        type: 'complication',
        description: 'Difficulty weaning from bypass',
        details: 'Inotropic support initiated, TEE shows improved function',
        documentedBy: 'Dr. Ali Abdullah',
        critical: true,
      },
    ],
    findings: [
      {
        id: 'f1',
        category: 'Cardiac',
        finding: 'Severe triple vessel coronary disease',
        severity: 'critical',
        action: 'Three vessel CABG performed',
        timestamp: '07:45',
      },
      {
        id: 'f2',
        category: 'Cardiac',
        finding: 'Moderate LV dysfunction',
        severity: 'abnormal',
        action: 'Extended bypass time for myocardial recovery',
        timestamp: '09:20',
      },
    ],
    specimens: [],
    bloodLoss: 850,
    fluids: {
      crystalloid: 2500,
      colloid: 500,
      blood: 600,
    },
    complications: ['Prolonged CPB time', 'Required inotropic support'],
    implants: [],
    drains: ['Mediastinal chest tubes x2', 'Pleural chest tube'],
    notes: 'Complex CABG with difficulty weaning from bypass. Currently on inotropic support. Monitoring closely.',
  },
];

export default function ORIntraOpDocumentation() {
  const [cases, setCases] = useState<IntraOpCase[]>(sampleCases);
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>('events');
  const [isEditing, setIsEditing] = useState(false);
  const [newNote, setNewNote] = useState('');

  const selected = cases.find(c => c.id === selectedCase);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pre-op': return { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500' };
      case 'incision': return { bg: 'bg-blue-50', border: 'border-blue-200', badge: 'bg-blue-500' };
      case 'dissection': return { bg: 'bg-purple-50', border: 'border-purple-200', badge: 'bg-purple-500' };
      case 'critical-step': return { bg: 'bg-amber-50', border: 'border-amber-200', badge: 'bg-amber-500' };
      case 'closing': return { bg: 'bg-teal-50', border: 'border-teal-200', badge: 'bg-teal-500' };
      case 'complete': return { bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-green-500' };
      default: return { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500' };
    }
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'incision': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'dissection': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'resection': return 'bg-red-100 text-red-700 border-red-200';
      case 'anastomosis': return 'bg-green-100 text-green-700 border-green-200';
      case 'closure': return 'bg-teal-100 text-teal-700 border-teal-200';
      case 'complication': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'finding': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${mins}m`;
  };

  const preOpCount = cases.filter(c => c.status === 'pre-op').length;
  const activeCount = cases.filter(c => ['incision', 'dissection', 'critical-step'].includes(c.status)).length;
  const closingCount = cases.filter(c => c.status === 'closing').length;
  const completeCount = cases.filter(c => c.status === 'complete').length;

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Intra-Operative Documentation</h1>
                <p className="text-sm text-gray-500">Real-time surgical events, findings & notes</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <Mic className="w-4 h-4" />
                Voice Dictation
              </button>
              <button className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <Bot className="w-4 h-4" />
                AI Documentation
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
                <span className="text-sm font-medium text-gray-700">Pre-Op</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{preOpCount}</span>
            </div>
            <p className="text-xs text-gray-500">Not yet started</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Scissors className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-700">Active</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{activeCount}</span>
            </div>
            <p className="text-xs text-gray-500">Surgery in progress</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-medium text-gray-700">Closing</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{closingCount}</span>
            </div>
            <p className="text-xs text-gray-500">Wound closure</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">Complete</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{completeCount}</span>
            </div>
            <p className="text-xs text-gray-500">Documentation done</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">Active Procedures</h2>

            {cases.map((procedureCase) => {
              const statusColors = getStatusColor(procedureCase.status);
              const criticalEvents = procedureCase.events.filter(e => e.critical).length;

              return (
                <div
                  key={procedureCase.id}
                  className={`border rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden cursor-pointer ${
                    selectedCase === procedureCase.id
                      ? 'border-purple-500 bg-purple-50'
                      : `${statusColors.border} bg-white`
                  }`}
                  onClick={() => setSelectedCase(procedureCase.id)}
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-gray-400">{procedureCase.id}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${statusColors.badge}`}>
                            {procedureCase.status.toUpperCase().replace('-', ' ')}
                          </span>
                          <span className="px-2 py-0.5 bg-purple-100 text-purple-700 border border-purple-200 rounded-full text-xs font-bold">
                            {procedureCase.roomNumber}
                          </span>
                          {procedureCase.complications.length > 0 && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 border border-red-200 rounded-full text-xs font-bold flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              COMPLICATIONS
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{procedureCase.patientName}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span>MRN: {procedureCase.mrn}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatTime(procedureCase.elapsedTime)}
                          </span>
                          <span>{procedureCase.events.length} events</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3">
                      <p className="text-xs text-gray-600 mb-1">Procedure</p>
                      <p className="text-sm font-semibold text-gray-900">{procedureCase.procedure}</p>
                      <p className="text-xs text-gray-600 mt-1">Surgeon: {procedureCase.surgeon}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-2">
                        <p className="text-xs text-gray-600">Blood Loss</p>
                        <p className="text-sm font-bold text-gray-900">{procedureCase.bloodLoss} mL</p>
                      </div>
                      <div className="bg-purple-50 border border-purple-200 rounded-lg p-2">
                        <p className="text-xs text-gray-600">Events</p>
                        <p className="text-sm font-bold text-gray-900">{procedureCase.events.length}</p>
                      </div>
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-2">
                        <p className="text-xs text-gray-600">Findings</p>
                        <p className="text-sm font-bold text-gray-900">{procedureCase.findings.length}</p>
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
                        <span className="text-sm font-bold text-red-900">Complications Noted</span>
                      </div>
                      {selected.complications.map((comp, idx) => (
                        <p key={idx} className="text-xs text-red-700 mb-1">• {comp}</p>
                      ))}
                    </div>
                  )}

                  <div className="mb-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-purple-900">Procedure Time</span>
                      <div className="text-2xl font-bold text-purple-900">{formatTime(selected.elapsedTime)}</div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-purple-700">
                      <span>Started: {selected.startTime}</span>
                      {selected.incisionTime && <span>Incision: {selected.incisionTime}</span>}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Surgical Team</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-600">Surgeon:</span>
                        <span className="font-semibold text-gray-900">{selected.surgeon}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-600">Assistant:</span>
                        <span className="font-semibold text-gray-900">{selected.assistant}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-600">Scrub:</span>
                        <span className="font-semibold text-gray-900">{selected.scrubNurse}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-600">Circulating:</span>
                        <span className="font-semibold text-gray-900">{selected.circulatingNurse}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Clinical Data</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between p-2 bg-red-50 rounded">
                        <span className="text-gray-600">Blood Loss:</span>
                        <span className="font-bold text-gray-900">{selected.bloodLoss} mL</span>
                      </div>
                      <div className="flex justify-between p-2 bg-blue-50 rounded">
                        <span className="text-gray-600">Crystalloid:</span>
                        <span className="font-bold text-gray-900">{selected.fluids.crystalloid} mL</span>
                      </div>
                      {selected.fluids.blood > 0 && (
                        <div className="flex justify-between p-2 bg-red-50 rounded">
                          <span className="text-gray-600">Blood Products:</span>
                          <span className="font-bold text-gray-900">{selected.fluids.blood} mL</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {selected.implants.length > 0 && (
                    <div className="mb-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-2">Implants</h3>
                      <div className="space-y-1">
                        {selected.implants.map((implant, idx) => (
                          <div key={idx} className="p-2 bg-purple-50 border border-purple-200 rounded text-xs">
                            {implant}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selected.drains.length > 0 && (
                    <div className="mb-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-2">Drains</h3>
                      <div className="space-y-1">
                        {selected.drains.map((drain, idx) => (
                          <div key={idx} className="p-2 bg-blue-50 border border-blue-200 rounded text-xs">
                            {drain}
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
                        <span className="text-xs">Surgeon</span>
                      </div>
                      <button className="w-full px-3 py-2 rounded-lg text-xs font-semibold bg-purple-500 hover:bg-purple-600 text-white transition-colors flex items-center justify-center gap-1">
                        <Edit3 className="w-3 h-3" />
                        Add Note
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
                        <div className="text-xs font-semibold text-purple-600">DocuMed AI</div>
                        <div className="text-xs text-gray-600">Auto-logging</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="border-b border-gray-200">
                    <button
                      onClick={() => setExpandedSection(expandedSection === 'events' ? null : 'events')}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-900">Surgical Events</span>
                        <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">
                          {selected.events.length}
                        </span>
                      </div>
                      {expandedSection === 'events' ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </button>

                    {expandedSection === 'events' && (
                      <div className="p-4 space-y-2 max-h-96 overflow-y-auto">
                        {selected.events.map((event) => (
                          <div key={event.id} className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <span className={`px-2 py-0.5 rounded text-xs font-bold border ${getEventTypeColor(event.type)}`}>
                                  {event.type.toUpperCase()}
                                </span>
                                {event.critical && (
                                  <span className="px-1.5 py-0.5 bg-red-100 text-red-700 border border-red-200 rounded text-xs font-bold">
                                    CRITICAL
                                  </span>
                                )}
                              </div>
                              <span className="text-xs text-gray-600">{event.timestamp}</span>
                            </div>
                            <p className="text-sm font-semibold text-gray-900 mb-1">{event.description}</p>
                            {event.details && (
                              <p className="text-xs text-gray-600 mb-2">{event.details}</p>
                            )}
                            <p className="text-xs text-gray-500">By: {event.documentedBy}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="border-b border-gray-200">
                    <button
                      onClick={() => setExpandedSection(expandedSection === 'findings' ? null : 'findings')}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-900">Findings</span>
                        <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">
                          {selected.findings.length}
                        </span>
                      </div>
                      {expandedSection === 'findings' ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </button>

                    {expandedSection === 'findings' && (
                      <div className="p-4 space-y-2">
                        {selected.findings.map((finding) => (
                          <div
                            key={finding.id}
                            className={`p-3 rounded-lg border ${
                              finding.severity === 'critical' ? 'bg-red-50 border-red-200' :
                              finding.severity === 'abnormal' ? 'bg-amber-50 border-amber-200' :
                              'bg-green-50 border-green-200'
                            }`}
                          >
                            <div className="flex items-start justify-between mb-1">
                              <span className="text-xs font-bold text-gray-600">{finding.category}</span>
                              <span className="text-xs text-gray-600">{finding.timestamp}</span>
                            </div>
                            <p className="text-sm font-semibold text-gray-900 mb-1">{finding.finding}</p>
                            <p className="text-xs text-gray-700">Action: {finding.action}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {selected.specimens.length > 0 && (
                    <div className="border-b border-gray-200">
                      <button
                        onClick={() => setExpandedSection(expandedSection === 'specimens' ? null : 'specimens')}
                        className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-gray-900">Specimens</span>
                          <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">
                            {selected.specimens.length}
                          </span>
                        </div>
                        {expandedSection === 'specimens' ? (
                          <ChevronUp className="w-4 h-4 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-gray-400" />
                        )}
                      </button>

                      {expandedSection === 'specimens' && (
                        <div className="p-4 space-y-2">
                          {selected.specimens.map((specimen) => (
                            <div key={specimen.id} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                              <p className="text-sm font-semibold text-gray-900 mb-1">{specimen.name}</p>
                              <div className="grid grid-cols-2 gap-2 text-xs">
                                <div>
                                  <span className="text-gray-600">Type: </span>
                                  <span className="font-semibold">{specimen.type}</span>
                                </div>
                                <div>
                                  <span className="text-gray-600">Container: </span>
                                  <span className="font-semibold">{specimen.container}</span>
                                </div>
                                <div>
                                  <span className="text-gray-600">Sent to: </span>
                                  <span className="font-semibold">{specimen.sent_to}</span>
                                </div>
                                <div>
                                  <span className="text-gray-600">Time: </span>
                                  <span className="font-semibold">{specimen.timestamp}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="border-b border-gray-200">
                    <button
                      onClick={() => setExpandedSection(expandedSection === 'notes' ? null : 'notes')}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-sm font-semibold text-gray-900">Operative Notes</span>
                      {expandedSection === 'notes' ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </button>

                    {expandedSection === 'notes' && (
                      <div className="p-4">
                        <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 whitespace-pre-wrap">
                          {selected.notes}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Select a case to view documentation</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
