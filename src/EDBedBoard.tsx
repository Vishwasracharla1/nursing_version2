import React, { useState } from 'react';
import {
  Bed,
  Activity,
  Clock,
  User,
  AlertCircle,
  TrendingUp,
  Users,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Timer,
  Heart,
  Stethoscope,
  AlertTriangle,
  Home,
} from 'lucide-react';

type BedStatus = 'occupied' | 'available' | 'cleaning' | 'blocked';
type PatientAcuity = 'resus' | 'acute' | 'urgent' | 'non-urgent' | 'fast-track';
type DispositionPlan = 'admit' | 'discharge' | 'observation' | 'transfer' | 'pending';

interface BedInfo {
  id: string;
  bedNumber: string;
  zone: string;
  status: BedStatus;
  patient?: PatientInfo;
  lastCleaned?: number;
  blockedReason?: string;
}

interface PatientInfo {
  name: string;
  patientId: string;
  age: number;
  gender: 'M' | 'F';
  chiefComplaint: string;
  acuity: PatientAcuity;
  arrivalTime: number;
  physicianName: string;
  nurseName: string;
  disposition: DispositionPlan;
  lengthOfStay: number;
  awaitingResults?: boolean;
}

const SAMPLE_BEDS: BedInfo[] = [
  {
    id: 'bed-1',
    bedNumber: 'Resus 1',
    zone: 'Resuscitation',
    status: 'occupied',
    patient: {
      name: 'John Martinez',
      patientId: 'PT-8801',
      age: 62,
      gender: 'M',
      chiefComplaint: 'Cardiac arrest - ROSC',
      acuity: 'resus',
      arrivalTime: Date.now() - 1800000,
      physicianName: 'Dr. Chen',
      nurseName: 'RN Davis',
      disposition: 'admit',
      lengthOfStay: 30,
    },
  },
  {
    id: 'bed-2',
    bedNumber: 'Resus 2',
    zone: 'Resuscitation',
    status: 'available',
    lastCleaned: Date.now() - 600000,
  },
  {
    id: 'bed-3',
    bedNumber: 'Acute 1',
    zone: 'Acute Care',
    status: 'occupied',
    patient: {
      name: 'Sarah Thompson',
      patientId: 'PT-8802',
      age: 68,
      gender: 'F',
      chiefComplaint: 'Sepsis - UTI',
      acuity: 'acute',
      arrivalTime: Date.now() - 10800000,
      physicianName: 'Dr. Rodriguez',
      nurseName: 'RN Wilson',
      disposition: 'admit',
      lengthOfStay: 180,
      awaitingResults: true,
    },
  },
  {
    id: 'bed-4',
    bedNumber: 'Acute 2',
    zone: 'Acute Care',
    status: 'occupied',
    patient: {
      name: 'Robert Kim',
      patientId: 'PT-8803',
      age: 54,
      gender: 'M',
      chiefComplaint: 'Chest pain - rule out MI',
      acuity: 'acute',
      arrivalTime: Date.now() - 7200000,
      physicianName: 'Dr. Patel',
      nurseName: 'RN Lee',
      disposition: 'observation',
      lengthOfStay: 120,
      awaitingResults: true,
    },
  },
  {
    id: 'bed-5',
    bedNumber: 'Acute 3',
    zone: 'Acute Care',
    status: 'occupied',
    patient: {
      name: 'Linda Martinez',
      patientId: 'PT-8804',
      age: 45,
      gender: 'F',
      chiefComplaint: 'Abdominal pain',
      acuity: 'urgent',
      arrivalTime: Date.now() - 5400000,
      physicianName: 'Dr. Johnson',
      nurseName: 'RN Garcia',
      disposition: 'pending',
      lengthOfStay: 90,
    },
  },
  {
    id: 'bed-6',
    bedNumber: 'Acute 4',
    zone: 'Acute Care',
    status: 'cleaning',
    lastCleaned: Date.now() - 300000,
  },
  {
    id: 'bed-7',
    bedNumber: 'Acute 5',
    zone: 'Acute Care',
    status: 'available',
    lastCleaned: Date.now() - 900000,
  },
  {
    id: 'bed-8',
    bedNumber: 'Acute 6',
    zone: 'Acute Care',
    status: 'occupied',
    patient: {
      name: 'Michael Brown',
      patientId: 'PT-8805',
      age: 72,
      gender: 'M',
      chiefComplaint: 'Altered mental status',
      acuity: 'acute',
      arrivalTime: Date.now() - 14400000,
      physicianName: 'Dr. Anderson',
      nurseName: 'RN Thompson',
      disposition: 'admit',
      lengthOfStay: 240,
      awaitingResults: true,
    },
  },
  {
    id: 'bed-9',
    bedNumber: 'FT 1',
    zone: 'Fast Track',
    status: 'occupied',
    patient: {
      name: 'Emily Davis',
      patientId: 'PT-8806',
      age: 28,
      gender: 'F',
      chiefComplaint: 'Ankle sprain',
      acuity: 'non-urgent',
      arrivalTime: Date.now() - 3600000,
      physicianName: 'Dr. Williams',
      nurseName: 'RN Kim',
      disposition: 'discharge',
      lengthOfStay: 60,
    },
  },
  {
    id: 'bed-10',
    bedNumber: 'FT 2',
    zone: 'Fast Track',
    status: 'available',
    lastCleaned: Date.now() - 1200000,
  },
  {
    id: 'bed-11',
    bedNumber: 'FT 3',
    zone: 'Fast Track',
    status: 'occupied',
    patient: {
      name: 'James Wilson',
      patientId: 'PT-8807',
      age: 35,
      gender: 'M',
      chiefComplaint: 'Laceration - hand',
      acuity: 'urgent',
      arrivalTime: Date.now() - 2700000,
      physicianName: 'Dr. Lee',
      nurseName: 'RN Martinez',
      disposition: 'discharge',
      lengthOfStay: 45,
    },
  },
  {
    id: 'bed-12',
    bedNumber: 'Trauma 1',
    zone: 'Trauma',
    status: 'blocked',
    blockedReason: 'Equipment maintenance',
  },
];

