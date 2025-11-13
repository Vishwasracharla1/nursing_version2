import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Clock,
  FileCheck,
  Users,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Filter,
  Download,
  ExternalLink,
  Sparkles,
  Shield,
  Activity,
  MessageSquare,
  BarChart3,
  User,
  Stethoscope,
  AlertCircle,
} from 'lucide-react';

interface KPI {
  id: string;
  label: string;
  target: string;
  current: number;
  trend: number;
  status: 'good' | 'warning' | 'critical';
  unit?: string;
  sparkline: number[];
}

interface PatientCompliance {
  visitId: string;
  patientName: string;
  clinic: string;
  provider: string;
  waitTime: number;
  triageTime: number;
  docComplete: boolean;
  satisfaction: number;
  timestamp: string;
  compliance: 'compliant' | 'warning' | 'non-compliant';
}

interface PolicyScore {
  blId: string;
  label: string;
  compliance: number;
  violations: number;
  status: 'good' | 'warning' | 'critical';
}

interface PatientFeedback {
  id: string;
  patientName: string;
  visitId: string;
  rating: number;
  comment: string;
  timestamp: string;
}

const kpiData: KPI[] = [
  {
    id: 'BR.op.waitTime',
    label: 'Avg OP Wait Time',
    target: '<= 20 mins',
    current: 18,
    trend: -8,
    status: 'good',
    unit: 'mins',
    sparkline: [25, 23, 22, 20, 19, 18, 18],
  },
  {
    id: 'BR.op.triageTime',
    label: 'Triage Completion ≤10 min',
    target: '95%',
    current: 92,
    trend: -3,
    status: 'warning',
    unit: '%',
    sparkline: [95, 96, 94, 93, 92, 92, 92],
  },
  {
    id: 'BR.op.docCompleteness',
    label: 'Documentation Completeness',
    target: '100%',
    current: 98,
    trend: 2,
    status: 'warning',
    unit: '%',
    sparkline: [96, 95, 96, 97, 97, 98, 98],
  },
  {
    id: 'BR.op.returnVisits',
    label: 'Return Visits <72 hrs',
    target: '< 5%',
    current: 3.2,
    trend: -0.5,
    status: 'good',
    unit: '%',
    sparkline: [4.5, 4.2, 3.8, 3.5, 3.4, 3.3, 3.2],
  },
  {
    id: 'BR.op.patientSatisfaction',
    label: 'Patient Satisfaction',
    target: '> 90%',
    current: 94,
    trend: 3,
    status: 'good',
    unit: '%',
    sparkline: [91, 91, 92, 93, 93, 94, 94],
  },
];

const mockPatientData: PatientCompliance[] = [
  {
    visitId: 'OP10294',
    patientName: 'Anita Rao',
    clinic: 'General Medicine',
    provider: 'Dr. Sharma',
    waitTime: 15,
    triageTime: 8,
    docComplete: true,
    satisfaction: 95,
    timestamp: '2024-01-15 09:30',
    compliance: 'compliant',
  },
  {
    visitId: 'OP10295',
    patientName: 'Rajesh Kumar',
    clinic: 'Cardiology',
    provider: 'Dr. Patel',
    waitTime: 25,
    triageTime: 12,
    docComplete: true,
    satisfaction: 88,
    timestamp: '2024-01-15 10:15',
    compliance: 'warning',
  },
  {
    visitId: 'OP10296',
    patientName: 'Priya Singh',
    clinic: 'Pediatrics',
    provider: 'Dr. Mehta',
    waitTime: 12,
    triageTime: 7,
    docComplete: true,
    satisfaction: 98,
    timestamp: '2024-01-15 10:45',
    compliance: 'compliant',
  },
  {
    visitId: 'OP10297',
    patientName: 'Mohammed Ali',
    clinic: 'General Medicine',
    provider: 'Dr. Sharma',
    waitTime: 32,
    triageTime: 15,
    docComplete: false,
    satisfaction: 75,
    timestamp: '2024-01-15 11:20',
    compliance: 'non-compliant',
  },
  {
    visitId: 'OP10298',
    patientName: 'Lakshmi Iyer',
    clinic: 'Dermatology',
    provider: 'Dr. Reddy',
    waitTime: 18,
    triageTime: 9,
    docComplete: true,
    satisfaction: 92,
    timestamp: '2024-01-15 11:50',
    compliance: 'compliant',
  },
];

