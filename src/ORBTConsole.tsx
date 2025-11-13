import React, { useState } from 'react';
import {
  Shield,
  Clock,
  Hash,
  Eye,
  Filter,
  Play,
  Download,
  User,
  Bot,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Camera,
  Mic,
  FileText,
  UserCheck,
  Scissors,
  Pill,
  Activity,
  Package,
  ChevronRight,
} from 'lucide-react';

type ActorType = 'OH' | 'DH';
type BLCheckResult = 'pass' | 'fail' | 'override';

interface BLCheck {
  id: string;
  result: BLCheckResult;
  reason?: string;
}

interface Evidence {
  type: 'scan' | 'voice' | 'photo' | 'witness';
  data: string;
  timestamp: number;
}

interface BTRecord {
  id: string;
  ts: number;
  actor_type: ActorType;
  actor: string;
  step: string;
  phase: string;
  bl_checks: BLCheck[];
  evidence: Evidence[];
  hash: string;
  prev_hash: string;
  labels: string[];
}

const testRecords: BTRecord[] = [
  {
    id: 'BT-0001',
    ts: new Date('2025-11-04T08:00:00').getTime(),
    actor_type: 'OH',
    actor: 'Nurse Johnson',
    step: 'Pre-operative patient identification',
    phase: 'Pre-Op',
    bl_checks: [
      { id: 'BL-ID-001', result: 'pass' },
      { id: 'BL-ALLERGY-001', result: 'pass' },
    ],
    evidence: [
      { type: 'scan', data: 'scan:PID-98431', timestamp: new Date('2025-11-04T08:00:00').getTime() },
      { type: 'witness', data: 'Nurse Davis', timestamp: new Date('2025-11-04T08:00:15').getTime() },
    ],
    hash: 'a1b2c3d4e5f6',
    prev_hash: '0000000000',
    labels: ['critical'],
  },
  {
    id: 'BT-0002',
    ts: new Date('2025-11-04T08:15:00').getTime(),
    actor_type: 'DH',
    actor: 'SafetyGuard AI',
    step: 'Surgical site marking verification',
    phase: 'Pre-Op',
    bl_checks: [
      { id: 'BL-SITE-001', result: 'pass' },
    ],
    evidence: [
      { type: 'photo', data: 'photo:site-marking-left-knee.jpg', timestamp: new Date('2025-11-04T08:15:00').getTime() },
    ],
    hash: 'b2c3d4e5f6g7',
    prev_hash: 'a1b2c3d4e5f6',
    labels: ['critical', 'sterile'],
  },
  {
    id: 'BT-0003',
    ts: new Date('2025-11-04T08:30:00').getTime(),
    actor_type: 'OH',
    actor: 'Nurse Johnson',
    step: 'Surgical time-out completion',
    phase: 'Time-Out',
    bl_checks: [
      { id: 'BL-TIMEOUT-001', result: 'pass' },
      { id: 'BL-TEAM-CONFIRM', result: 'pass' },
    ],
    evidence: [
      { type: 'voice', data: 'voice:timeout-recording.wav', timestamp: new Date('2025-11-04T08:30:00').getTime() },
      { type: 'witness', data: 'Dr. Smith, Nurse Davis, Tech Brown', timestamp: new Date('2025-11-04T08:30:45').getTime() },
    ],
    hash: 'c3d4e5f6g7h8',
    prev_hash: 'b2c3d4e5f6g7',
    labels: ['critical'],
  },
  {
    id: 'BT-0004',
    ts: new Date('2025-11-04T09:15:00').getTime(),
    actor_type: 'DH',
    actor: 'SterileWatch AI',
    step: 'Sterile field breach detected',
    phase: 'Intra-Op',
    bl_checks: [
      { id: 'BL-STERILE-001', result: 'fail' },
      { id: 'BL-STERILE-002', result: 'override', reason: 'Emergency bleeding control required - life-threatening situation' },
    ],
    evidence: [
      { type: 'photo', data: 'photo:sterile-breach-09-15.jpg', timestamp: new Date('2025-11-04T09:15:00').getTime() },
      { type: 'voice', data: 'voice:surgeon-override-rationale.wav', timestamp: new Date('2025-11-04T09:15:30').getTime() },
      { type: 'witness', data: 'Dr. Smith (Surgeon)', timestamp: new Date('2025-11-04T09:15:45').getTime() },
    ],
    hash: 'd4e5f6g7h8i9',
    prev_hash: 'c3d4e5f6g7h8',
    labels: ['sterile', 'critical'],
  },
  {
    id: 'BT-0005',
    ts: new Date('2025-11-04T09:45:00').getTime(),
    actor_type: 'OH',
    actor: 'Nurse Johnson',
    step: 'Initial surgical count',
    phase: 'Counts',
    bl_checks: [
      { id: 'BL-COUNT-INIT', result: 'pass' },
    ],
    evidence: [
      { type: 'witness', data: 'Nurse Davis (Circulating)', timestamp: new Date('2025-11-04T09:45:00').getTime() },
      { type: 'scan', data: 'scan:COUNT-SHEET-001', timestamp: new Date('2025-11-04T09:45:15').getTime() },
    ],
    hash: 'e5f6g7h8i9j0',
    prev_hash: 'd4e5f6g7h8i9',
    labels: ['count', 'critical'],
  },
  {
    id: 'BT-0006',
    ts: new Date('2025-11-04T11:30:00').getTime(),
    actor_type: 'DH',
    actor: 'CountVerify AI',
    step: 'Count discrepancy detected - 1 sponge missing',
    phase: 'Counts',
    bl_checks: [
      { id: 'BL-COUNT-FINAL', result: 'fail' },
    ],
    evidence: [
      { type: 'scan', data: 'scan:COUNT-SHEET-002', timestamp: new Date('2025-11-04T11:30:00').getTime() },
      { type: 'photo', data: 'photo:count-board-discrepancy.jpg', timestamp: new Date('2025-11-04T11:30:15').getTime() },
    ],
    hash: 'f6g7h8i9j0k1',
    prev_hash: 'e5f6g7h8i9j0',
    labels: ['count', 'critical'],
  },
  {
    id: 'BT-0007',
    ts: new Date('2025-11-04T11:35:00').getTime(),
    actor_type: 'OH',
    actor: 'Nurse Johnson',
    step: 'Count discrepancy resolved - sponge found in basin',
    phase: 'Counts',
    bl_checks: [
      { id: 'BL-COUNT-RESOLVE', result: 'pass' },
    ],
    evidence: [
      { type: 'photo', data: 'photo:found-sponge-basin.jpg', timestamp: new Date('2025-11-04T11:35:00').getTime() },
      { type: 'witness', data: 'Nurse Davis, Tech Brown', timestamp: new Date('2025-11-04T11:35:30').getTime() },
      { type: 'scan', data: 'scan:COUNT-SHEET-003', timestamp: new Date('2025-11-04T11:35:45').getTime() },
    ],
    hash: 'g7h8i9j0k1l2',
    prev_hash: 'f6g7h8i9j0k1',
    labels: ['count', 'critical'],
  },
  {
    id: 'BT-0008',
    ts: new Date('2025-11-04T10:20:00').getTime(),
    actor_type: 'OH',
    actor: 'Anesthetist Williams',
    step: 'Emergency medication override - Epinephrine',
    phase: 'Intra-Op',
    bl_checks: [
      { id: 'BL-MED-VERIFY', result: 'override', reason: 'Severe hypotension - emergency administration required' },
    ],
    evidence: [
      { type: 'scan', data: 'scan:MED-EPI-1MG', timestamp: new Date('2025-11-04T10:20:00').getTime() },
      { type: 'voice', data: 'voice:emergency-med-order.wav', timestamp: new Date('2025-11-04T10:20:10').getTime() },
      { type: 'witness', data: 'Dr. Smith', timestamp: new Date('2025-11-04T10:20:20').getTime() },
    ],
    hash: 'h8i9j0k1l2m3',
    prev_hash: 'c3d4e5f6g7h8',
    labels: ['med', 'critical'],
  },
  {
    id: 'BT-0009',
    ts: new Date('2025-11-04T11:50:00').getTime(),
    actor_type: 'OH',
    actor: 'Nurse Johnson',
    step: 'Specimen collection and labeling',
    phase: 'Closure',
    bl_checks: [
      { id: 'BL-SPECIMEN-001', result: 'pass' },
      { id: 'BL-SPECIMEN-002', result: 'pass' },
    ],
    evidence: [
      { type: 'scan', data: 'scan:SPECIMEN-LEFT-KNEE-TISSUE', timestamp: new Date('2025-11-04T11:50:00').getTime() },
      { type: 'photo', data: 'photo:labeled-specimen.jpg', timestamp: new Date('2025-11-04T11:50:15').getTime() },
      { type: 'witness', data: 'Dr. Smith, Nurse Davis', timestamp: new Date('2025-11-04T11:50:30').getTime() },
    ],
    hash: 'i9j0k1l2m3n4',
    prev_hash: 'g7h8i9j0k1l2',
    labels: ['specimen', 'critical'],
  },
];

