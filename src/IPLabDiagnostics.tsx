import React, { useState } from 'react';
import {
  FlaskConical,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
  Bell,
  Download,
  Send,
  Calendar,
  User,
  Bot,
  Zap,
  Activity,
  Droplet,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';

interface LabResult {
  id: string;
  testName: string;
  value: string;
  unit: string;
  referenceRange: string;
  status: 'critical' | 'abnormal' | 'normal';
  trend: 'up' | 'down' | 'stable';
  resultTime: string;
  previousValue?: string;
}

interface PatientLabs {
  id: string;
  name: string;
  room: string;
  mrn: string;
  pendingOrders: LabOrder[];
  recentResults: LabResult[];
  criticalAlerts: CriticalAlert[];
}

interface LabOrder {
  id: string;
  testName: string;
  orderTime: string;
  priority: 'stat' | 'urgent' | 'routine';
  status: 'pending' | 'collected' | 'in-lab' | 'resulted';
  specimenType: string;
  collectionTime?: string;
  expectedResultTime?: string;
}

interface CriticalAlert {
  id: string;
  testName: string;
  value: string;
  severity: 'critical' | 'panic';
  notified: boolean;
  notificationTime?: string;
}

const labPatients: PatientLabs[] = [
  {
    id: 'PT-001',
    name: 'Ahmed Al-Mansouri',
    room: '412-A',
    mrn: '12345678',
    pendingOrders: [
      { id: 'ORD-001', testName: 'Blood Culture', orderTime: '08:30', priority: 'stat', status: 'pending', specimenType: 'Blood', expectedResultTime: '48-72 hours' },
      { id: 'ORD-002', testName: 'CBC with Diff', orderTime: '09:00', priority: 'routine', status: 'collected', specimenType: 'Blood', collectionTime: '09:15' },
    ],
    recentResults: [
      { id: 'RES-001', testName: 'WBC', value: '14.5', unit: 'K/uL', referenceRange: '4.5-11.0', status: 'abnormal', trend: 'up', resultTime: '2 hours ago', previousValue: '12.8' },
      { id: 'RES-002', testName: 'Hemoglobin', value: '11.2', unit: 'g/dL', referenceRange: '13.5-17.5', status: 'abnormal', trend: 'down', resultTime: '2 hours ago', previousValue: '12.1' },
      { id: 'RES-003', testName: 'Platelets', value: '245', unit: 'K/uL', referenceRange: '150-400', status: 'normal', trend: 'stable', resultTime: '2 hours ago' },
      { id: 'RES-004', testName: 'Creatinine', value: '1.8', unit: 'mg/dL', referenceRange: '0.7-1.3', status: 'abnormal', trend: 'up', resultTime: '2 hours ago', previousValue: '1.5' },
      { id: 'RES-005', testName: 'Glucose', value: '185', unit: 'mg/dL', referenceRange: '70-100', status: 'abnormal', trend: 'stable', resultTime: '2 hours ago' },
      { id: 'RES-006', testName: 'Sodium', value: '138', unit: 'mEq/L', referenceRange: '136-145', status: 'normal', trend: 'stable', resultTime: '2 hours ago' },
    ],
    criticalAlerts: [
      { id: 'ALT-001', testName: 'Potassium', value: '5.8 mEq/L', severity: 'critical', notified: false },
    ],
  },
  {
    id: 'PT-002',
    name: 'Fatima Hassan',
    room: '408-B',
    mrn: '87654321',
    pendingOrders: [],
    recentResults: [
      { id: 'RES-101', testName: 'WBC', value: '7.2', unit: 'K/uL', referenceRange: '4.5-11.0', status: 'normal', trend: 'stable', resultTime: '4 hours ago' },
      { id: 'RES-102', testName: 'Hemoglobin', value: '13.5', unit: 'g/dL', referenceRange: '12.0-16.0', status: 'normal', trend: 'stable', resultTime: '4 hours ago' },
    ],
    criticalAlerts: [],
  },
];

const diagnosticTests = [
  { id: 'DX-001', patientName: 'Ahmed Al-Mansouri', room: '412-A', test: 'Chest X-Ray', scheduledTime: '10:30', status: 'scheduled', prep: 'NPO after midnight' },
  { id: 'DX-002', patientName: 'Mohammed Khalid', room: '415-A', test: 'CT Scan Abdomen', scheduledTime: '14:00', status: 'pending-transport', prep: 'IV contrast consent signed' },
];

export default function IPLabDiagnostics() {
  const [selectedPatient, setSelectedPatient] = useState<string>(labPatients[0].id);
  const [activeTab, setActiveTab] = useState<'results' | 'pending' | 'diagnostics'>('results');
  const [expandedPatient, setExpandedPatient] = useState<string | null>(null);

  const patient = labPatients.find(p => p.id === selectedPatient);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', badge: 'bg-red-500' };
      case 'abnormal': return { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', badge: 'bg-amber-500' };
      case 'normal': return { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-700', badge: 'bg-teal-500' };
      default: return { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-700', badge: 'bg-gray-500' };
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'stat': return 'bg-red-500 text-white';
      case 'urgent': return 'bg-amber-500 text-white';
      case 'routine': return 'bg-blue-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-red-600" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-blue-600" />;
    return <Activity className="w-4 h-4 text-gray-400" />;
  };

  if (!patient) return null;

  const criticalCount = labPatients.reduce((acc, p) => acc + p.criticalAlerts.length, 0);
  const pendingCount = labPatients.reduce((acc, p) => acc + p.pendingOrders.filter(o => o.status === 'pending' || o.status === 'collected').length, 0);
  const abnormalCount = labPatients.reduce((acc, p) => acc + p.recentResults.filter(r => r.status === 'abnormal' || r.status === 'critical').length, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <FlaskConical className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Lab & Diagnostics</h1>
                <p className="text-sm text-gray-600">Results & Coordination</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm font-semibold shadow-sm">
                <Download className="w-4 h-4" />
                Export Results
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
                <Bot className="w-4 h-4" />
                AI Interpret Results
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 py-6 space-y-6">
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-gray-700">Critical Results</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{criticalCount}</span>
            </div>
            <p className="text-xs text-gray-600">Immediate notification</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">Abnormal Results</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{abnormalCount}</span>
            </div>
            <p className="text-xs text-gray-600">Outside reference range</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Pending Labs</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{pendingCount}</span>
            </div>
            <p className="text-xs text-gray-600">Awaiting results</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary-600" />
                <span className="text-sm font-medium text-gray-700">Scheduled Tests</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{diagnosticTests.length}</span>
            </div>
            <p className="text-xs text-gray-600">Imaging & procedures</p>
          </div>
        </div>

        {patient.criticalAlerts.length > 0 && (
          <div className="bg-red-50 border-2 border-red-300 rounded-xl p-6 shadow-card animate-pulse">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Bell className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-red-900 mb-3">CRITICAL LAB ALERT</h3>
                {patient.criticalAlerts.map((alert) => (
                  <div key={alert.id} className="bg-white border border-red-200 rounded-lg p-4 mb-3">
                    <p className="font-semibold text-gray-900 mb-1">{alert.testName}: {alert.value}</p>
                    <p className="text-sm text-red-800">Requires immediate physician notification</p>
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <span>Nurse Action</span>
                    </div>

                    <button className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                      <Send className="w-4 h-4" />
                      Notify Physician Now
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                      <span>AI Agent</span>
                    </div>

                    <div className="p-3 bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-xl">
                      <div className="text-xs font-semibold text-primary-600 mb-1">
                        Alert Tracker
                      </div>
                      <div className="text-xs text-gray-600">
                        Auto-notification & documentation
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-3 gap-6">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">Patient List</h2>
            {labPatients.map((pt) => (
              <div
                key={pt.id}
                className={`border rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden cursor-pointer ${
                  selectedPatient === pt.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="p-4" onClick={() => setSelectedPatient(pt.id)}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono text-gray-400">{pt.id}</span>
                        {pt.criticalAlerts.length > 0 && (
                          <div className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold animate-pulse">
                            {pt.criticalAlerts.length}
                          </div>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">{pt.name}</h3>
                      <p className="text-sm text-gray-600">{pt.room} • MRN: {pt.mrn}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedPatient(expandedPatient === pt.id ? null : pt.id);
                      }}
                      className="p-2 hover:bg-white/50 rounded-lg transition-colors"
                    >
                      {expandedPatient === pt.id ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2">
                      <p className="text-gray-600 mb-0.5">Pending Labs</p>
                      <p className="font-semibold text-gray-900">{pt.pendingOrders.length}</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2">
                      <p className="text-gray-600 mb-0.5">Recent Results</p>
                      <p className="font-semibold text-gray-900">{pt.recentResults.length}</p>
                    </div>
                  </div>
                </div>

                {expandedPatient === pt.id && (
                  <div className="px-4 pb-4 border-t border-gray-200 pt-3 bg-gray-50">
                    <div className="space-y-2 text-xs">
                      <div>
                        <p className="text-gray-600 mb-1">Abnormal Results</p>
                        <p className="text-gray-900 font-medium">
                          {pt.recentResults.filter(r => r.status !== 'normal').length} of {pt.recentResults.length}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600 mb-1">Last Result Time</p>
                        <p className="text-gray-900 font-medium">
                          {pt.recentResults[0]?.resultTime || 'N/A'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="col-span-2 space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl shadow-card overflow-hidden">
              <div className="p-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-mono text-gray-400">{patient.id}</span>
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-1">{patient.name}</h2>
                    <p className="text-sm text-gray-600">{patient.room} • MRN: {patient.mrn}</p>
                  </div>
                  <button className="px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    AI Analysis
                  </button>
                </div>

                <div className="flex items-center gap-2 mb-4 border-b border-gray-200">
                  <button
                    onClick={() => setActiveTab('results')}
                    className={`px-4 py-2 text-sm font-medium transition-all rounded-t-lg ${
                      activeTab === 'results'
                        ? 'text-primary-600 bg-primary-50 border-b-2 border-primary-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    Lab Results
                  </button>
                  <button
                    onClick={() => setActiveTab('pending')}
                    className={`px-4 py-2 text-sm font-medium transition-all rounded-t-lg flex items-center gap-2 ${
                      activeTab === 'pending'
                        ? 'text-primary-600 bg-primary-50 border-b-2 border-primary-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    Pending Orders
                    {patient.pendingOrders.length > 0 && (
                      <span className="px-2 py-0.5 bg-amber-500 text-white rounded-full text-xs font-bold">
                        {patient.pendingOrders.length}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab('diagnostics')}
                    className={`px-4 py-2 text-sm font-medium transition-all rounded-t-lg ${
                      activeTab === 'diagnostics'
                        ? 'text-primary-600 bg-primary-50 border-b-2 border-primary-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    Diagnostics
                  </button>
                </div>

                {activeTab === 'results' && (
                  <div className="space-y-3">
                    {patient.recentResults.length === 0 ? (
                      <div className="text-center py-12">
                        <FlaskConical className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">No recent lab results</p>
                      </div>
                    ) : (
                      patient.recentResults.map((result) => {
                        const colors = getStatusColor(result.status);
                        return (
                          <div
                            key={result.id}
                            className={`border rounded-xl p-4 ${colors.border} ${colors.bg}`}
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <h3 className="font-semibold text-gray-900 text-lg mb-1">{result.testName}</h3>
                                <p className="text-sm text-gray-600">Resulted: {result.resultTime}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                {getTrendIcon(result.trend)}
                                <div className={`px-3 py-1 rounded-full text-xs font-bold ${colors.badge} text-white`}>
                                  {result.status.toUpperCase()}
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-3 gap-3 mb-3">
                              <div className="bg-white rounded-lg p-3 border border-gray-200">
                                <p className="text-xs text-gray-600 mb-1">Current Value</p>
                                <p className="text-2xl font-bold text-gray-900">{result.value}</p>
                                <p className="text-xs text-gray-600">{result.unit}</p>
                              </div>
                              <div className="bg-white rounded-lg p-3 border border-gray-200">
                                <p className="text-xs text-gray-600 mb-1">Reference Range</p>
                                <p className="text-sm font-semibold text-gray-900">{result.referenceRange}</p>
                                <p className="text-xs text-gray-600">{result.unit}</p>
                              </div>
                              {result.previousValue && (
                                <div className="bg-white rounded-lg p-3 border border-gray-200">
                                  <p className="text-xs text-gray-600 mb-1">Previous</p>
                                  <div className="flex items-center gap-2">
                                    <p className="text-lg font-semibold text-gray-700">{result.previousValue}</p>
                                    <ArrowRight className="w-4 h-4 text-gray-400" />
                                    <p className="text-lg font-bold text-gray-900">{result.value}</p>
                                  </div>
                                </div>
                              )}
                            </div>

                            {result.status !== 'normal' && (
                              <div className={`bg-white border ${colors.border} rounded-lg p-3`}>
                                <p className="text-xs font-semibold text-gray-900 mb-1 flex items-center gap-1">
                                  <Bot className="w-3 h-3" />
                                  Clinical Significance
                                </p>
                                <p className="text-sm text-gray-700">
                                  {result.testName === 'WBC' && 'Elevated WBC may indicate infection or inflammatory process.'}
                                  {result.testName === 'Hemoglobin' && 'Low hemoglobin suggests anemia. Consider transfusion if symptomatic.'}
                                  {result.testName === 'Creatinine' && 'Elevated creatinine indicates impaired renal function. Monitor fluid status.'}
                                  {result.testName === 'Glucose' && 'Hyperglycemia detected. Review insulin orders and glucose management protocol.'}
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                )}

                {activeTab === 'pending' && (
                  <div className="space-y-3">
                    {patient.pendingOrders.length === 0 ? (
                      <div className="text-center py-12">
                        <CheckCircle2 className="w-16 h-16 text-teal-500 mx-auto mb-4" />
                        <p className="text-gray-500">No pending lab orders</p>
                      </div>
                    ) : (
                      patient.pendingOrders.map((order) => (
                        <div
                          key={order.id}
                          className="border border-gray-200 rounded-xl p-4 bg-white shadow-card hover:shadow-card-hover transition-all"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-semibold text-gray-900 text-lg">{order.testName}</h3>
                                <span className={`px-2 py-1 rounded-full text-xs font-bold ${getPriorityColor(order.priority)}`}>
                                  {order.priority.toUpperCase()}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600">Ordered: {order.orderTime}</p>
                            </div>
                            <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                              order.status === 'pending' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                              order.status === 'collected' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                              order.status === 'in-lab' ? 'bg-primary-100 text-primary-700 border border-primary-200' :
                              'bg-teal-100 text-teal-700 border border-teal-200'
                            }`}>
                              {order.status.toUpperCase()}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3 mb-3">
                            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                              <p className="text-xs text-gray-600 mb-1">Specimen Type</p>
                              <p className="font-medium text-gray-900">{order.specimenType}</p>
                            </div>
                            {order.expectedResultTime && (
                              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                                <p className="text-xs text-gray-600 mb-1">Expected Results</p>
                                <p className="font-medium text-gray-900">{order.expectedResultTime}</p>
                              </div>
                            )}
                          </div>

                          {order.collectionTime && (
                            <div className="bg-teal-50 border border-teal-200 rounded-lg p-3 mb-3">
                              <p className="text-xs font-semibold text-teal-900 flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" />
                                Specimen collected at {order.collectionTime}
                              </p>
                            </div>
                          )}

                          {order.status === 'pending' && (
                            <button className="w-full px-4 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                              <Droplet className="w-4 h-4" />
                              Mark as Collected
                            </button>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeTab === 'diagnostics' && (
                  <div className="space-y-3">
                    {diagnosticTests.map((test) => (
                      <div
                        key={test.id}
                        className="border border-gray-200 rounded-xl p-4 bg-white shadow-card hover:shadow-card-hover transition-all"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 text-lg mb-1">{test.test}</h3>
                            <p className="text-sm text-gray-600">
                              {test.patientName} • {test.room}
                            </p>
                          </div>
                          <div className={`px-3 py-1 rounded-full text-xs font-bold border ${
                            test.status === 'scheduled' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                            test.status === 'pending-transport' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                            'bg-teal-50 text-teal-700 border-teal-200'
                          }`}>
                            {test.status.toUpperCase().replace('-', ' ')}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mb-3">
                          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                            <p className="text-xs text-gray-600 mb-1">Scheduled Time</p>
                            <p className="font-medium text-gray-900 flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              {test.scheduledTime}
                            </p>
                          </div>
                          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                            <p className="text-xs text-gray-600 mb-1">Preparation</p>
                            <p className="font-medium text-gray-900">{test.prep}</p>
                          </div>
                        </div>

                        {test.status === 'pending-transport' && (
                          <button className="w-full px-4 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                            <Zap className="w-4 h-4" />
                            Request Transport
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
