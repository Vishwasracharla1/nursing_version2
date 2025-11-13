import React, { useState } from 'react';
import {
  FileText,
  Mic,
  Camera,
  Save,
  CheckCircle2,
  AlertCircle,
  Eye,
  Heart,
  Wind,
  Brain,
  Activity,
  User,
  Clock,
  Bot,
  Sparkles,
  Upload,
} from 'lucide-react';

interface BodySystem {
  id: string;
  name: string;
  icon: any;
  status: 'completed' | 'pending' | 'alert';
  findings: string;
  autoFilled: boolean;
}

const bodySystems: BodySystem[] = [
  {
    id: 'neuro',
    name: 'Neurological',
    icon: Brain,
    status: 'completed',
    findings: 'Alert and oriented x3. PERRLA. No focal deficits.',
    autoFilled: true,
  },
  {
    id: 'cardio',
    name: 'Cardiovascular',
    icon: Heart,
    status: 'completed',
    findings: 'Regular rate and rhythm. S1/S2 present. No murmurs. +2 pedal pulses bilaterally.',
    autoFilled: true,
  },
  {
    id: 'resp',
    name: 'Respiratory',
    icon: Wind,
    status: 'alert',
    findings: 'Diminished breath sounds RLL. Crackles noted. SpO2 93% on 2L NC.',
    autoFilled: false,
  },
  {
    id: 'gi',
    name: 'Gastrointestinal',
    icon: Activity,
    status: 'pending',
    findings: '',
    autoFilled: false,
  },
];

export default function IPPatientAssessment() {
  const [isRecording, setIsRecording] = useState(false);
  const [selectedSystem, setSelectedSystem] = useState<string | null>(null);
  const [painScore, setPainScore] = useState(4);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <FileText className="w-7 h-7 text-white" />
              </div>
              Patient Assessment
            </h1>
            <p className="text-slate-600 mt-1 ml-15">Voice & Smart Templates</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 shadow-md ${
                isRecording
                  ? 'bg-red-600 text-white animate-pulse'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Mic className="w-4 h-4" />
              {isRecording ? 'Recording...' : 'Voice Input'}
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-md">
              <Save className="w-4 h-4" />
              Save Assessment
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Ahmed Al-Mansouri</h2>
              <p className="text-slate-600">Room 412-A • MRN: 12345678 • Age: 58 • Male</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-600">Last Assessment</p>
              <p className="font-semibold">6 hours ago (Night shift)</p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <Bot className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-blue-900 mb-1">AI Auto-Fill Ready</p>
                <p className="text-sm text-blue-800">
                  Previous shift findings loaded. Systems marked unchanged will auto-populate. Review and edit as needed.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-600" />
              Body System Review
            </h3>

            <div className="space-y-3">
              {bodySystems.map((system) => (
                <div
                  key={system.id}
                  onClick={() => setSelectedSystem(system.id)}
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    system.status === 'alert'
                      ? 'border-amber-300 bg-amber-50'
                      : system.status === 'completed'
                      ? 'border-green-300 bg-green-50'
                      : 'border-slate-200 bg-white'
                  } ${selectedSystem === system.id ? 'ring-2 ring-blue-500 shadow-md' : 'shadow-sm'}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          system.status === 'alert'
                            ? 'bg-amber-200'
                            : system.status === 'completed'
                            ? 'bg-green-200'
                            : 'bg-slate-200'
                        }`}
                      >
                        <system.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{system.name}</p>
                        {system.autoFilled && (
                          <p className="text-xs text-blue-600 flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            Auto-filled from previous
                          </p>
                        )}
                      </div>
                    </div>
                    <div>
                      {system.status === 'completed' && (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      )}
                      {system.status === 'alert' && (
                        <AlertCircle className="w-5 h-5 text-amber-600" />
                      )}
                      {system.status === 'pending' && (
                        <Clock className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                  </div>

                  {system.findings && (
                    <p className="text-sm text-slate-700 bg-white/50 rounded p-2">
                      {system.findings}
                    </p>
                  )}

                  {!system.findings && (
                    <p className="text-sm text-slate-400 italic">Click to add assessment</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Pain Assessment</h3>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-slate-700">Pain Level (0-10)</label>
                  <span className="text-2xl font-bold text-slate-900">{painScore}/10</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={painScore}
                  onChange={(e) => setPainScore(parseInt(e.target.value))}
                  className="w-full h-2 bg-gradient-to-r from-green-200 via-yellow-200 to-red-500 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-600 mt-1">
                  <span>No Pain</span>
                  <span>Moderate</span>
                  <span>Severe</span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                  <input
                    type="text"
                    placeholder="e.g., Right lower abdomen"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Quality</label>
                  <select className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Sharp</option>
                    <option>Dull</option>
                    <option>Burning</option>
                    <option>Aching</option>
                    <option>Stabbing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Aggravating Factors
                  </label>
                  <input
                    type="text"
                    placeholder="What makes it worse?"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Wound Documentation</h3>

              <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center mb-4">
                <Camera className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm text-slate-600 mb-2">Take photo for AI measurement</p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                  <Camera className="w-4 h-4 inline mr-2" />
                  Capture Wound Photo
                </button>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-xs font-semibold text-blue-900 mb-1">AI Feature</p>
                <p className="text-xs text-blue-800">
                  AI will automatically measure wound dimensions, assess tissue type, and track healing progress.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Falls Risk Assessment</h3>

              <div className="space-y-2 mb-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">History of falls</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-sm">Currently on sedatives</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">Gait/mobility issues</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-sm">Age &gt; 65 years</span>
                </label>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <p className="text-sm font-semibold text-amber-900 mb-1">
                  Morse Fall Scale: 45 (Moderate Risk)
                </p>
                <p className="text-xs text-amber-800">
                  Interventions: Bed alarm activated, yellow wristband, hourly rounding.
                </p>
              </div>
            </div>
          </div>
        </div>

        {isRecording && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-pulse">
            <div className="w-3 h-3 bg-white rounded-full animate-ping" />
            <div>
              <p className="font-semibold">Recording Assessment...</p>
              <p className="text-sm text-red-100">Speak naturally, AI will structure your notes</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
