import React, { useState } from 'react';
import {
  Package,
  CheckCircle2,
  AlertTriangle,
  Clock,
  User,
  Bot,
  QrCode,
  Barcode,
  FileText,
  Shield,
  Search,
  Filter,
  Download,
  Upload,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Calendar,
  Building2,
  Phone,
  Mail,
} from 'lucide-react';

interface Implant {
  id: string;
  patientName: string;
  mrn: string;
  procedure: string;
  surgeon: string;
  roomNumber: string;
  procedureDate: string;
  implantType: string;
  manufacturer: string;
  catalogNumber: string;
  lotNumber: string;
  serialNumber: string;
  expirationDate: string;
  size: string;
  material: string;
  side?: 'Left' | 'Right' | 'Bilateral' | 'N/A';
  status: 'pending-verification' | 'verified' | 'implanted' | 'documented' | 'registry-submitted';
  verifiedBy?: string;
  verifiedAt?: string;
  implantedBy: string;
  implantedAt?: string;
  documentedBy?: string;
  documentedAt?: string;
  registrySubmitted?: boolean;
  registrySubmittedAt?: string;
  udiNumber: string;
  gtin: string;
  fdaApproved: boolean;
  sterile: boolean;
  sterilizationMethod: string;
  vendor: {
    name: string;
    contact: string;
    phone: string;
    email: string;
  };
  cost: number;
  insuranceCovered: boolean;
  complications?: string[];
  notes: string;
}

