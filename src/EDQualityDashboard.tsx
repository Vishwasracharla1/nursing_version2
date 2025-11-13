import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp,
  TrendingDown,
  Users,
  Heart,
  Shield,
  FileText,
  Filter,
  ChevronDown,
  ChevronRight,
  Pill,
  XCircle,
  Eye,
  Timer,
  UserX,
} from 'lucide-react';

type KPIStatus = 'meeting' | 'watch' | 'fail';
type Shift = 'day' | 'evening' | 'night' | 'all';
type Zone = 'zone_a' | 'zone_b' | 'zone_c' | 'all';
type Acuity = 'esi_1' | 'esi_2' | 'esi_3' | 'esi_4' | 'esi_5' | 'all';

interface KPI {
  id: string;
  name: string;
  value: number;
  target: number;
  unit: string;
  status: KPIStatus;
  trend: number;
  icon: React.ElementType;
  description: string;
}

interface PatientEncounter {
  id: string;
  patient: string;
  esi: number;
  arrivalTime: string;
  zone: string;
  rn: string;
  doorToTriage: number;
  doorToProvider: number;
  sepsisScreen: boolean;
  painReassess: boolean;
  bcmaCompliance: boolean;
  highAcuityReassess: boolean;
  lwbs: boolean;
}

const kpis: KPI[] = [
  {
    id: 'door-triage',
    name: 'Door-to-Triage Time',
    value: 4.2,
    target: 5,
    unit: 'min',
    status: 'meeting',
    trend: -0.8,
    icon: Clock,
    description: 'Average time from arrival to triage completion',
  },
  {
    id: 'door-provider',
    name: 'Door-to-Provider Time',
    value: 18.5,
    target: 20,
    unit: 'min',
    status: 'meeting',
    trend: -2.3,
    icon: Timer,
    description: 'Average time from arrival to provider assessment',
  },
  {
    id: 'sepsis-screen',
    name: 'Sepsis Screen Completion',
    value: 98.5,
    target: 100,
    unit: '%',
    status: 'watch',
    trend: 1.2,
    icon: Heart,
    description: 'Percentage of patients screened for sepsis',
  },
  {
    id: 'pain-reassess',
    name: 'Pain Reassessment',
    value: 92.3,
    target: 90,
    unit: '%',
    status: 'meeting',
    trend: 3.1,
    icon: Activity,
    description: 'Pain reassessed within 30 minutes',
  },
  {
    id: 'bcma-compliance',
    name: 'Medication Scan (BCMA)',
    value: 100,
    target: 100,
    unit: '%',
    status: 'meeting',
    trend: 0,
    icon: Pill,
    description: 'Barcode medication administration compliance',
  },
  {
    id: 'high-acuity',
    name: 'High-Acuity Reassessment',
    value: 96.7,
    target: 95,
    unit: '%',
    status: 'meeting',
    trend: 1.5,
    icon: Shield,
    description: 'ESI 1-2 patients reassessed within 15 minutes',
  },
  {
    id: 'lwbs',
    name: 'Left Without Being Seen',
    value: 2.8,
    target: 5,
    unit: '%',
    status: 'meeting',
    trend: -0.4,
    icon: UserX,
    description: 'Percentage of patients who left before assessment',
  },
];

