import React, { useState } from 'react';
import {
  Activity,
  Heart,
  Thermometer,
  Wind,
  Droplet,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Bot,
  User,
  Sparkles,
  Zap,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface VitalSigns {
  id: string;
  patientName: string;
  room: string;
  bp: string;
  hr: number;
  rr: number;
  temp: number;
  spo2: number;
  ews: number;
  lastUpdate: string;
  status: 'critical' | 'warning' | 'normal';
  trend: 'up' | 'down' | 'stable';
  nextDue: string;
  acuity: 'high' | 'medium' | 'low';
}

interface VitalTrend {
  time: string;
  bp_sys: number;
  bp_dia: number;
  hr: number;
  spo2: number;
  ews: number;
}

const patientsData: VitalSigns[] = [
  {
    id: 'PT-001',
    patientName: 'Ahmed Al-Mansouri',
    room: '412-A',
    bp: '168/95',
    hr: 105,
    rr: 24,
    temp: 38.2,
    spo2: 93,
    ews: 7,
    lastUpdate: '09:15',
    status: 'critical',
    trend: 'up',
    nextDue: '10:15',
    acuity: 'high',
  },
  {
    id: 'PT-002',
    patientName: 'Fatima Hassan',
    room: '408-B',
    bp: '142/88',
    hr: 92,
    rr: 20,
    temp: 37.8,
    spo2: 96,
    ews: 4,
    lastUpdate: '09:00',
    status: 'warning',
    trend: 'stable',
    nextDue: '11:00',
    acuity: 'medium',
  },
  {
    id: 'PT-003',
    patientName: 'Mohammed Khalid',
    room: '415-A',
    bp: '125/78',
    hr: 72,
    rr: 16,
    temp: 36.8,
    spo2: 98,
    ews: 1,
    lastUpdate: '08:45',
    status: 'normal',
    trend: 'stable',
    nextDue: '12:45',
    acuity: 'low',
  },
  {
    id: 'PT-004',
    patientName: 'Sara Abdullah',
    room: '410-A',
    bp: '135/82',
    hr: 88,
    rr: 18,
    temp: 37.2,
    spo2: 97,
    ews: 2,
    lastUpdate: '09:10',
    status: 'normal',
    trend: 'down',
    nextDue: '13:10',
    acuity: 'low',
  },
];

const trendData: VitalTrend[] = [
  { time: '06:00', bp_sys: 152, bp_dia: 88, hr: 98, spo2: 94, ews: 5 },
  { time: '07:00', bp_sys: 158, bp_dia: 92, hr: 102, spo2: 93, ews: 6 },
  { time: '08:00', bp_sys: 162, bp_dia: 94, hr: 103, spo2: 93, ews: 6 },
  { time: '09:00', bp_sys: 168, bp_dia: 95, hr: 105, spo2: 93, ews: 7 },
];

export default function IPVitalSignsHub() {
  const [selectedPatient, setSelectedPatient] = useState<string | null>('PT-001');
  const [expandedPatient, setExpandedPatient] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical':
        return 'border-red-200 bg-red-50';
      case 'warning':
        return 'border-amber-200 bg-amber-50';
      case 'normal':
        return 'border-teal-200 bg-teal-50';
      default:
        return 'border-gray-200 bg-white';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'critical':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'warning':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'normal':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getEWSColor = (ews: number) => {
    if (ews >= 7) return 'bg-red-500 text-white';
    if (ews >= 5) return 'bg-amber-500 text-white';
    if (ews >= 3) return 'bg-yellow-500 text-white';
    return 'bg-teal-500 text-white';
  };

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-red-600" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-teal-600" />;
    return <Activity className="w-4 h-4 text-gray-400" />;
  };

  const selectedPatientData = patientsData.find((p) => p.id === selectedPatient);

  const ewsCounts = {
    critical: patientsData.filter((p) => p.ews >= 7).length,
    warning: patientsData.filter((p) => p.ews >= 5 && p.ews < 7).length,
    stable: patientsData.filter((p) => p.ews <= 2).length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Vital Signs Hub</h1>
                <p className="text-sm text-gray-600">Auto-capture & EWS Monitor</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
              <Bot className="w-4 h-4" />
              AI Predict Deterioration
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 py-6 space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-gray-700">Critical (EWS ≥7)</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{ewsCounts.critical}</span>
            </div>
            <p className="text-xs text-gray-600">Immediate assessment required</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">Warning (EWS 5-6)</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{ewsCounts.warning}</span>
            </div>
            <p className="text-xs text-gray-600">Close monitoring needed</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-medium text-gray-700">Stable (EWS 0-2)</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{ewsCounts.stable}</span>
            </div>
            <p className="text-xs text-gray-600">Routine monitoring</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-3">
            {patientsData.map((patient) => (
              <div
                key={patient.id}
                className={`border rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden ${getStatusColor(
                  patient.status
                )}`}
              >
                <div className="p-4">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-mono text-gray-400">{patient.id}</span>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${getEWSColor(
                            patient.ews
                          )}`}
                        >
                          EWS {patient.ews}
                        </span>
                        {getTrendIcon(patient.trend)}
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusBadge(
                            patient.status
                          )}`}
                        >
                          {patient.status.toUpperCase()}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {patient.patientName}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {patient.room} • Last: {patient.lastUpdate} • Next: {patient.nextDue}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        setExpandedPatient(expandedPatient === patient.id ? null : patient.id)
                      }
                      className="p-2 hover:bg-white/50 rounded-lg transition-colors"
                    >
                      {expandedPatient === patient.id ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-5 gap-3 mb-3">
                    <div className="bg-white border border-gray-200 rounded-lg p-2">
                      <div className="flex items-center gap-1 mb-1">
                        <Activity className="w-3 h-3 text-gray-600" />
                        <p className="text-xs text-gray-600 font-medium">BP</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">{patient.bp}</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-2">
                      <div className="flex items-center gap-1 mb-1">
                        <Heart className="w-3 h-3 text-gray-600" />
                        <p className="text-xs text-gray-600 font-medium">HR</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">{patient.hr}</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-2">
                      <div className="flex items-center gap-1 mb-1">
                        <Wind className="w-3 h-3 text-gray-600" />
                        <p className="text-xs text-gray-600 font-medium">RR</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">{patient.rr}</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-2">
                      <div className="flex items-center gap-1 mb-1">
                        <Thermometer className="w-3 h-3 text-gray-600" />
                        <p className="text-xs text-gray-600 font-medium">Temp</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">{patient.temp}°C</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-2">
                      <div className="flex items-center gap-1 mb-1">
                        <Droplet className="w-3 h-3 text-gray-600" />
                        <p className="text-xs text-gray-600 font-medium">SpO2</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">{patient.spo2}%</p>
                    </div>
                  </div>

                  {patient.status === 'critical' && (
                    <div className="mb-3 p-3 bg-red-100 border border-red-300 rounded-lg">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-700 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-red-900 mb-1">Critical Alert</p>
                          <p className="text-xs text-red-800">
                            Rapid response team notified. Reassess in 1 hour.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                        <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                          <User className="w-4 h-4 text-white" />
                        </div>
                        <span>Nurse Action</span>
                      </div>

                      <button
                        onClick={() => setSelectedPatient(patient.id)}
                        className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                      >
                        Update Vitals Now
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
                          EWS Calculator
                        </div>
                        <div className="text-xs text-gray-600">
                          Auto-monitoring & deterioration prediction
                        </div>
                      </div>
                    </div>
                  </div>

                  {expandedPatient === patient.id && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-3">24-Hour Trend</h4>
                          <div className="h-32 bg-white border border-gray-200 rounded-lg flex items-end justify-around p-2 gap-1">
                            {trendData.map((trend, idx) => (
                              <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                                <div
                                  className="w-full bg-gradient-to-t from-primary-500 to-primary-400 rounded-t"
                                  style={{
                                    height: `${(trend.ews / 10) * 100}%`,
                                    minHeight: '20%',
                                  }}
                                />
                                <p className="text-xs text-gray-600 font-medium">{trend.time}</p>
                              </div>
                            ))}
                          </div>
                          <p className="text-xs text-gray-600 mt-2 text-center">
                            EWS Score Over Time
                          </p>
                        </div>

                        <div className="space-y-3">
                          <div className="p-3 bg-gradient-to-br from-primary-50 to-primary-100 border-2 border-primary-200 rounded-xl">
                            <div className="flex items-center gap-2 mb-2">
                              <Sparkles className="w-4 h-4 text-primary-600" />
                              <span className="text-xs font-semibold text-gray-900">
                                AI Prediction
                              </span>
                            </div>
                            <p className="text-xs text-gray-700 mb-2">
                              <span className="font-semibold">85% probability</span> of continued
                              deterioration in next 2 hours if untreated.
                            </p>
                            <p className="text-xs text-gray-600">
                              Recommend: Increase monitoring to Q1H, consider physician review.
                            </p>
                          </div>

                          <button className="w-full px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                            <Zap className="w-4 h-4" />
                            Activate Rapid Response
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            {selectedPatientData && (
              <div className="bg-white border border-gray-200 rounded-xl shadow-card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {selectedPatientData.patientName}
                </h3>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-gray-600 mb-2 font-medium">Vital Signs Trend</p>
                    <div className="space-y-2">
                      {[
                        { label: 'BP', value: selectedPatientData.bp, icon: Activity },
                        { label: 'HR', value: `${selectedPatientData.hr} bpm`, icon: Heart },
                        { label: 'RR', value: `${selectedPatientData.rr} /min`, icon: Wind },
                        {
                          label: 'Temp',
                          value: `${selectedPatientData.temp}°C`,
                          icon: Thermometer,
                        },
                        { label: 'SpO2', value: `${selectedPatientData.spo2}%`, icon: Droplet },
                      ].map((vital, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                        >
                          <div className="flex items-center gap-2">
                            <vital.icon className="w-4 h-4 text-gray-600" />
                            <span className="text-sm text-gray-700">{vital.label}</span>
                          </div>
                          <span className="text-sm font-semibold text-gray-900">
                            {vital.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Bot className="w-4 h-4 text-primary-600" />
                      <span className="text-xs font-semibold text-primary-600">Smart Schedule</span>
                    </div>
                    <div className="space-y-1 text-xs text-gray-700">
                      <div className="flex justify-between">
                        <span>Next vitals check</span>
                        <span className="font-semibold">{selectedPatientData.nextDue}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Medication due</span>
                        <span className="font-semibold">10:30</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Physician round</span>
                        <span className="font-semibold">11:00</span>
                      </div>
                    </div>
                  </div>

                  <button className="w-full px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                    View Full History
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
