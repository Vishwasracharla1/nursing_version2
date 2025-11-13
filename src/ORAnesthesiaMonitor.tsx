import React, { useState } from 'react';
import {
  Activity,
  Heart,
  Wind,
  Thermometer,
  Droplets,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  CheckCircle2,
  Clock,
  User,
  Bot,
  Pill,
  Syringe,
  Plus,
  FileText,
  Printer,
  Phone,
  Eye,
  Shield,
} from 'lucide-react';

interface Vital {
  id: string;
  name: string;
  value: string;
  unit: string;
  normal: string;
  status: 'normal' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
  icon: any;
  color: string;
}

interface Medication {
  id: string;
  name: string;
  dose: string;
  route: string;
  time: string;
  givenBy: string;
}

interface FluidBalance {
  input: number;
  output: number;
  balance: number;
}

interface Patient {
  id: string;
  name: string;
  mrn: string;
  age: number;
  weight: number;
  procedure: string;
  surgeon: string;
  roomNumber: string;
  anesthesiaType: string;
  startTime: string;
  duration: number;
}

const samplePatients: Patient[] = [
  {
    id: 'P001',
    name: 'Ahmed Al-Mansouri',
    mrn: '12345678',
    age: 58,
    weight: 82,
    procedure: 'Right Total Knee Arthroplasty',
    surgeon: 'Dr. Mohammed Ali',
    roomNumber: 'OR-3',
    anesthesiaType: 'Spinal + Sedation',
    startTime: '08:15',
    duration: 135,
  },
  {
    id: 'P002',
    name: 'Fatima Hassan',
    mrn: '87654321',
    age: 48,
    weight: 68,
    procedure: 'Laparoscopic Cholecystectomy',
    surgeon: 'Dr. Sarah Khan',
    roomNumber: 'OR-2',
    anesthesiaType: 'General',
    startTime: '10:30',
    duration: 75,
  },
  {
    id: 'P003',
    name: 'Mohammed Khalid',
    mrn: '11223344',
    age: 71,
    weight: 75,
    procedure: 'Coronary Artery Bypass Graft',
    surgeon: 'Dr. Ali Abdullah',
    roomNumber: 'OR-1',
    anesthesiaType: 'General + Arterial Line',
    startTime: '07:05',
    duration: 285,
  },
];

const vitalTemplate: Vital[] = [
  { id: 'hr', name: 'Heart Rate', value: '78', unit: 'bpm', normal: '60-100', status: 'normal', trend: 'stable', icon: Heart, color: 'red' },
  { id: 'bp', name: 'Blood Pressure', value: '128/82', unit: 'mmHg', normal: '<140/90', status: 'normal', trend: 'stable', icon: Activity, color: 'red' },
  { id: 'spo2', name: 'SpO₂', value: '98', unit: '%', normal: '>95', status: 'normal', trend: 'stable', icon: Wind, color: 'teal' },
  { id: 'etco2', name: 'EtCO₂', value: '38', unit: 'mmHg', normal: '35-45', status: 'normal', trend: 'stable', icon: Wind, color: 'blue' },
  { id: 'temp', name: 'Temperature', value: '36.8', unit: '°C', normal: '36-37.5', status: 'normal', trend: 'stable', icon: Thermometer, color: 'orange' },
  { id: 'map', name: 'MAP', value: '97', unit: 'mmHg', normal: '70-100', status: 'normal', trend: 'stable', icon: Activity, color: 'purple' },
];

const medicationHistory: Medication[] = [
  { id: 'M001', name: 'Propofol', dose: '200mg', route: 'IV', time: '08:15', givenBy: 'Dr. Fatima' },
  { id: 'M002', name: 'Fentanyl', dose: '100mcg', route: 'IV', time: '08:20', givenBy: 'Dr. Fatima' },
  { id: 'M003', name: 'Rocuronium', dose: '50mg', route: 'IV', time: '08:22', givenBy: 'Dr. Fatima' },
  { id: 'M004', name: 'Cefazolin', dose: '2g', route: 'IV', time: '08:10', givenBy: 'Dr. Fatima' },
];