const sampleImplants: Implant[] = [
  {
    id: 'IMP-001',
    patientName: 'Ahmed Al-Mansouri',
    mrn: '12345678',
    procedure: 'Right Total Knee Arthroplasty',
    surgeon: 'Dr. Mohammed Ali',
    roomNumber: 'OR-3',
    procedureDate: '2025-11-05',
    implantType: 'Total Knee Prosthesis',
    manufacturer: 'Zimmer Biomet',
    catalogNumber: 'NexGen CR-Flex',
    lotNumber: 'ZB2025K4589',
    serialNumber: 'SN789456123',
    expirationDate: '2027-11-01',
    size: 'Size 4 Femoral, Size 3 Tibial, 10mm Poly',
    material: 'Cobalt-Chromium Alloy, UHMWPE',
    side: 'Right',
    status: 'documented',
    verifiedBy: 'Nurse Ali',
    verifiedAt: '08:15',
    implantedBy: 'Dr. Mohammed Ali',
    implantedAt: '10:20',
    documentedBy: 'Nurse Fatima',
    documentedAt: '10:50',
    registrySubmitted: false,
    udiNumber: '(01)00643169007222(11)251101(17)271101(10)ZB2025K4589(21)SN789456123',
    gtin: '00643169007222',
    fdaApproved: true,
    sterile: true,
    sterilizationMethod: 'Ethylene Oxide (EtO)',
    vendor: {
      name: 'MedSupply Partners',
      contact: 'Ahmed Hassan',
      phone: '+971-4-555-0123',
      email: 'ahmed.hassan@medsupply.ae',
    },
    cost: 45000,
    insuranceCovered: true,
    notes: 'Standard primary TKA implant. Excellent bone quality, good fixation achieved.',
  },
  {
    id: 'IMP-002',
    patientName: 'Fatima Al-Rashid',
    mrn: '87654321',
    procedure: 'L4-L5 Spinal Fusion',
    surgeon: 'Dr. Sarah Khan',
    roomNumber: 'OR-1',
    procedureDate: '2025-11-05',
    implantType: 'Pedicle Screw System',
    manufacturer: 'Medtronic',
    catalogNumber: 'CD Horizon Solera',
    lotNumber: 'MDT2025S7788',
    serialNumber: 'SN445566778',
    expirationDate: '2028-06-15',
    size: '6.5mm x 45mm (x4), Rods 5.5mm x 100mm (x2)',
    material: 'Titanium Alloy (Ti-6Al-4V)',
    side: 'N/A',
    status: 'implanted',
    verifiedBy: 'Nurse Omar',
    verifiedAt: '07:30',
    implantedBy: 'Dr. Sarah Khan',
    implantedAt: '09:45',
    udiNumber: '(01)00643169009876(11)280615(17)280615(10)MDT2025S7788(21)SN445566778',
    gtin: '00643169009876',
    fdaApproved: true,
    sterile: true,
    sterilizationMethod: 'Steam Sterilization',
    vendor: {
      name: 'Medtronic UAE',
      contact: 'Layla Ahmed',
      phone: '+971-4-555-0456',
      email: 'layla.ahmed@medtronic.ae',
    },
    cost: 62000,
    insuranceCovered: true,
    notes: 'Posterior lumbar interbody fusion with bilateral pedicle screw fixation.',
  },
  {
    id: 'IMP-003',
    patientName: 'Mohammed Khalid',
    mrn: '11223344',
    procedure: 'Left Total Hip Arthroplasty',
    surgeon: 'Dr. Ali Abdullah',
    roomNumber: 'OR-2',
    procedureDate: '2025-11-05',
    implantType: 'Total Hip Prosthesis (Cementless)',
    manufacturer: 'Stryker',
    catalogNumber: 'Accolade TMZF Stem + Trident PSL Cup',
    lotNumber: 'STR2025H9912',
    serialNumber: 'SN998877665',
    expirationDate: '2027-12-31',
    size: 'Stem 11, Cup 54mm, Head 32mm +3',
    material: 'TMZF Alloy, Titanium, Ceramic',
    side: 'Left',
    status: 'verified',
    verifiedBy: 'Nurse Khalid',
    verifiedAt: '09:15',
    implantedBy: 'Dr. Ali Abdullah',
    udiNumber: '(01)00643169008765(11)271231(17)271231(10)STR2025H9912(21)SN998877665',
    gtin: '00643169008765',
    fdaApproved: true,
    sterile: true,
    sterilizationMethod: 'Low Temperature Plasma',
    vendor: {
      name: 'Stryker Middle East',
      contact: 'Hassan Mahmoud',
      phone: '+971-4-555-0789',
      email: 'hassan.mahmoud@stryker.ae',
    },
    cost: 52000,
    insuranceCovered: true,
    notes: 'Awaiting implantation. All components verified and ready.',
  },
  {
    id: 'IMP-004',
    patientName: 'Aisha Mohammed',
    mrn: '55667788',
    procedure: 'Coronary Artery Stenting',
    surgeon: 'Dr. Hassan Omar',
    roomNumber: 'Cath Lab 1',
    procedureDate: '2025-11-05',
    implantType: 'Drug-Eluting Stent',
    manufacturer: 'Abbott Vascular',
    catalogNumber: 'XIENCE Xpedition',
    lotNumber: 'ABT2025C3344',
    serialNumber: 'SN123123456',
    expirationDate: '2026-08-20',
    size: '3.0mm x 28mm',
    material: 'Cobalt-Chromium with Everolimus coating',
    side: 'N/A',
    status: 'registry-submitted',
    verifiedBy: 'Nurse Zainab',
    verifiedAt: '14:20',
    implantedBy: 'Dr. Hassan Omar',
    implantedAt: '14:45',
    documentedBy: 'Nurse Layla',
    documentedAt: '15:10',
    registrySubmitted: true,
    registrySubmittedAt: '15:15',
    udiNumber: '(01)00643169001234(11)260820(17)260820(10)ABT2025C3344(21)SN123123456',
    gtin: '00643169001234',
    fdaApproved: true,
    sterile: true,
    sterilizationMethod: 'Ethylene Oxide (EtO)',
    vendor: {
      name: 'Abbott Vascular UAE',
      contact: 'Fatima Rashid',
      phone: '+971-4-555-0321',
      email: 'fatima.rashid@abbott.ae',
    },
    cost: 8500,
    insuranceCovered: true,
    notes: 'Single stent to LAD. Excellent angiographic result. Registry submission complete.',
  },
  {
    id: 'IMP-005',
    patientName: 'Omar Hassan',
    mrn: '99887766',
    procedure: 'Right Shoulder Arthroplasty',
    surgeon: 'Dr. Layla Ahmed',
    roomNumber: 'OR-4',
    procedureDate: '2025-11-05',
    implantType: 'Reverse Total Shoulder Prosthesis',
    manufacturer: 'DePuy Synthes',
    catalogNumber: 'Delta Xtend',
    lotNumber: 'DPS2025S5566',
    serialNumber: 'SN556677889',
    expirationDate: '2028-03-15',
    size: 'Glenosphere 42mm, Stem 10mm',
    material: 'Titanium Alloy, UHMWPE',
    side: 'Right',
    status: 'pending-verification',
    implantedBy: 'Dr. Layla Ahmed',
    udiNumber: '(01)00643169002468(11)280315(17)280315(10)DPS2025S5566(21)SN556677889',
    gtin: '00643169002468',
    fdaApproved: true,
    sterile: true,
    sterilizationMethod: 'Gamma Radiation',
    vendor: {
      name: 'DePuy Synthes UAE',
      contact: 'Ahmed Ali',
      phone: '+971-4-555-0654',
      email: 'ahmed.ali@depuysynthes.ae',
    },
    cost: 48000,
    insuranceCovered: true,
    complications: ['Package seal appeared compromised - vendor notified'],
    notes: 'HOLD: Awaiting verification from vendor regarding sterility. Backup implant on standby.',
  },
];