const policyScores: PolicyScore[] = [
  {
    blId: 'BL.id.verification',
    label: '2-factor ID before care',
    compliance: 100,
    violations: 0,
    status: 'good',
  },
  {
    blId: 'BL.vitals.protocol',
    label: 'Follow OP vitals protocol',
    compliance: 92,
    violations: 8,
    status: 'warning',
  },
  {
    blId: 'BL.doc.completeness',
    label: 'All mandatory documentation',
    compliance: 98,
    violations: 2,
    status: 'warning',
  },
  {
    blId: 'BL.med.safety',
    label: 'Check allergies & interactions',
    compliance: 100,
    violations: 0,
    status: 'good',
  },
  {
    blId: 'BL.asepsis',
    label: 'Aseptic technique checklist',
    compliance: 95,
    violations: 5,
    status: 'good',
  },
  {
    blId: 'BL.discharge.criteria',
    label: 'Safe discharge criteria met',
    compliance: 97,
    violations: 3,
    status: 'good',
  },
];

const patientFeedback: PatientFeedback[] = [
  {
    id: 'FB001',
    patientName: 'Anita Rao',
    visitId: 'OP10294',
    rating: 5,
    comment: 'Excellent care! The nurse was very attentive and explained everything clearly.',
    timestamp: '2024-01-15 10:00',
  },
  {
    id: 'FB002',
    patientName: 'Rajesh Kumar',
    visitId: 'OP10295',
    rating: 4,
    comment: 'Good service but had to wait longer than expected.',
    timestamp: '2024-01-15 10:45',
  },
  {
    id: 'FB003',
    patientName: 'Priya Singh',
    visitId: 'OP10296',
    rating: 5,
    comment: 'Very happy with the quick service and friendly staff.',
    timestamp: '2024-01-15 11:15',
  },
  {
    id: 'FB004',
    patientName: 'Mohammed Ali',
    visitId: 'OP10297',
    rating: 3,
    comment: 'Wait time was too long and some information was missing.',
    timestamp: '2024-01-15 12:00',
  },
];

const visitTimeBreakdown = {
  registration: { avg: 5, target: 5, status: 'good' },
  waiting: { avg: 18, target: 20, status: 'good' },
  triage: { avg: 9, target: 10, status: 'good' },
  consultation: { avg: 15, target: 15, status: 'good' },
  procedures: { avg: 12, target: 15, status: 'good' },
  checkout: { avg: 7, target: 10, status: 'good' },
};