export default function EDBedBoard() {
  const [beds, setBeds] = useState<BedInfo[]>(SAMPLE_BEDS);
  const [selectedBed, setSelectedBed] = useState<BedInfo | null>(null);
  const [filterZone, setFilterZone] = useState<string>('all');

  const getBedStatusColor = (status: BedStatus) => {
    switch (status) {
      case 'occupied': return 'bg-red-100 border-red-300';
      case 'available': return 'bg-green-100 border-green-300';
      case 'cleaning': return 'bg-yellow-100 border-yellow-300';
      case 'blocked': return 'bg-gray-100 border-gray-300';
    }
  };

  const getBedStatusIcon = (status: BedStatus) => {
    switch (status) {
      case 'occupied': return User;
      case 'available': return CheckCircle2;
      case 'cleaning': return Activity;
      case 'blocked': return XCircle;
    }
  };

  const getAcuityColor = (acuity: PatientAcuity) => {
    switch (acuity) {
      case 'resus': return 'bg-red-600 text-white';
      case 'acute': return 'bg-orange-500 text-white';
      case 'urgent': return 'bg-yellow-500 text-white';
      case 'non-urgent': return 'bg-green-500 text-white';
      case 'fast-track': return 'bg-blue-500 text-white';
    }
  };

  const getDispositionColor = (disposition: DispositionPlan) => {
    switch (disposition) {
      case 'admit': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'discharge': return 'bg-green-100 text-green-800 border-green-300';
      case 'observation': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'transfer': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'pending': return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const zones = ['all', ...Array.from(new Set(beds.map(b => b.zone)))];
  const filteredBeds = filterZone === 'all' ? beds : beds.filter(b => b.zone === filterZone);

  const stats = {
    totalBeds: beds.length,
    occupied: beds.filter(b => b.status === 'occupied').length,
    available: beds.filter(b => b.status === 'available').length,
    awaitingDisposition: beds.filter(b => b.patient?.disposition === 'pending').length,
    avgLOS: Math.round(
      beds.filter(b => b.patient).reduce((sum, b) => sum + (b.patient?.lengthOfStay || 0), 0) /
      beds.filter(b => b.patient).length
    ),
  };

  const occupancyRate = Math.round((stats.occupied / stats.totalBeds) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                <Bed className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">ED Bed Board</h1>
                <p className="text-sm text-gray-600">Real-time Capacity Management & Patient Flow</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 rounded-lg">
                <span className="text-sm font-medium text-red-900">{occupancyRate}% Occupancy</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-900">{stats.available} Available</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6 max-w-[1920px] mx-auto">
        <div className="grid grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Total Beds</span>
              <Bed className="w-5 h-5 text-cyan-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.totalBeds}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Occupied</span>
              <User className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.occupied}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Available</span>
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.available}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Pending Dispo</span>
              <Clock className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.awaitingDisposition}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Avg LOS (min)</span>
              <TrendingUp className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.avgLOS}</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Bed Status</h2>
              <div className="flex gap-2">
                {zones.map(zone => (
                  <button
                    key={zone}
                    onClick={() => setFilterZone(zone)}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                      filterZone === zone
                        ? 'bg-cyan-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {zone === 'all' ? 'All Zones' : zone}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-4 gap-4">
              {filteredBeds.map((bed) => {
                const StatusIcon = getBedStatusIcon(bed.status);
                return (
                  <div
                    key={bed.id}
                    onClick={() => setSelectedBed(bed)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all hover:shadow-lg ${getBedStatusColor(bed.status)} ${
                      selectedBed?.id === bed.id ? 'ring-4 ring-cyan-300' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-bold text-gray-900">{bed.bedNumber}</h3>
                      <StatusIcon className="w-5 h-5 text-gray-700" />
                    </div>

                    <p className="text-xs text-gray-600 mb-3">{bed.zone}</p>

                    {bed.patient ? (
                      <>
                        <div className="mb-2">
                          <span className={`inline-block px-2 py-1 rounded-full text-xs font-bold ${getAcuityColor(bed.patient.acuity)}`}>
                            {bed.patient.acuity.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-gray-900 mb-1">{bed.patient.name}</p>
                        <p className="text-xs text-gray-600 mb-2">{bed.patient.chiefComplaint}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{bed.patient.lengthOfStay}m</span>
                          <span className={`px-2 py-0.5 rounded border ${getDispositionColor(bed.patient.disposition)}`}>
                            {bed.patient.disposition}
                          </span>
                        </div>
                        {bed.patient.awaitingResults && (
                          <div className="mt-2 flex items-center gap-1 text-xs text-amber-600">
                            <Clock className="w-3 h-3" />
                            <span>Awaiting results</span>
                          </div>
                        )}
                      </>
                    ) : bed.status === 'cleaning' ? (
                      <p className="text-sm text-gray-600">Being cleaned...</p>
                    ) : bed.status === 'blocked' ? (
                      <p className="text-sm text-red-600">{bed.blockedReason}</p>
                    ) : (
                      <p className="text-sm text-green-600">Ready for patient</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {selectedBed && selectedBed.patient && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="px-6 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold mb-1">{selectedBed.patient.name}</h2>
                  <div className="flex items-center gap-3 text-sm">
                    <span>{selectedBed.patient.age}{selectedBed.patient.gender} • {selectedBed.patient.patientId}</span>
                    <span>•</span>
                    <span>{selectedBed.bedNumber}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-4 py-2 rounded-lg text-sm font-bold ${getAcuityColor(selectedBed.patient.acuity)} shadow-lg`}>
                    {selectedBed.patient.acuity.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Chief Complaint</p>
                  <p className="text-base font-semibold text-gray-900">{selectedBed.patient.chiefComplaint}</p>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Physician</p>
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-4 h-4 text-gray-600" />
                    <p className="text-base font-semibold text-gray-900">{selectedBed.patient.physicianName}</p>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Nurse</p>
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-gray-600" />
                    <p className="text-base font-semibold text-gray-900">{selectedBed.patient.nurseName}</p>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Arrival Time</p>
                  <p className="text-base font-semibold text-gray-900">
                    {new Date(selectedBed.patient.arrivalTime).toLocaleTimeString()}
                  </p>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Length of Stay</p>
                  <p className="text-base font-semibold text-gray-900">{selectedBed.patient.lengthOfStay} minutes</p>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Disposition</p>
                  <span className={`inline-block px-3 py-1 rounded-lg text-sm font-medium border ${getDispositionColor(selectedBed.patient.disposition)}`}>
                    {selectedBed.patient.disposition.toUpperCase()}
                  </span>
                </div>
              </div>

              {selectedBed.patient.awaitingResults && (
                <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-amber-600" />
                    <p className="text-sm font-semibold text-amber-900">Awaiting diagnostic results</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