export default function ORImplantTracker() {
  const [implants, setImplants] = useState<Implant[]>(sampleImplants);
  const [selectedImplant, setSelectedImplant] = useState<string | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>('details');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const selected = implants.find(i => i.id === selectedImplant);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending-verification': return { bg: 'bg-amber-50', border: 'border-amber-200', badge: 'bg-amber-500', text: 'text-amber-700' };
      case 'verified': return { bg: 'bg-blue-50', border: 'border-blue-200', badge: 'bg-blue-500', text: 'text-blue-700' };
      case 'implanted': return { bg: 'bg-purple-50', border: 'border-purple-200', badge: 'bg-purple-500', text: 'text-purple-700' };
      case 'documented': return { bg: 'bg-teal-50', border: 'border-teal-200', badge: 'bg-teal-500', text: 'text-teal-700' };
      case 'registry-submitted': return { bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-green-500', text: 'text-green-700' };
      default: return { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500', text: 'text-gray-700' };
    }
  };

  const updateStatus = (implantId: string, newStatus: Implant['status']) => {
    setImplants(prev =>
      prev.map(imp =>
        imp.id === implantId
          ? {
              ...imp,
              status: newStatus,
              documentedBy: newStatus === 'documented' ? 'Current User' : imp.documentedBy,
              documentedAt: newStatus === 'documented' ? new Date().toLocaleTimeString() : imp.documentedAt,
              registrySubmitted: newStatus === 'registry-submitted',
              registrySubmittedAt: newStatus === 'registry-submitted' ? new Date().toLocaleTimeString() : imp.registrySubmittedAt,
            }
          : imp
      )
    );
  };

  const filteredImplants = implants.filter(imp => {
    const matchesSearch =
      imp.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      imp.mrn.includes(searchTerm) ||
      imp.lotNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      imp.serialNumber.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filterStatus === 'all' || imp.status === filterStatus;

    return matchesSearch && matchesFilter;
  });

  const pendingCount = implants.filter(i => i.status === 'pending-verification').length;
  const verifiedCount = implants.filter(i => i.status === 'verified').length;
  const implantedCount = implants.filter(i => i.status === 'implanted').length;
  const documentedCount = implants.filter(i => i.status === 'documented').length;
  const submittedCount = implants.filter(i => i.status === 'registry-submitted').length;

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Implant & Device Tracker</h1>
                <p className="text-sm text-gray-500">UDI compliance, lot tracking & registry submission</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <QrCode className="w-4 h-4" />
                Scan UDI
              </button>
              <button className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Registry
              </button>
              <button className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <Bot className="w-4 h-4" />
                AI Compliance Check
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="px-6 py-6 space-y-6">
        <div className="grid grid-cols-5 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">Pending</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{pendingCount}</span>
            </div>
            <p className="text-xs text-gray-500">Needs verification</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Verified</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{verifiedCount}</span>
            </div>
            <p className="text-xs text-gray-500">Ready to use</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-700">Implanted</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{implantedCount}</span>
            </div>
            <p className="text-xs text-gray-500">In patient</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-medium text-gray-700">Documented</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{documentedCount}</span>
            </div>
            <p className="text-xs text-gray-500">Records complete</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">Submitted</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{submittedCount}</span>
            </div>
            <p className="text-xs text-gray-500">Registry filed</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by patient, MRN, lot number, or serial number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="all">All Status</option>
                <option value="pending-verification">Pending Verification</option>
                <option value="verified">Verified</option>
                <option value="implanted">Implanted</option>
                <option value="documented">Documented</option>
                <option value="registry-submitted">Registry Submitted</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">
              Tracked Implants ({filteredImplants.length})
            </h2>

            {filteredImplants.map((implant) => {
              const statusColors = getStatusColor(implant.status);

              return (
                <div
                  key={implant.id}
                  className={`border rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden cursor-pointer ${
                    selectedImplant === implant.id
                      ? 'border-purple-500 bg-purple-50'
                      : `${statusColors.border} bg-white`
                  }`}
                  onClick={() => setSelectedImplant(implant.id)}
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-gray-400">{implant.id}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${statusColors.badge}`}>
                            {implant.status.toUpperCase().replace('-', ' ')}
                          </span>
                          <span className="px-2 py-0.5 bg-purple-100 text-purple-700 border border-purple-200 rounded-full text-xs font-bold">
                            {implant.roomNumber}
                          </span>
                          {implant.side && implant.side !== 'N/A' && (
                            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 border border-blue-200 rounded-full text-xs font-bold">
                              {implant.side}
                            </span>
                          )}
                          {implant.complications && implant.complications.length > 0 && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 border border-red-200 rounded-full text-xs font-bold flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              ALERT
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{implant.patientName}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span>MRN: {implant.mrn}</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {implant.procedureDate}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3">
                      <p className="text-xs text-gray-600 mb-1">Implant</p>
                      <p className="text-sm font-semibold text-gray-900">{implant.implantType}</p>
                      <div className="flex items-center justify-between text-xs text-gray-600 mt-1">
                        <span>{implant.manufacturer}</span>
                        <span className="font-mono">{implant.lotNumber}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-2">
                        <p className="text-xs text-gray-600">Catalog</p>
                        <p className="text-xs font-bold text-gray-900">{implant.catalogNumber}</p>
                      </div>
                      <div className="bg-purple-50 border border-purple-200 rounded-lg p-2">
                        <p className="text-xs text-gray-600">Serial</p>
                        <p className="text-xs font-bold text-gray-900 truncate">{implant.serialNumber}</p>
                      </div>
                      <div className="bg-green-50 border border-green-200 rounded-lg p-2">
                        <div className="flex items-center gap-1 mb-1">
                          {implant.fdaApproved ? (
                            <CheckCircle2 className="w-3 h-3 text-green-600" />
                          ) : (
                            <AlertCircle className="w-3 h-3 text-red-600" />
                          )}
                          <p className="text-xs text-gray-600">FDA</p>
                        </div>
                        <p className="text-xs font-bold text-gray-900">{implant.fdaApproved ? 'Approved' : 'Pending'}</p>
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

                  {selected.complications && selected.complications.length > 0 && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-5 h-5 text-red-600" />
                        <span className="text-sm font-bold text-red-900">Alerts</span>
                      </div>
                      {selected.complications.map((comp, idx) => (
                        <p key={idx} className="text-xs text-red-700 mb-1">• {comp}</p>
                      ))}
                    </div>
                  )}

                  <div className="mb-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-purple-900">Current Status</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${getStatusColor(selected.status).badge} text-white`}>
                        {selected.status.toUpperCase().replace('-', ' ')}
                      </span>
                    </div>
                    {selected.status !== 'registry-submitted' && (
                      <div className="flex gap-2 mt-3">
                        {selected.status === 'pending-verification' && (
                          <button
                            onClick={() => updateStatus(selected.id, 'verified')}
                            className="flex-1 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-xs font-semibold transition-colors"
                          >
                            Mark Verified
                          </button>
                        )}
                        {selected.status === 'verified' && (
                          <button
                            onClick={() => updateStatus(selected.id, 'implanted')}
                            className="flex-1 px-3 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg text-xs font-semibold transition-colors"
                          >
                            Mark Implanted
                          </button>
                        )}
                        {selected.status === 'implanted' && (
                          <button
                            onClick={() => updateStatus(selected.id, 'documented')}
                            className="flex-1 px-3 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg text-xs font-semibold transition-colors"
                          >
                            Mark Documented
                          </button>
                        )}
                        {selected.status === 'documented' && (
                          <button
                            onClick={() => updateStatus(selected.id, 'registry-submitted')}
                            className="flex-1 px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-xs font-semibold transition-colors"
                          >
                            Submit to Registry
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Implant Details</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-600">Type:</span>
                        <span className="font-semibold text-gray-900 text-right">{selected.implantType}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-600">Manufacturer:</span>
                        <span className="font-semibold text-gray-900">{selected.manufacturer}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-600">Size:</span>
                        <span className="font-semibold text-gray-900 text-right">{selected.size}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-600">Material:</span>
                        <span className="font-semibold text-gray-900 text-right">{selected.material}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Traceability</h3>
                    <div className="space-y-2 text-xs">
                      <div className="p-2 bg-blue-50 border border-blue-200 rounded">
                        <span className="text-gray-600">Lot Number: </span>
                        <span className="font-bold text-gray-900">{selected.lotNumber}</span>
                      </div>
                      <div className="p-2 bg-purple-50 border border-purple-200 rounded">
                        <span className="text-gray-600">Serial Number: </span>
                        <span className="font-bold text-gray-900">{selected.serialNumber}</span>
                      </div>
                      <div className="p-2 bg-green-50 border border-green-200 rounded">
                        <span className="text-gray-600">Expiration: </span>
                        <span className="font-bold text-gray-900">{selected.expirationDate}</span>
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
                        <Barcode className="w-3 h-3" />
                        Scan Label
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
                        <div className="text-xs font-semibold text-purple-600">ImplantAI</div>
                        <div className="text-xs text-gray-600">Tracking</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="border-b border-gray-200">
                    <button
                      onClick={() => setExpandedSection(expandedSection === 'details' ? null : 'details')}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-sm font-semibold text-gray-900">UDI Information</span>
                      {expandedSection === 'details' ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </button>

                    {expandedSection === 'details' && (
                      <div className="p-4 space-y-3">
                        <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Full UDI</p>
                          <p className="text-xs font-mono text-gray-900 break-all">{selected.udiNumber}</p>
                        </div>
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">GTIN</p>
                          <p className="text-sm font-bold text-gray-900">{selected.gtin}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="p-2 bg-green-50 border border-green-200 rounded-lg">
                            <p className="text-xs text-gray-600 mb-1">Sterile</p>
                            <div className="flex items-center gap-1">
                              {selected.sterile ? (
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                              ) : (
                                <AlertCircle className="w-4 h-4 text-red-600" />
                              )}
                              <p className="text-xs font-bold text-gray-900">{selected.sterile ? 'Yes' : 'No'}</p>
                            </div>
                          </div>
                          <div className="p-2 bg-green-50 border border-green-200 rounded-lg">
                            <p className="text-xs text-gray-600 mb-1">FDA Approved</p>
                            <div className="flex items-center gap-1">
                              {selected.fdaApproved ? (
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                              ) : (
                                <AlertCircle className="w-4 h-4 text-red-600" />
                              )}
                              <p className="text-xs font-bold text-gray-900">{selected.fdaApproved ? 'Yes' : 'No'}</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-2 bg-purple-50 border border-purple-200 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Sterilization Method</p>
                          <p className="text-xs font-semibold text-gray-900">{selected.sterilizationMethod}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="border-b border-gray-200">
                    <button
                      onClick={() => setExpandedSection(expandedSection === 'vendor' ? null : 'vendor')}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-sm font-semibold text-gray-900">Vendor Information</span>
                      {expandedSection === 'vendor' ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </button>

                    {expandedSection === 'vendor' && (
                      <div className="p-4 space-y-2">
                        <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                          <Building2 className="w-4 h-4 text-gray-600" />
                          <div>
                            <p className="text-xs text-gray-600">Company</p>
                            <p className="text-sm font-semibold text-gray-900">{selected.vendor.name}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                          <User className="w-4 h-4 text-gray-600" />
                          <div>
                            <p className="text-xs text-gray-600">Contact Person</p>
                            <p className="text-sm font-semibold text-gray-900">{selected.vendor.contact}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                          <Phone className="w-4 h-4 text-gray-600" />
                          <div>
                            <p className="text-xs text-gray-600">Phone</p>
                            <p className="text-sm font-semibold text-gray-900">{selected.vendor.phone}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                          <Mail className="w-4 h-4 text-gray-600" />
                          <div>
                            <p className="text-xs text-gray-600">Email</p>
                            <p className="text-sm font-semibold text-gray-900 break-all">{selected.vendor.email}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="border-b border-gray-200">
                    <button
                      onClick={() => setExpandedSection(expandedSection === 'financial' ? null : 'financial')}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-sm font-semibold text-gray-900">Financial Information</span>
                      {expandedSection === 'financial' ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </button>

                    {expandedSection === 'financial' && (
                      <div className="p-4 space-y-2">
                        <div className="flex justify-between p-3 bg-purple-50 border border-purple-200 rounded-lg">
                          <span className="text-sm text-gray-600">Implant Cost:</span>
                          <span className="text-lg font-bold text-gray-900">AED {selected.cost.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm text-gray-600">Insurance Coverage:</span>
                          <div className="flex items-center gap-2">
                            {selected.insuranceCovered ? (
                              <>
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                                <span className="text-sm font-semibold text-green-700">Covered</span>
                              </>
                            ) : (
                              <>
                                <AlertCircle className="w-4 h-4 text-red-600" />
                                <span className="text-sm font-semibold text-red-700">Not Covered</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="border-b border-gray-200">
                    <button
                      onClick={() => setExpandedSection(expandedSection === 'timeline' ? null : 'timeline')}
                      className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-sm font-semibold text-gray-900">Tracking Timeline</span>
                      {expandedSection === 'timeline' ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </button>

                    {expandedSection === 'timeline' && (
                      <div className="p-4 space-y-3">
                        {selected.verifiedBy && (
                          <div className="flex items-start gap-3 p-3 bg-blue-50 border-l-4 border-blue-500 rounded">
                            <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-semibold text-gray-900">Verified</p>
                              <p className="text-xs text-gray-600">By {selected.verifiedBy} at {selected.verifiedAt}</p>
                            </div>
                          </div>
                        )}
                        {selected.implantedAt && (
                          <div className="flex items-start gap-3 p-3 bg-purple-50 border-l-4 border-purple-500 rounded">
                            <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-semibold text-gray-900">Implanted</p>
                              <p className="text-xs text-gray-600">By {selected.implantedBy} at {selected.implantedAt}</p>
                            </div>
                          </div>
                        )}
                        {selected.documentedBy && (
                          <div className="flex items-start gap-3 p-3 bg-teal-50 border-l-4 border-teal-500 rounded">
                            <CheckCircle2 className="w-5 h-5 text-teal-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-semibold text-gray-900">Documented</p>
                              <p className="text-xs text-gray-600">By {selected.documentedBy} at {selected.documentedAt}</p>
                            </div>
                          </div>
                        )}
                        {selected.registrySubmitted && (
                          <div className="flex items-start gap-3 p-3 bg-green-50 border-l-4 border-green-500 rounded">
                            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-semibold text-gray-900">Registry Submitted</p>
                              <p className="text-xs text-gray-600">At {selected.registrySubmittedAt}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Select an implant to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