export default function OutPatientKPI() {
  const [selectedDate, setSelectedDate] = useState('Today');
  const [selectedClinic, setSelectedClinic] = useState('All Clinics');
  const [selectedProvider, setSelectedProvider] = useState('All Providers');
  const [activeTab, setActiveTab] = useState<'overview' | 'compliance' | 'quality'>('overview');

  const getStatusColor = (status: 'good' | 'warning' | 'critical') => {
    switch (status) {
      case 'good':
        return 'text-teal-600 bg-teal-50 border-teal-200';
      case 'warning':
        return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'critical':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getComplianceColor = (compliance: string) => {
    switch (compliance) {
      case 'compliant':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'warning':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'non-compliant':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getComplianceIcon = (compliance: string) => {
    switch (compliance) {
      case 'compliant':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4" />;
      case 'non-compliant':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const Sparkline = ({ data, status }: { data: number[]; status: 'good' | 'warning' | 'critical' }) => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min;

    const color = status === 'good' ? '#14b8a6' : status === 'warning' ? '#f59e0b' : '#ef4444';

    return (
      <svg width="80" height="24" className="inline-block">
        <polyline
          points={data
            .map((val, idx) => {
              const x = (idx / (data.length - 1)) * 80;
              const y = 24 - ((val - min) / range) * 20;
              return `${x},${y}`;
            })
            .join(' ')}
          fill="none"
          stroke={color}
          strokeWidth="2"
        />
      </svg>
    );
  };

  return (
    <div className="min-h-screen bg-background-primary">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Out-Patient KPI Dashboard</h1>
                <p className="text-sm text-gray-600">Performance, Quality & Compliance</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white text-sm font-medium rounded-lg transition-all shadow-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Trigger Improvement Suggestions
              </button>
              <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export for Quality
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <select
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option>Today</option>
                <option>Yesterday</option>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>This Month</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-gray-400" />
              <select
                value={selectedClinic}
                onChange={(e) => setSelectedClinic(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option>All Clinics</option>
                <option>General Medicine</option>
                <option>Cardiology</option>
                <option>Pediatrics</option>
                <option>Dermatology</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-400" />
              <select
                value={selectedProvider}
                onChange={(e) => setSelectedProvider(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option>All Providers</option>
                <option>Dr. Sharma</option>
                <option>Dr. Patel</option>
                <option>Dr. Mehta</option>
                <option>Dr. Reddy</option>
              </select>
            </div>

            <button className="px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Filter className="w-4 h-4" />
              More Filters
            </button>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-2 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'overview'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('compliance')}
              className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'compliance'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Compliance
            </button>
            <button
              onClick={() => setActiveTab('quality')}
              className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'quality'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Quality
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1800px] mx-auto px-6 py-6">
        {activeTab === 'overview' && (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-5 gap-4 mb-6">
              {kpiData.map((kpi) => (
                <div
                  key={kpi.id}
                  className={`bg-white border-2 rounded-xl p-5 shadow-card hover:shadow-card-hover transition-all ${getStatusColor(
                    kpi.status
                  )}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="text-xs text-gray-500 mb-1">{kpi.label}</div>
                      <div className="text-3xl font-bold text-gray-900">
                        {kpi.current}
                        {kpi.unit}
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      {kpi.trend > 0 ? (
                        <TrendingUp className="w-5 h-5 text-teal-500" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-red-500" />
                      )}
                      <span
                        className={`text-xs font-medium ${kpi.trend > 0 ? 'text-teal-600' : 'text-red-600'}`}
                      >
                        {kpi.trend > 0 ? '+' : ''}
                        {kpi.trend}%
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-600">Target: {kpi.target}</span>
                    <Sparkline data={kpi.sparkline} status={kpi.status} />
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-medium ${kpi.status === 'good' ? 'text-teal-600' : kpi.status === 'warning' ? 'text-amber-600' : 'text-red-600'}`}>
                      {kpi.status === 'good' ? 'On Track' : kpi.status === 'warning' ? 'At Risk' : 'Critical'}
                    </span>
                    <button className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
                      View
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-3 gap-6 mb-6">
              {/* Visit Time Breakdown */}
              <div className="col-span-2 bg-white border border-gray-200 rounded-xl p-6 shadow-card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Visit Time Breakdown</h3>
                  <Clock className="w-5 h-5 text-gray-400" />
                </div>

                <div className="space-y-3">
                  {Object.entries(visitTimeBreakdown).map(([stage, data]) => (
                    <div key={stage} className="flex items-center gap-4">
                      <div className="w-32 text-sm font-medium text-gray-700 capitalize">
                        {stage.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-600">
                            {data.avg} mins (Target: {data.target} mins)
                          </span>
                          <span
                            className={`text-xs font-medium ${
                              data.avg <= data.target ? 'text-teal-600' : 'text-amber-600'
                            }`}
                          >
                            {data.avg <= data.target ? 'Within Target' : 'Over Target'}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              data.avg <= data.target
                                ? 'bg-gradient-to-r from-teal-500 to-teal-600'
                                : 'bg-gradient-to-r from-amber-500 to-amber-600'
                            }`}
                            style={{ width: `${Math.min((data.avg / data.target) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="w-16 text-right">
                        <span className="text-sm font-semibold text-gray-900">{data.avg}m</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Total Average Visit Time:{' '}
                    <span className="font-semibold text-gray-900">
                      {Object.values(visitTimeBreakdown).reduce((sum, d) => sum + d.avg, 0)} mins
                    </span>
                  </div>
                  <button className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1">
                    View Details
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Policy Scorecard */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Policy Scorecard</h3>
                  <Shield className="w-5 h-5 text-gray-400" />
                </div>

                <div className="space-y-3">
                  {policyScores.map((policy) => (
                    <div
                      key={policy.blId}
                      className={`p-3 border rounded-lg ${getStatusColor(policy.status)}`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-gray-700">{policy.label}</span>
                        {policy.status === 'good' ? (
                          <CheckCircle2 className="w-4 h-4 text-teal-600" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-amber-600" />
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-gray-900">{policy.compliance}%</span>
                        <span className="text-xs text-gray-600">{policy.violations} violations</span>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="mt-4 w-full px-4 py-2 bg-primary-50 hover:bg-primary-100 text-primary-600 text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-2">
                  <Activity className="w-4 h-4" />
                  View Workflow
                </button>
              </div>
            </div>

            {/* Patient Feedback Feed */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-gray-400" />
                  <h3 className="text-lg font-semibold text-gray-900">Patient Voice</h3>
                </div>
                <button className="text-sm font-medium text-primary-600 hover:text-primary-700">
                  View All
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {patientFeedback.map((feedback) => (
                  <div
                    key={feedback.id}
                    className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{feedback.patientName}</div>
                        <div className="text-xs text-gray-500">Visit #{feedback.visitId}</div>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={`text-lg ${
                              i < feedback.rating ? 'text-amber-400' : 'text-gray-300'
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{feedback.comment}</p>
                    <div className="text-xs text-gray-500">{feedback.timestamp}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'compliance' && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-card overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Patient-Level Compliance</h3>
              <p className="text-sm text-gray-600 mt-1">Real-time compliance tracking for all visits</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Visit ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Patient Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Clinic
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Provider
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Wait Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Triage Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Doc Complete
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Satisfaction
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {mockPatientData.map((patient) => (
                    <tr key={patient.visitId} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-mono text-primary-600">{patient.visitId}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900">{patient.patientName}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-700">{patient.clinic}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-700">{patient.provider}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`text-sm font-medium ${
                            patient.waitTime <= 20 ? 'text-teal-600' : 'text-red-600'
                          }`}
                        >
                          {patient.waitTime} min
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`text-sm font-medium ${
                            patient.triageTime <= 10 ? 'text-teal-600' : 'text-amber-600'
                          }`}
                        >
                          {patient.triageTime} min
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {patient.docComplete ? (
                          <CheckCircle2 className="w-5 h-5 text-teal-600" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-red-600" />
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900">{patient.satisfaction}%</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 border rounded-full text-xs font-medium ${getComplianceColor(
                            patient.compliance
                          )}`}
                        >
                          {getComplianceIcon(patient.compliance)}
                          {patient.compliance === 'compliant'
                            ? 'Compliant'
                            : patient.compliance === 'warning'
                            ? 'Warning'
                            : 'Non-Compliant'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1">
                          View
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'quality' && (
          <div className="grid grid-cols-2 gap-6">
            {/* Quality Metrics */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quality Metrics</h3>

              <div className="space-y-4">
                <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Patient Safety Score</span>
                    <span className="text-2xl font-bold text-teal-600">9.4/10</span>
                  </div>
                  <div className="w-full h-2 bg-teal-200 rounded-full overflow-hidden">
                    <div className="w-[94%] h-full bg-teal-600 rounded-full"></div>
                  </div>
                </div>

                <div className="p-4 bg-primary-50 border border-primary-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Clinical Accuracy</span>
                    <span className="text-2xl font-bold text-primary-600">97%</span>
                  </div>
                  <div className="w-full h-2 bg-primary-200 rounded-full overflow-hidden">
                    <div className="w-[97%] h-full bg-primary-600 rounded-full"></div>
                  </div>
                </div>

                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Protocol Adherence</span>
                    <span className="text-2xl font-bold text-amber-600">92%</span>
                  </div>
                  <div className="w-full h-2 bg-amber-200 rounded-full overflow-hidden">
                    <div className="w-[92%] h-full bg-amber-600 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Improvement Opportunities */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Improvement Suggestions</h3>

              <div className="space-y-3">
                <div className="p-4 border-l-4 border-amber-500 bg-amber-50 rounded-r-lg">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-amber-600 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900 mb-1">
                        Reduce Triage Wait Time
                      </div>
                      <p className="text-xs text-gray-700 mb-2">
                        Consider adding a nurse during peak hours (10-12 AM) to maintain &lt;10 min triage
                        completion rate.
                      </p>
                      <button className="text-xs font-medium text-amber-700 hover:text-amber-800">
                        View Analysis →
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-4 border-l-4 border-primary-500 bg-primary-50 rounded-r-lg">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-primary-600 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900 mb-1">
                        Documentation Templates
                      </div>
                      <p className="text-xs text-gray-700 mb-2">
                        Implement smart templates for common complaints to improve documentation completeness.
                      </p>
                      <button className="text-xs font-medium text-primary-700 hover:text-primary-800">
                        View Analysis →
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-4 border-l-4 border-teal-500 bg-teal-50 rounded-r-lg">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-teal-600 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900 mb-1">
                        Patient Education Automation
                      </div>
                      <p className="text-xs text-gray-700 mb-2">
                        Auto-generate condition-specific education materials to save 5+ minutes per visit.
                      </p>
                      <button className="text-xs font-medium text-teal-700 hover:text-teal-800">
                        View Analysis →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