export default function ORAnesthesiaMonitor() {
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [vitals] = useState<Vital[]>(vitalTemplate);
  const [medications] = useState<Medication[]>(medicationHistory);
  const [fluids] = useState<FluidBalance>({ input: 1250, output: 450, balance: 800 });

  const patient = samplePatients.find(p => p.id === selectedPatient);

  const criticalVitals = vitals.filter(v => v.status === 'critical').length;
  const warningVitals = vitals.filter(v => v.status === 'warning').length;

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Anesthesia Monitor</h1>
                <p className="text-sm text-gray-500">Real-time vital signs & medication tracking</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <Printer className="w-4 h-4" />
                Print
              </button>
              <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <Bot className="w-4 h-4" />
                AI Assistant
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
                <Activity className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Active Cases</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{samplePatients.length}</span>
            </div>
            <p className="text-xs text-gray-500">Currently monitoring</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">Stable</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{vitals.filter(v => v.status === 'normal').length}</span>
            </div>
            <p className="text-xs text-gray-500">All vitals normal</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">Warnings</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{warningVitals}</span>
            </div>
            <p className="text-xs text-gray-500">Need attention</p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-700">Compliance</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">100%</span>
            </div>
            <p className="text-xs text-gray-500">Documentation</p>
          </div>
        </div>

        {!patient ? (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Patient to Monitor</h2>
              <div className="space-y-3">
                {samplePatients.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPatient(p.id)}
                    className="w-full text-left p-4 border-2 border-gray-200 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{p.name}</h3>
                          <span className="px-2 py-1 bg-purple-100 text-purple-700 border border-purple-200 rounded-lg text-xs font-bold">
                            {p.roomNumber}
                          </span>
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 border border-blue-200 rounded-lg text-xs font-bold">
                            {p.anesthesiaType}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{p.procedure}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {p.age}yo • {p.weight}kg • Started: {p.startTime} • Duration: {p.duration} min
                        </p>
                      </div>
                      <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                        <Activity className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 space-y-4">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-2xl font-bold text-gray-900">{patient.name}</h2>
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 border border-purple-200 rounded-lg text-sm font-bold">
                          {patient.roomNumber}
                        </span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 border border-blue-200 rounded-lg text-sm font-bold">
                          {patient.anesthesiaType}
                        </span>
                      </div>
                      <p className="text-lg text-gray-700 mb-2">{patient.procedure}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>MRN: {patient.mrn}</span>
                        <span>{patient.age} years • {patient.weight} kg</span>
                        <span>Started: {patient.startTime}</span>
                        <span className="font-bold">Duration: {patient.duration} min</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedPatient(null)}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                    >
                      Change Patient
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Vital Signs</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {vitals.map((vital) => {
                      const VitalIcon = vital.icon;
                      return (
                        <div
                          key={vital.id}
                          className={`p-6 rounded-xl border-2 ${
                            vital.status === 'critical'
                              ? 'bg-red-50 border-red-300'
                              : vital.status === 'warning'
                              ? 'bg-amber-50 border-amber-300'
                              : 'bg-white border-gray-200'
                          }`}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                              vital.color === 'red' ? 'bg-red-100' :
                              vital.color === 'teal' ? 'bg-teal-100' :
                              vital.color === 'blue' ? 'bg-blue-100' :
                              vital.color === 'orange' ? 'bg-orange-100' :
                              vital.color === 'purple' ? 'bg-purple-100' : 'bg-gray-100'
                            }`}>
                              <VitalIcon className={`w-6 h-6 ${
                                vital.color === 'red' ? 'text-red-600' :
                                vital.color === 'teal' ? 'text-teal-600' :
                                vital.color === 'blue' ? 'text-blue-600' :
                                vital.color === 'orange' ? 'text-orange-600' :
                                vital.color === 'purple' ? 'text-purple-600' : 'text-gray-600'
                              }`} />
                            </div>
                            <div className="flex items-center gap-1">
                              {vital.trend === 'up' && <TrendingUp className="w-4 h-4 text-red-500" />}
                              {vital.trend === 'down' && <TrendingDown className="w-4 h-4 text-blue-500" />}
                              {vital.trend === 'stable' && <Minus className="w-4 h-4 text-gray-400" />}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">{vital.name}</p>
                          <p className="text-4xl font-bold text-gray-900 mb-2">{vital.value}</p>
                          <p className="text-xs text-gray-500">
                            {vital.unit} • Normal: {vital.normal}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Medication History</h3>
                    <button className="px-3 py-1.5 bg-purple-500 hover:bg-purple-600 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1">
                      <Plus className="w-3 h-3" />
                      Add Med
                    </button>
                  </div>
                  <div className="space-y-2">
                    {medications.map((med) => (
                      <div key={med.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Syringe className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">{med.name}</p>
                            <p className="text-xs text-gray-600">
                              {med.dose} • {med.route} • {med.time}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs text-gray-500">By {med.givenBy}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Fluid Balance</h3>

                <div className="space-y-4 mb-6">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Droplets className="w-5 h-5 text-blue-600" />
                        <span className="text-sm text-gray-600">Input</span>
                      </div>
                      <span className="text-2xl font-bold text-blue-700">{fluids.input}</span>
                    </div>
                    <p className="text-xs text-gray-500">Total mL administered</p>
                  </div>

                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Droplets className="w-5 h-5 text-amber-600" />
                        <span className="text-sm text-gray-600">Output</span>
                      </div>
                      <span className="text-2xl font-bold text-amber-700">{fluids.output}</span>
                    </div>
                    <p className="text-xs text-gray-500">Total mL urine output</p>
                  </div>

                  <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-purple-900">Net Balance</span>
                      <span className="text-3xl font-bold text-purple-700">+{fluids.balance}</span>
                    </div>
                    <p className="text-xs text-gray-500">mL positive</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold rounded-lg transition-colors">
                    Add Input
                  </button>
                  <button className="flex-1 px-3 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold rounded-lg transition-colors">
                    Add Output
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full px-4 py-3 bg-purple-500 hover:bg-purple-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" />
                    Call Surgeon
                  </button>
                  <button className="w-full px-4 py-3 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Emergency Alert
                  </button>
                  <button className="w-full px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                    <FileText className="w-4 h-4" />
                    Export Record
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-purple-900">AI Anesthesia Assistant</h3>
                    <p className="text-xs text-purple-700">Real-time monitoring</p>
                  </div>
                </div>
                <p className="text-xs text-purple-800 leading-relaxed">
                  {criticalVitals > 0
                    ? `Critical vital sign detected. Immediate attention required.`
                    : warningVitals > 0
                    ? `${warningVitals} vital(s) trending abnormal. Monitor closely.`
                    : 'All vital signs stable. Patient doing well.'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