export default function ORBTConsole() {
  const [records] = useState<BTRecord[]>(testRecords);
  const [selectedRecord, setSelectedRecord] = useState<BTRecord | null>(records[0]);
  const [filterCase, setFilterCase] = useState('all');
  const [filterPhase, setFilterPhase] = useState('all');
  const [filterActor, setFilterActor] = useState('all');
  const [filterLaw, setFilterLaw] = useState('all');
  const [showOverridesOnly, setShowOverridesOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'details' | 'json' | 'diff'>('details');
  const [hipaaAnonymize, setHipaaAnonymize] = useState(false);
  const [isReplaying, setIsReplaying] = useState(false);

  const filteredRecords = records.filter(record => {
    if (filterPhase !== 'all' && record.phase !== filterPhase) return false;
    if (filterActor !== 'all' && record.actor_type !== filterActor) return false;
    if (showOverridesOnly && !record.bl_checks.some(check => check.result === 'override')) return false;
    return true;
  });

  const handleReplay = () => {
    setIsReplaying(true);
    let index = 0;
    const interval = setInterval(() => {
      if (index >= filteredRecords.length) {
        clearInterval(interval);
        setIsReplaying(false);
        return;
      }
      setSelectedRecord(filteredRecords[index]);
      index++;
    }, 1000);
  };

  const exportJSON = () => {
    const dataStr = JSON.stringify(filteredRecords, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'or-trace-export.json';
    link.click();
  };

  const anonymizeData = (text: string): string => {
    if (!hipaaAnonymize) return text;
    return text
      .replace(/Nurse \w+/g, 'Nurse [REDACTED]')
      .replace(/Dr\. \w+/g, 'Dr. [REDACTED]')
      .replace(/Tech \w+/g, 'Tech [REDACTED]')
      .replace(/\w+ AI/g, '[AI AGENT]');
  };

  const getIconForLabel = (label: string) => {
    switch (label) {
      case 'count': return Hash;
      case 'med': return Pill;
      case 'specimen': return Package;
      case 'sterile': return Shield;
      case 'critical': return AlertTriangle;
      default: return Activity;
    }
  };

  const phases = ['Pre-Op', 'Time-Out', 'Intra-Op', 'Counts', 'Closure'];

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">OR Audit & Evidence (BT)</h1>
                <p className="text-sm text-gray-500">Business Trace & Chain of Custody</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setHipaaAnonymize(!hipaaAnonymize)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                  hipaaAnonymize
                    ? 'bg-purple-100 text-purple-700 border border-purple-300'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Eye className="w-4 h-4" />
                {hipaaAnonymize ? 'Show PII' : 'Anonymize'}
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="mt-6 flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={filterPhase}
                onChange={(e) => setFilterPhase(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Phases</option>
                {phases.map(phase => (
                  <option key={phase} value={phase}>{phase}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-500" />
              <select
                value={filterCase}
                onChange={(e) => setFilterCase(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Shifts</option>
                <option value="shift-1">Day Shift</option>
                <option value="shift-2">Night Shift</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-500" />
              <select
                value={filterActor}
                onChange={(e) => setFilterActor(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Actors</option>
                <option value="OH">Human (OH)</option>
                <option value="DH">AI Agent (DH)</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-gray-500" />
              <select
                value={filterLaw}
                onChange={(e) => setFilterLaw(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Business Laws</option>
                <option value="sterile">Sterile Protocol</option>
                <option value="count">Count Safety</option>
                <option value="med">Medication Safety</option>
              </select>
            </div>

            <label className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <input
                type="checkbox"
                checked={showOverridesOnly}
                onChange={(e) => setShowOverridesOnly(e.target.checked)}
                className="w-4 h-4 text-primary-600 rounded"
              />
              <span className="text-sm font-medium text-gray-700">Overrides Only</span>
            </label>

            <div className="flex-1" />

            <input
              type="search"
              placeholder="Search traces..."
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 w-64"
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-6 p-6">
        {/* Left: Timeline */}
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-700" />
                <h2 className="text-base font-semibold text-gray-900">
                  Timeline ({filteredRecords.length} entries)
                </h2>
              </div>
            </div>

            <div className="space-y-3 max-h-[calc(100vh-240px)] overflow-y-auto">
              {filteredRecords.map((record, index) => {
                const isSelected = selectedRecord?.id === record.id;
                const hasOverride = record.bl_checks.some(check => check.result === 'override');
                const hasFail = record.bl_checks.some(check => check.result === 'fail');
                const ActorIcon = record.actor_type === 'OH' ? User : Bot;

                return (
                  <button
                    key={record.id}
                    onClick={() => setSelectedRecord(record)}
                    className={`w-full text-left p-4 rounded-lg border-l-4 transition-all ${
                      isSelected
                        ? 'bg-blue-50 border-primary-500'
                        : 'bg-white border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-gray-400">{record.id}</span>
                        <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                          record.actor_type === 'OH'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-purple-100 text-purple-700'
                        }`}>
                          {record.actor_type}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(record.ts).toLocaleTimeString()}
                      </span>
                    </div>

                    <div className="mb-2">
                      <div className="text-sm font-semibold text-gray-900 mb-1">
                        {anonymizeData(record.actor)}
                      </div>
                      <div className="text-sm text-gray-700">{record.step}</div>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      {record.labels.map(label => {
                        const Icon = getIconForLabel(label);
                        return (
                          <span
                            key={label}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium ${
                              label === 'critical'
                                ? 'bg-red-50 text-red-700'
                                : label === 'sterile'
                                ? 'bg-blue-50 text-blue-700'
                                : label === 'count'
                                ? 'bg-amber-50 text-amber-700'
                                : label === 'med'
                                ? 'bg-purple-50 text-purple-700'
                                : 'bg-green-50 text-green-700'
                            }`}
                          >
                            <Icon className="w-3 h-3" />
                            {label}
                          </span>
                        );
                      })}
                      {hasOverride && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-700 rounded-md text-xs font-medium">
                          <AlertTriangle className="w-3 h-3" />
                          Override
                        </span>
                      )}
                      {hasFail && !hasOverride && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-50 text-red-700 rounded-md text-xs font-medium">
                          <XCircle className="w-3 h-3" />
                          Failed
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleReplay}
              disabled={isReplaying}
              className="flex-1 px-4 py-3 bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-300 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4" />
              {isReplaying ? 'Replaying...' : 'Replay'}
            </button>
            <button
              onClick={exportJSON}
              className="flex-1 px-4 py-3 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export JSON
            </button>
          </div>
        </div>

        {/* Right: Details Panel */}
        <div className="space-y-4">
          {selectedRecord && (
            <>
              {/* View Mode Toggle */}
              <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode('details')}
                    className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      viewMode === 'details'
                        ? 'bg-gray-800 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    Details
                  </button>
                  <button
                    onClick={() => setViewMode('json')}
                    className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      viewMode === 'json'
                        ? 'bg-gray-800 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    Json
                  </button>
                  <button
                    onClick={() => setViewMode('diff')}
                    className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      viewMode === 'diff'
                        ? 'bg-gray-800 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    Diff
                  </button>
                </div>
              </div>

              {/* Trace Details */}
              {viewMode === 'details' && (
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">
                      Trace Details: {selectedRecord.id}
                    </h2>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* Timestamp and Actor */}
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                          Timestamp
                        </div>
                        <div className="text-sm font-medium text-gray-900">
                          {new Date(selectedRecord.ts).toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                          Actor
                        </div>
                        <div className="text-sm font-medium text-gray-900">
                          {anonymizeData(selectedRecord.actor)} ({selectedRecord.actor_type})
                        </div>
                      </div>
                    </div>

                    {/* Process and Activity */}
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                          Process
                        </div>
                        <div className="text-sm font-medium text-gray-900">{selectedRecord.phase}</div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                          Activity ID
                        </div>
                        <div className="text-sm font-mono text-gray-900">{selectedRecord.id}</div>
                      </div>
                    </div>

                    {/* Action */}
                    <div>
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                        Action
                      </div>
                      <div className="text-sm font-medium text-gray-900">{selectedRecord.step}</div>
                    </div>

                    {/* Business Law Decisions */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Shield className="w-5 h-5 text-gray-700" />
                        <h3 className="text-base font-semibold text-gray-900">Business Law Decisions</h3>
                      </div>
                      {selectedRecord.bl_checks.length === 0 ? (
                        <p className="text-sm text-gray-500">No business law checks for this entry</p>
                      ) : (
                        <div className="space-y-2">
                          {selectedRecord.bl_checks.map((check, idx) => (
                            <div
                              key={idx}
                              className={`p-3 rounded-lg border ${
                                check.result === 'pass'
                                  ? 'bg-green-50 border-green-200'
                                  : check.result === 'override'
                                  ? 'bg-amber-50 border-amber-200'
                                  : 'bg-red-50 border-red-200'
                              }`}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                {check.result === 'pass' ? (
                                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                                ) : check.result === 'override' ? (
                                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-red-600" />
                                )}
                                <span className="text-xs font-mono text-gray-600">{check.id}</span>
                                <span
                                  className={`text-xs font-semibold uppercase ${
                                    check.result === 'pass'
                                      ? 'text-green-700'
                                      : check.result === 'override'
                                      ? 'text-amber-700'
                                      : 'text-red-700'
                                  }`}
                                >
                                  {check.result}
                                </span>
                              </div>
                              {check.reason && (
                                <div className="text-xs text-gray-700 mt-2 pl-6">
                                  <span className="font-semibold">Reason:</span> {check.reason}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Evidence Artifacts */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <FileText className="w-5 h-5 text-gray-700" />
                        <h3 className="text-base font-semibold text-gray-900">Evidence Artifacts</h3>
                      </div>
                      <div className="space-y-2">
                        {selectedRecord.evidence.map((ev, idx) => {
                          const EvidenceIcon =
                            ev.type === 'scan'
                              ? FileText
                              : ev.type === 'voice'
                              ? Mic
                              : ev.type === 'photo'
                              ? Camera
                              : UserCheck;

                          return (
                            <button
                              key={idx}
                              className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group"
                            >
                              <div className="flex items-center gap-3">
                                <EvidenceIcon className="w-4 h-4 text-gray-600" />
                                <div className="text-left">
                                  <div className="text-sm font-medium text-gray-900 capitalize">
                                    {ev.type === 'witness' ? 'Witness signature' : `${ev.type} capture`}
                                  </div>
                                  <div className="text-xs text-gray-500 font-mono">{ev.data}</div>
                                </div>
                              </div>
                              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Hash Chain */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Hash className="w-5 h-5 text-gray-700" />
                        <h3 className="text-base font-semibold text-gray-900">Blockchain Chain</h3>
                      </div>
                      <div className="space-y-2">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="text-xs font-medium text-gray-500 mb-1">Current Hash</div>
                          <div className="text-xs font-mono text-gray-900">{selectedRecord.hash}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="text-xs font-medium text-gray-500 mb-1">Previous Hash</div>
                          <div className="text-xs font-mono text-gray-900">{selectedRecord.prev_hash}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* JSON View */}
              {viewMode === 'json' && (
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                  <pre className="text-xs font-mono text-gray-800 overflow-auto max-h-[calc(100vh-300px)] bg-gray-50 p-4 rounded-lg">
                    {JSON.stringify(selectedRecord, null, 2)}
                  </pre>
                </div>
              )}

              {/* Diff View */}
              {viewMode === 'diff' && (
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                  <h3 className="text-base font-semibold text-gray-900 mb-4">Override Comparison</h3>
                  {selectedRecord.bl_checks.some(check => check.result === 'override') ? (
                    <div className="space-y-4">
                      {selectedRecord.bl_checks
                        .filter(check => check.result === 'override')
                        .map((check, idx) => (
                          <div key={idx} className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                              <div className="text-xs font-semibold text-red-700 mb-2">BEFORE</div>
                              <div className="text-sm text-gray-900 mb-2">Status: FAILED</div>
                              <div className="text-xs text-gray-600">Business law check failed</div>
                            </div>
                            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                              <div className="text-xs font-semibold text-amber-700 mb-2">AFTER</div>
                              <div className="text-sm text-gray-900 mb-2">Status: OVERRIDE</div>
                              <div className="text-xs text-gray-600">{check.reason}</div>
                            </div>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">No overrides in this trace entry</p>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