const encounters: PatientEncounter[] = [
  {
    id: 'enc-001',
    patient: 'Smith, John',
    esi: 2,
    arrivalTime: '08:15',
    zone: 'Zone A',
    rn: 'Johnson, Sarah',
    doorToTriage: 3.5,
    doorToProvider: 15.2,
    sepsisScreen: true,
    painReassess: true,
    bcmaCompliance: true,
    highAcuityReassess: true,
    lwbs: false,
  },
  {
    id: 'enc-002',
    patient: 'Davis, Mary',
    esi: 3,
    arrivalTime: '08:42',
    zone: 'Zone B',
    rn: 'Williams, Mike',
    doorToTriage: 5.8,
    doorToProvider: 22.5,
    sepsisScreen: true,
    painReassess: true,
    bcmaCompliance: true,
    highAcuityReassess: false,
    lwbs: false,
  },
  {
    id: 'enc-003',
    patient: 'Brown, Robert',
    esi: 1,
    arrivalTime: '09:10',
    zone: 'Zone A',
    rn: 'Johnson, Sarah',
    doorToTriage: 1.2,
    doorToProvider: 8.5,
    sepsisScreen: true,
    painReassess: true,
    bcmaCompliance: true,
    highAcuityReassess: true,
    lwbs: false,
  },
  {
    id: 'enc-004',
    patient: 'Wilson, Lisa',
    esi: 4,
    arrivalTime: '09:35',
    zone: 'Zone C',
    rn: 'Chen, Amy',
    doorToTriage: 6.2,
    doorToProvider: 28.3,
    sepsisScreen: false,
    painReassess: true,
    bcmaCompliance: true,
    highAcuityReassess: false,
    lwbs: false,
  },
  {
    id: 'enc-005',
    patient: 'Taylor, James',
    esi: 2,
    arrivalTime: '10:05',
    zone: 'Zone B',
    rn: 'Williams, Mike',
    doorToTriage: 4.1,
    doorToProvider: 17.8,
    sepsisScreen: true,
    painReassess: false,
    bcmaCompliance: true,
    highAcuityReassess: true,
    lwbs: false,
  },
  {
    id: 'enc-006',
    patient: 'Anderson, Emily',
    esi: 5,
    arrivalTime: '10:30',
    zone: 'Zone C',
    rn: 'Chen, Amy',
    doorToTriage: 8.5,
    doorToProvider: 35.2,
    sepsisScreen: true,
    painReassess: true,
    bcmaCompliance: true,
    highAcuityReassess: false,
    lwbs: true,
  },
];

export default function EDQualityDashboard() {
  const [selectedShift, setSelectedShift] = useState<Shift>('all');
  const [selectedZone, setSelectedZone] = useState<Zone>('all');
  const [selectedAcuity, setSelectedAcuity] = useState<Acuity>('all');
  const [selectedRN, setSelectedRN] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [expandedEncounter, setExpandedEncounter] = useState<string | null>(null);

  const getStatusColor = (status: KPIStatus) => {
    switch (status) {
      case 'meeting': return 'text-green-600 bg-green-50 border-green-200';
      case 'watch': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'fail': return 'text-red-600 bg-red-50 border-red-200';
    }
  };

  const getStatusDotColor = (status: KPIStatus) => {
    switch (status) {
      case 'meeting': return 'bg-green-500';
      case 'watch': return 'bg-amber-500';
      case 'fail': return 'bg-red-500';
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

  const openAuditTrace = () => {
    alert('Opening Audit Trace (BT) console for detailed compliance tracking...');
  };

  const renderDonutChart = (value: number, target: number, status: KPIStatus) => {
    const percentage = Math.min((value / target) * 100, 100);
    const circumference = 2 * Math.PI * 40;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    const color = status === 'meeting' ? '#10b981' : status === 'watch' ? '#f59e0b' : '#ef4444';

    return (
      <div className="relative w-32 h-32">
        <svg className="transform -rotate-90 w-32 h-32">
          <circle
            cx="64"
            cy="64"
            r="40"
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="64"
            cy="64"
            r="40"
            stroke={color}
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{value}</div>
            <div className="text-xs text-gray-500">/{target}</div>
          </div>
        </div>
      </div>
    );
  };

  const renderTrendChart = (trend: number) => {
    const isPositive = trend > 0;
    const bars = Array.from({ length: 7 }, (_, i) => {
      const height = 20 + Math.random() * 40;
      return height;
    });

    return (
      <div className="flex items-end gap-1 h-16">
        {bars.map((height, idx) => (
          <div
            key={idx}
            className={`flex-1 rounded-t transition-all ${
              idx === 6
                ? isPositive
                  ? 'bg-green-400'
                  : 'bg-red-400'
                : 'bg-gray-300'
            }`}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">ED Nursing Quality Dashboard</h1>
                <p className="text-sm text-gray-500">Real-time Performance Indicators & Compliance Metrics</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                  showFilters
                    ? 'bg-blue-100 text-blue-700 border border-blue-300'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Filter className="w-4 h-4" />
                Filters
              </button>
              <button
                onClick={openAuditTrace}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                Open Audit Trace (BT)
              </button>
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Shift</label>
                  <select
                    value={selectedShift}
                    onChange={(e) => setSelectedShift(e.target.value as Shift)}
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Shifts</option>
                    <option value="day">Day (7am-3pm)</option>
                    <option value="evening">Evening (3pm-11pm)</option>
                    <option value="night">Night (11pm-7am)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Zone</label>
                  <select
                    value={selectedZone}
                    onChange={(e) => setSelectedZone(e.target.value as Zone)}
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Zones</option>
                    <option value="zone_a">Zone A (Critical)</option>
                    <option value="zone_b">Zone B (Acute)</option>
                    <option value="zone_c">Zone C (Fast Track)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Acuity (ESI)</label>
                  <select
                    value={selectedAcuity}
                    onChange={(e) => setSelectedAcuity(e.target.value as Acuity)}
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Levels</option>
                    <option value="esi_1">ESI 1 (Resuscitation)</option>
                    <option value="esi_2">ESI 2 (Emergent)</option>
                    <option value="esi_3">ESI 3 (Urgent)</option>
                    <option value="esi_4">ESI 4 (Less Urgent)</option>
                    <option value="esi_5">ESI 5 (Non-Urgent)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">RN</label>
                  <select
                    value={selectedRN}
                    onChange={(e) => setSelectedRN(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Nurses</option>
                    <option value="Johnson, Sarah">Johnson, Sarah</option>
                    <option value="Williams, Mike">Williams, Mike</option>
                    <option value="Chen, Amy">Chen, Amy</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="p-6">
        {/* KPI Grid */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;

            return (
              <div key={kpi.id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg ${getStatusColor(kpi.status)}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className={`w-3 h-3 rounded-full ${getStatusDotColor(kpi.status)} animate-pulse`} />
                  </div>

                  <h3 className="text-sm font-semibold text-gray-900 mb-1">{kpi.name}</h3>
                  <p className="text-xs text-gray-500 mb-4">{kpi.description}</p>

                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-3xl font-bold text-gray-900">
                        {kpi.value}
                        <span className="text-lg text-gray-500 ml-1">{kpi.unit}</span>
                      </div>
                      <div className="text-xs text-gray-500">
                        Target: {kpi.target}{kpi.unit}
                      </div>
                    </div>
                    {renderDonutChart(kpi.value, kpi.target, kpi.status)}
                  </div>

                  <div className="mb-4">
                    {renderTrendChart(kpi.trend)}
                  </div>

                  <div className="flex items-center gap-2">
                    {kpi.trend > 0 ? (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${
                      kpi.trend > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {Math.abs(kpi.trend)}{kpi.unit}
                    </span>
                    <span className="text-xs text-gray-500">vs last shift</span>
                  </div>
                </div>

                <div className={`px-6 py-3 border-t ${
                  kpi.status === 'meeting'
                    ? 'bg-green-50 border-green-100'
                    : kpi.status === 'watch'
                    ? 'bg-amber-50 border-amber-100'
                    : 'bg-red-50 border-red-100'
                }`}>
                  <span className={`text-xs font-semibold uppercase ${
                    kpi.status === 'meeting'
                      ? 'text-green-700'
                      : kpi.status === 'watch'
                      ? 'text-amber-700'
                      : 'text-red-700'
                  }`}>
                    {kpi.status === 'meeting' ? '✓ Meeting Target' : kpi.status === 'watch' ? '⚠ Watch' : '✗ Below Target'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Patient Encounters Table */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-gray-700" />
                <h2 className="text-lg font-semibold text-gray-900">Patient Encounters</h2>
                <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-md">
                  {encounters.length} patients
                </span>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Patient
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    ESI
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Arrival
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Zone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    RN
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Door→Triage
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Door→Provider
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Compliance
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {encounters.map((encounter) => (
                  <React.Fragment key={encounter.id}>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{encounter.patient}</div>
                        <div className="text-xs text-gray-500">{encounter.id}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 text-xs font-bold rounded-md border ${getESIColor(encounter.esi)}`}>
                          ESI {encounter.esi}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {encounter.arrivalTime}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {encounter.zone}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {encounter.rn}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`text-sm font-medium ${
                          encounter.doorToTriage <= 5 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {encounter.doorToTriage} min
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`text-sm font-medium ${
                          encounter.doorToProvider <= 20 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {encounter.doorToProvider} min
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          {encounter.sepsisScreen ? (
                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-600" />
                          )}
                          {encounter.painReassess ? (
                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-600" />
                          )}
                          {encounter.bcmaCompliance ? (
                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-600" />
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => setExpandedEncounter(expandedEncounter === encounter.id ? null : encounter.id)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          {expandedEncounter === encounter.id ? (
                            <ChevronDown className="w-4 h-4 text-gray-600" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-gray-600" />
                          )}
                        </button>
                      </td>
                    </tr>
                    {expandedEncounter === encounter.id && (
                      <tr>
                        <td colSpan={9} className="px-6 py-4 bg-gray-50">
                          <div className="space-y-3">
                            <h4 className="text-sm font-semibold text-gray-900">Compliance Details</h4>
                            <div className="grid grid-cols-4 gap-4">
                              <div className={`p-3 rounded-lg border ${
                                encounter.sepsisScreen ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                              }`}>
                                <div className="flex items-center gap-2 mb-1">
                                  {encounter.sepsisScreen ? (
                                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                                  ) : (
                                    <XCircle className="w-4 h-4 text-red-600" />
                                  )}
                                  <span className="text-xs font-semibold text-gray-900">Sepsis Screen</span>
                                </div>
                                <span className={`text-xs ${
                                  encounter.sepsisScreen ? 'text-green-700' : 'text-red-700'
                                }`}>
                                  {encounter.sepsisScreen ? 'Completed' : 'Not Completed'}
                                </span>
                              </div>

                              <div className={`p-3 rounded-lg border ${
                                encounter.painReassess ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                              }`}>
                                <div className="flex items-center gap-2 mb-1">
                                  {encounter.painReassess ? (
                                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                                  ) : (
                                    <XCircle className="w-4 h-4 text-red-600" />
                                  )}
                                  <span className="text-xs font-semibold text-gray-900">Pain Reassessment</span>
                                </div>
                                <span className={`text-xs ${
                                  encounter.painReassess ? 'text-green-700' : 'text-red-700'
                                }`}>
                                  {encounter.painReassess ? 'Within 30 min' : 'Overdue'}
                                </span>
                              </div>

                              <div className={`p-3 rounded-lg border ${
                                encounter.bcmaCompliance ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                              }`}>
                                <div className="flex items-center gap-2 mb-1">
                                  {encounter.bcmaCompliance ? (
                                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                                  ) : (
                                    <XCircle className="w-4 h-4 text-red-600" />
                                  )}
                                  <span className="text-xs font-semibold text-gray-900">BCMA Compliance</span>
                                </div>
                                <span className={`text-xs ${
                                  encounter.bcmaCompliance ? 'text-green-700' : 'text-red-700'
                                }`}>
                                  {encounter.bcmaCompliance ? '100% Scanned' : 'Scan Missed'}
                                </span>
                              </div>

                              <div className={`p-3 rounded-lg border ${
                                (encounter.esi <= 2 && encounter.highAcuityReassess) || encounter.esi > 2
                                  ? 'bg-green-50 border-green-200'
                                  : 'bg-red-50 border-red-200'
                              }`}>
                                <div className="flex items-center gap-2 mb-1">
                                  {(encounter.esi <= 2 && encounter.highAcuityReassess) || encounter.esi > 2 ? (
                                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                                  ) : (
                                    <XCircle className="w-4 h-4 text-red-600" />
                                  )}
                                  <span className="text-xs font-semibold text-gray-900">High-Acuity Reassess</span>
                                </div>
                                <span className={`text-xs ${
                                  (encounter.esi <= 2 && encounter.highAcuityReassess) || encounter.esi > 2
                                    ? 'text-green-700'
                                    : 'text-red-700'
                                }`}>
                                  {encounter.esi > 2
                                    ? 'N/A'
                                    : encounter.highAcuityReassess
                                    ? 'Within 15 min'
                                    : 'Overdue'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
