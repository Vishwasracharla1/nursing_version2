import React, { useState, useMemo } from 'react';
import {
  Shield,
  User,
  Bot,
  FileText,
  Image,
  Hash,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Search,
  Filter,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Download,
  Eye,
  EyeOff,
  ExternalLink,
  Activity,
  BarChart3,
  Clock,
  ChevronRight,
  ChevronDown,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';

const UNITS = ['IP - Ward A', 'IP - Ward B', 'IP - ICU'];
const SHIFTS = ['Day', 'Evening', 'Night'];

const BL_RULES = [
  {
    id: 'BL.med.safety',
    title: 'Medication Safety & BCMA',
    must: 'Scan all meds; dual RN for high-alert',
  },
  {
    id: 'BL.vitals.schedule',
    title: 'Vitals Frequency by Acuity',
    must: 'Record as per schedule; escalate abnormal EWS',
  },
  {
    id: 'BL.handoff.quality',
    title: 'ISBAR Completeness',
    must: 'All ISBAR fields complete before handoff/discharge',
  },
];

type Evidence = {
  type: 'scan' | 'form' | 'photo' | 'hash';
  label: string;
  ref: string;
  meta?: string;
};

type BLCheck = {
  bl_id: string;
  result: 'pass' | 'gate' | 'override';
  reason?: string;
};

type TraceEntry = {
  id: string;
  ts: string;
  unit: string;
  shift: string;
  activity_id: string;
  process: string;
  actor_type: 'OH' | 'DH';
  actor_name: string;
  bl_checks: BLCheck[];
  action: string;
  outcome: string;
  evidence: Evidence[];
  hash: string;
  prev_hash: string | null;
};

const INITIAL_TRACE: TraceEntry[] = [
  {
    id: 'BT-0001',
    ts: '2025-11-03T08:05:00Z',
    unit: 'IP - Ward A',
    shift: 'Day',
    activity_id: 'IP-ADM-01a',
    process: 'Admission & Planning (IP)',
    actor_type: 'OH',
    actor_name: 'Nurse A',
    bl_checks: [],
    action: 'ID verification + allergy band',
    outcome: 'completed',
    evidence: [
      { type: 'scan', label: 'Patient ID barcode', ref: 'scan:PID-98431' },
      {
        type: 'form',
        label: 'Allergy band applied',
        ref: 'form:ALL-2025-1103-0805',
      },
    ],
    hash: 'h0001',
    prev_hash: null,
  },
  {
    id: 'BT-0002',
    ts: '2025-11-03T08:22:00Z',
    unit: 'IP - Ward A',
    shift: 'Day',
    activity_id: 'IP-ADM-01b',
    process: 'Admission & Planning (IP)',
    actor_type: 'DH',
    actor_name: 'VitalGuard',
    bl_checks: [{ bl_id: 'BL.vitals.schedule', result: 'pass' }],
    action: 'Auto-ingest baseline vitals + EWS',
    outcome: 'ews=2; monitor',
    evidence: [
      { type: 'form', label: 'Vitals record', ref: 'ehr:VIT-2025-1103-0822' },
      { type: 'hash', label: 'Ingestion proof', ref: 'hash:vg-8231' },
    ],
    hash: 'h0002',
    prev_hash: 'h0001',
  },
  {
    id: 'BT-0003',
    ts: '2025-11-03T10:00:00Z',
    unit: 'IP - Ward A',
    shift: 'Day',
    activity_id: 'IP-INT-02a',
    process: 'Intervention & Monitoring (IP)',
    actor_type: 'OH',
    actor_name: 'Nurse B',
    bl_checks: [
      {
        bl_id: 'BL.med.safety',
        result: 'gate',
        reason: 'No patient scan detected',
      },
    ],
    action: 'BCMA attempt',
    outcome: 'blocked',
    evidence: [
      { type: 'scan', label: 'Med barcode', ref: 'scan:MED-ALERT-7788' },
    ],
    hash: 'h0003',
    prev_hash: 'h0002',
  },
  {
    id: 'BT-0004',
    ts: '2025-11-03T10:03:00Z',
    unit: 'IP - Ward A',
    shift: 'Day',
    activity_id: 'IP-INT-02a',
    process: 'Intervention & Monitoring (IP)',
    actor_type: 'DH',
    actor_name: 'MediCheck',
    bl_checks: [{ bl_id: 'BL.med.safety', result: 'pass' }],
    action: 'BCMA verification',
    outcome: 'five-rights-verified',
    evidence: [
      { type: 'scan', label: 'Patient wristband', ref: 'scan:PID-98431' },
      { type: 'hash', label: 'BCMA session proof', ref: 'hash:bcma-1003' },
    ],
    hash: 'h0004',
    prev_hash: 'h0003',
  },
  {
    id: 'BT-0005',
    ts: '2025-11-03T14:30:00Z',
    unit: 'IP - Ward A',
    shift: 'Day',
    activity_id: 'IP-DOC-03b',
    process: 'Documentation & Handoff (IP)',
    actor_type: 'OH',
    actor_name: 'Nurse A',
    bl_checks: [
      {
        bl_id: 'BL.handoff.quality',
        result: 'override',
        reason: 'Urgent transfer; physician verbal ok',
      },
    ],
    action: 'ISBAR handoff with override',
    outcome: 'completed-with-override',
    evidence: [
      { type: 'form', label: 'ISBAR packet', ref: 'ehr:ISBAR-1430' },
      { type: 'hash', label: 'Override attestation', ref: 'hash:ov-1431' },
    ],
    hash: 'h0005',
    prev_hash: 'h0004',
  },
];

const SNAPSHOTS = [
  {
    id: 'S1',
    ts: '2025-11-03T14:25:00Z',
    isbar: { I: true, S: true, B: false, A: true, R: false },
  },
  {
    id: 'S2',
    ts: '2025-11-03T14:30:00Z',
    isbar: { I: true, S: true, B: true, A: true, R: true },
  },
];

function redactPII(text: string, enabled: boolean): string {
  if (!enabled) return text;
  return text
    .replace(/PID-\d+/g, 'PID-*****')
    .replace(/MED-[A-Z]+-\d+/g, 'MED-*****')
    .replace(/(Nurse|Doctor|RN)\s+[A-Z]/g, '$1 ■');
}

function formatTimestamp(ts: string): string {
  const date = new Date(ts);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function AuditConsole() {
  const [trace, setTrace] = useState<TraceEntry[]>(INITIAL_TRACE);
  const [selectedEntry, setSelectedEntry] = useState<TraceEntry | null>(null);
  const [filterUnit, setFilterUnit] = useState<string>('all');
  const [filterShift, setFilterShift] = useState<string>('all');
  const [filterActor, setFilterActor] = useState<string>('all');
  const [filterBL, setFilterBL] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [piiRedaction, setPiiRedaction] = useState<boolean>(false);
  const [expandedEvidence, setExpandedEvidence] = useState<Set<string>>(
    new Set()
  );
  const [activeTab, setActiveTab] = useState<'details' | 'json' | 'diff'>(
    'details'
  );
  const [replayIndex, setReplayIndex] = useState<number>(-1);
  const [isReplaying, setIsReplaying] = useState<boolean>(false);
  const [diffSnapshotA, setDiffSnapshotA] = useState<string>('S1');
  const [diffSnapshotB, setDiffSnapshotB] = useState<string>('S2');
  const [disputeFormOpen, setDisputeFormOpen] = useState<boolean>(false);
  const [disputeReason, setDisputeReason] = useState<string>('');
  const [disputeReviewer, setDisputeReviewer] = useState<string>('');

  const filteredTrace = useMemo(() => {
    return trace.filter((entry) => {
      if (filterUnit !== 'all' && entry.unit !== filterUnit) return false;
      if (filterShift !== 'all' && entry.shift !== filterShift) return false;
      if (filterActor !== 'all' && entry.actor_type !== filterActor)
        return false;
      if (
        filterBL !== 'all' &&
        !entry.bl_checks.some((check) => check.bl_id === filterBL)
      )
        return false;
      if (
        searchQuery &&
        !JSON.stringify(entry).toLowerCase().includes(searchQuery.toLowerCase())
      )
        return false;
      return true;
    });
  }, [trace, filterUnit, filterShift, filterActor, filterBL, searchQuery]);

  const toggleEvidence = (evidenceRef: string) => {
    const newSet = new Set(expandedEvidence);
    if (newSet.has(evidenceRef)) {
      newSet.delete(evidenceRef);
    } else {
      newSet.add(evidenceRef);
    }
    setExpandedEvidence(newSet);
  };

  const exportJSON = () => {
    const dataStr = JSON.stringify(
      filteredTrace.map((entry) => ({
        ...entry,
        actor_name: redactPII(entry.actor_name, piiRedaction),
        evidence: entry.evidence.map((ev) => ({
          ...ev,
          ref: redactPII(ev.ref, piiRedaction),
        })),
      })),
      null,
      2
    );
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ip_bt_export.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const startReplay = () => {
    setReplayIndex(0);
    setIsReplaying(true);
  };

  const stopReplay = () => {
    setIsReplaying(false);
  };

  const replayNext = () => {
    if (replayIndex < filteredTrace.length - 1) {
      setReplayIndex(replayIndex + 1);
      setSelectedEntry(filteredTrace[replayIndex + 1]);
    }
  };

  const replayPrev = () => {
    if (replayIndex > 0) {
      setReplayIndex(replayIndex - 1);
      setSelectedEntry(filteredTrace[replayIndex - 1]);
    }
  };

  React.useEffect(() => {
    if (isReplaying && replayIndex < filteredTrace.length - 1) {
      const timer = setTimeout(() => {
        replayNext();
      }, 1500);
      return () => clearTimeout(timer);
    } else if (isReplaying && replayIndex >= filteredTrace.length - 1) {
      setIsReplaying(false);
    }
  }, [isReplaying, replayIndex, filteredTrace.length]);

  const submitDispute = () => {
    if (!selectedEntry || !disputeReason || !disputeReviewer) return;

    const newEntry: TraceEntry = {
      id: `BT-${String(trace.length + 1).padStart(4, '0')}`,
      ts: new Date().toISOString(),
      unit: selectedEntry.unit,
      shift: selectedEntry.shift,
      activity_id: selectedEntry.activity_id,
      process: selectedEntry.process,
      actor_type: 'OH',
      actor_name: disputeReviewer,
      bl_checks: [],
      action: 'Dispute lodged',
      outcome: 'pending',
      evidence: [
        {
          type: 'form',
          label: 'Dispute form',
          ref: `ehr:DISP-${Date.now()}`,
          meta: disputeReason,
        },
      ],
      hash: `h${String(trace.length + 1).padStart(4, '0')}`,
      prev_hash: trace[trace.length - 1].hash,
    };

    setTrace([...trace, newEntry]);
    setDisputeFormOpen(false);
    setDisputeReason('');
    setDisputeReviewer('');
    setSelectedEntry(newEntry);
  };

  const navigateToSwimlane = () => {
    alert('Route to /ip/swimlane (Prompt 1)');
  };

  const navigateToKPI = () => {
    alert('Route to /ip/kpi (Prompt 2)');
  };

  const snapshotA = SNAPSHOTS.find((s) => s.id === diffSnapshotA);
  const snapshotB = SNAPSHOTS.find((s) => s.id === diffSnapshotB);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-700 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  IP Audit & Evidence (BT)
                </h1>
                <p className="text-sm text-slate-600">
                  Business Trace & Chain of Custody
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPiiRedaction(!piiRedaction)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  piiRedaction
                    ? 'bg-amber-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {piiRedaction ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
                {piiRedaction ? 'PII Redacted' : 'Show PII'}
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-600" />
              <select
                value={filterUnit}
                onChange={(e) => setFilterUnit(e.target.value)}
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-500"
              >
                <option value="all">All Units</option>
                {UNITS.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-600" />
              <select
                value={filterShift}
                onChange={(e) => setFilterShift(e.target.value)}
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-500"
              >
                <option value="all">All Shifts</option>
                {SHIFTS.map((shift) => (
                  <option key={shift} value={shift}>
                    {shift}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-slate-600" />
              <select
                value={filterActor}
                onChange={(e) => setFilterActor(e.target.value)}
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-500"
              >
                <option value="all">All Actors</option>
                <option value="OH">OH (Organic Human)</option>
                <option value="DH">DH (Digital Human)</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-slate-600" />
              <select
                value={filterBL}
                onChange={(e) => setFilterBL(e.target.value)}
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-500"
              >
                <option value="all">All Business Laws</option>
                {BL_RULES.map((bl) => (
                  <option key={bl.id} value={bl.id}>
                    {bl.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search traces..."
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-500"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1800px] mx-auto px-6 py-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-5">
            <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
              <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                <h2 className="font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-slate-600" />
                  Timeline ({filteredTrace.length} entries)
                </h2>
                {replayIndex >= 0 && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={replayPrev}
                      disabled={replayIndex === 0}
                      className="p-1.5 bg-slate-100 hover:bg-slate-200 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <SkipBack className="w-4 h-4 text-slate-700" />
                    </button>
                    {isReplaying ? (
                      <button
                        onClick={stopReplay}
                        className="p-1.5 bg-red-100 hover:bg-red-200 rounded transition-colors"
                      >
                        <Pause className="w-4 h-4 text-red-700" />
                      </button>
                    ) : (
                      <button
                        onClick={() => setIsReplaying(true)}
                        disabled={replayIndex >= filteredTrace.length - 1}
                        className="p-1.5 bg-emerald-100 hover:bg-emerald-200 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Play className="w-4 h-4 text-emerald-700" />
                      </button>
                    )}
                    <button
                      onClick={replayNext}
                      disabled={replayIndex >= filteredTrace.length - 1}
                      className="p-1.5 bg-slate-100 hover:bg-slate-200 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <SkipForward className="w-4 h-4 text-slate-700" />
                    </button>
                    <span className="text-xs text-slate-600 ml-2">
                      {replayIndex + 1} / {filteredTrace.length}
                    </span>
                  </div>
                )}
              </div>
              <div className="overflow-y-auto max-h-[calc(100vh-320px)]">
                {filteredTrace.map((entry, idx) => {
                  const isSelected = selectedEntry?.id === entry.id;
                  const isReplayActive = replayIndex === idx;
                  return (
                    <div
                      key={entry.id}
                      onClick={() => setSelectedEntry(entry)}
                      className={`px-4 py-3 border-b border-slate-100 cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-blue-50 border-l-4 border-l-blue-500'
                          : isReplayActive
                          ? 'bg-amber-50 border-l-4 border-l-amber-500'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-slate-500">
                            {formatTimestamp(entry.ts)}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                              entry.actor_type === 'OH'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-purple-100 text-purple-700'
                            }`}
                          >
                            {entry.actor_type}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500">
                          {entry.id}
                        </span>
                      </div>
                      <div className="text-sm font-medium text-slate-900 mb-1">
                        {redactPII(entry.actor_name, piiRedaction)}
                      </div>
                      <div className="text-sm text-slate-700 mb-2">
                        {entry.action}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {entry.bl_checks.map((check, checkIdx) => {
                          const rule = BL_RULES.find(
                            (r) => r.id === check.bl_id
                          );
                          return (
                            <span
                              key={checkIdx}
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                                check.result === 'pass'
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : check.result === 'gate'
                                  ? 'bg-amber-100 text-amber-700'
                                  : 'bg-rose-100 text-rose-700'
                              }`}
                            >
                              {check.result === 'pass' ? (
                                <CheckCircle2 className="w-3 h-3" />
                              ) : check.result === 'gate' ? (
                                <AlertTriangle className="w-3 h-3" />
                              ) : (
                                <XCircle className="w-3 h-3" />
                              )}
                              {rule?.title.split(' ')[0]}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
                {filteredTrace.length === 0 && (
                  <div className="px-4 py-8 text-center text-slate-500">
                    No trace entries match the current filters
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-span-7">
            {selectedEntry ? (
              <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
                <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-slate-900">
                      Trace Details: {selectedEntry.id}
                    </h2>
                    <div className="flex gap-2">
                      {['details', 'json', 'diff'].map((tab) => (
                        <button
                          key={tab}
                          onClick={() =>
                            setActiveTab(tab as 'details' | 'json' | 'diff')
                          }
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                            activeTab === tab
                              ? 'bg-slate-700 text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 overflow-y-auto max-h-[calc(100vh-320px)]">
                  {activeTab === 'details' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-slate-600 uppercase">
                            Timestamp
                          </label>
                          <p className="text-sm text-slate-900 mt-1">
                            {new Date(selectedEntry.ts).toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-600 uppercase">
                            Actor
                          </label>
                          <p className="text-sm text-slate-900 mt-1">
                            {redactPII(selectedEntry.actor_name, piiRedaction)}{' '}
                            ({selectedEntry.actor_type})
                          </p>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-600 uppercase">
                            Process
                          </label>
                          <p className="text-sm text-slate-900 mt-1">
                            {selectedEntry.process}
                          </p>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-600 uppercase">
                            Activity ID
                          </label>
                          <p className="text-sm text-slate-900 mt-1 font-mono">
                            {selectedEntry.activity_id}
                          </p>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-600 uppercase">
                            Action
                          </label>
                          <p className="text-sm text-slate-900 mt-1">
                            {selectedEntry.action}
                          </p>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-600 uppercase">
                            Outcome
                          </label>
                          <p className="text-sm text-slate-900 mt-1">
                            {selectedEntry.outcome}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-slate-200 pt-6">
                        <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                          <Shield className="w-5 h-5 text-slate-600" />
                          Business Law Decisions
                        </h3>
                        {selectedEntry.bl_checks.length > 0 ? (
                          <div className="space-y-3">
                            {selectedEntry.bl_checks.map((check, idx) => {
                              const rule = BL_RULES.find(
                                (r) => r.id === check.bl_id
                              );
                              return (
                                <div
                                  key={idx}
                                  className={`p-4 rounded-lg border-2 ${
                                    check.result === 'pass'
                                      ? 'bg-emerald-50 border-emerald-200'
                                      : check.result === 'gate'
                                      ? 'bg-amber-50 border-amber-200'
                                      : 'bg-rose-50 border-rose-200'
                                  }`}
                                >
                                  <div className="flex items-start justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                      {check.result === 'pass' ? (
                                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                                      ) : check.result === 'gate' ? (
                                        <AlertTriangle className="w-5 h-5 text-amber-600" />
                                      ) : (
                                        <XCircle className="w-5 h-5 text-rose-600" />
                                      )}
                                      <span
                                        className={`font-bold text-sm ${
                                          check.result === 'pass'
                                            ? 'text-emerald-900'
                                            : check.result === 'gate'
                                            ? 'text-amber-900'
                                            : 'text-rose-900'
                                        }`}
                                      >
                                        {rule?.title}
                                      </span>
                                    </div>
                                    <span
                                      className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                                        check.result === 'pass'
                                          ? 'bg-emerald-100 text-emerald-700'
                                          : check.result === 'gate'
                                          ? 'bg-amber-100 text-amber-700'
                                          : 'bg-rose-100 text-rose-700'
                                      }`}
                                    >
                                      {check.result}
                                    </span>
                                  </div>
                                  <p
                                    className={`text-xs mb-2 ${
                                      check.result === 'pass'
                                        ? 'text-emerald-700'
                                        : check.result === 'gate'
                                        ? 'text-amber-700'
                                        : 'text-rose-700'
                                    }`}
                                  >
                                    {rule?.must}
                                  </p>
                                  {check.reason && (
                                    <div
                                      className={`mt-2 p-2 rounded ${
                                        check.result === 'pass'
                                          ? 'bg-emerald-100'
                                          : check.result === 'gate'
                                          ? 'bg-amber-100'
                                          : 'bg-rose-100'
                                      }`}
                                    >
                                      <span
                                        className={`text-xs font-semibold ${
                                          check.result === 'pass'
                                            ? 'text-emerald-900'
                                            : check.result === 'gate'
                                            ? 'text-amber-900'
                                            : 'text-rose-900'
                                        }`}
                                      >
                                        Reason:{' '}
                                      </span>
                                      <span
                                        className={`text-xs ${
                                          check.result === 'pass'
                                            ? 'text-emerald-800'
                                            : check.result === 'gate'
                                            ? 'text-amber-800'
                                            : 'text-rose-800'
                                        }`}
                                      >
                                        {check.reason}
                                      </span>
                                    </div>
                                  )}
                                  {check.result === 'override' && (
                                    <button
                                      onClick={() => setDisputeFormOpen(true)}
                                      className="mt-3 w-full px-3 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                                    >
                                      <MessageSquare className="w-4 h-4" />
                                      Open Dispute
                                    </button>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <p className="text-sm text-slate-500">
                            No business law checks for this entry
                          </p>
                        )}
                      </div>

                      <div className="border-t border-slate-200 pt-6">
                        <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                          <FileText className="w-5 h-5 text-slate-600" />
                          Evidence Artifacts
                        </h3>
                        <div className="space-y-2">
                          {selectedEntry.evidence.map((ev, idx) => {
                            const isExpanded = expandedEvidence.has(ev.ref);
                            const EvidenceIcon =
                              ev.type === 'scan'
                                ? Search
                                : ev.type === 'form'
                                ? FileText
                                : ev.type === 'photo'
                                ? Image
                                : Hash;
                            return (
                              <div
                                key={idx}
                                className="border border-slate-200 rounded-lg overflow-hidden"
                              >
                                <button
                                  onClick={() => toggleEvidence(ev.ref)}
                                  className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100 transition-colors flex items-center justify-between"
                                >
                                  <div className="flex items-center gap-3">
                                    <EvidenceIcon className="w-4 h-4 text-slate-600" />
                                    <div className="text-left">
                                      <div className="text-sm font-medium text-slate-900">
                                        {ev.label}
                                      </div>
                                      <div className="text-xs text-slate-500 font-mono">
                                        {redactPII(ev.ref, piiRedaction)}
                                      </div>
                                    </div>
                                  </div>
                                  {isExpanded ? (
                                    <ChevronDown className="w-4 h-4 text-slate-600" />
                                  ) : (
                                    <ChevronRight className="w-4 h-4 text-slate-600" />
                                  )}
                                </button>
                                {isExpanded && (
                                  <div className="px-4 py-3 bg-white border-t border-slate-200">
                                    <div className="text-xs text-slate-600 space-y-1">
                                      <div>
                                        <span className="font-semibold">
                                          Type:
                                        </span>{' '}
                                        {ev.type}
                                      </div>
                                      {ev.meta && (
                                        <div>
                                          <span className="font-semibold">
                                            Meta:
                                          </span>{' '}
                                          {ev.meta}
                                        </div>
                                      )}
                                      {ev.type === 'photo' && (
                                        <div className="mt-2 p-4 bg-slate-100 rounded border-2 border-dashed border-slate-300 text-center text-slate-500">
                                          [Photo placeholder - not loaded for
                                          demo]
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="border-t border-slate-200 pt-6">
                        <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                          <Hash className="w-5 h-5 text-slate-600" />
                          Chain of Custody
                        </h3>
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                          <div className="flex items-center gap-3 text-sm">
                            <div className="flex-1">
                              <div className="text-xs text-slate-600 mb-1">
                                Previous Hash
                              </div>
                              <div className="font-mono text-slate-900 bg-white px-3 py-2 rounded border border-slate-300">
                                {selectedEntry.prev_hash || 'Genesis'}
                              </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-400" />
                            <div className="flex-1">
                              <div className="text-xs text-slate-600 mb-1">
                                Current Hash
                              </div>
                              <div className="font-mono text-slate-900 bg-white px-3 py-2 rounded border border-slate-300">
                                {selectedEntry.hash}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'json' && (
                    <div>
                      <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto text-xs font-mono">
                        {JSON.stringify(
                          {
                            ...selectedEntry,
                            actor_name: redactPII(
                              selectedEntry.actor_name,
                              piiRedaction
                            ),
                            evidence: selectedEntry.evidence.map((ev) => ({
                              ...ev,
                              ref: redactPII(ev.ref, piiRedaction),
                            })),
                          },
                          null,
                          2
                        )}
                      </pre>
                    </div>
                  )}

                  {activeTab === 'diff' && (
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <label className="block text-xs font-semibold text-slate-600 uppercase mb-2">
                            Snapshot A
                          </label>
                          <select
                            value={diffSnapshotA}
                            onChange={(e) => setDiffSnapshotA(e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-500"
                          >
                            {SNAPSHOTS.map((snap) => (
                              <option key={snap.id} value={snap.id}>
                                {snap.id} - {formatTimestamp(snap.ts)}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="flex-1">
                          <label className="block text-xs font-semibold text-slate-600 uppercase mb-2">
                            Snapshot B
                          </label>
                          <select
                            value={diffSnapshotB}
                            onChange={(e) => setDiffSnapshotB(e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-500"
                          >
                            {SNAPSHOTS.map((snap) => (
                              <option key={snap.id} value={snap.id}>
                                {snap.id} - {formatTimestamp(snap.ts)}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="border border-slate-200 rounded-lg overflow-hidden">
                        <table className="w-full">
                          <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                              <th className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase">
                                Field
                              </th>
                              <th className="px-4 py-3 text-center text-xs font-bold text-slate-600 uppercase">
                                Snapshot A
                              </th>
                              <th className="px-4 py-3 text-center text-xs font-bold text-slate-600 uppercase">
                                Snapshot B
                              </th>
                              <th className="px-4 py-3 text-center text-xs font-bold text-slate-600 uppercase">
                                Delta
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {['I', 'S', 'B', 'A', 'R'].map((field) => {
                              const valA =
                                snapshotA?.isbar[
                                  field as keyof typeof snapshotA.isbar
                                ];
                              const valB =
                                snapshotB?.isbar[
                                  field as keyof typeof snapshotB.isbar
                                ];
                              const changed = valA !== valB;
                              return (
                                <tr
                                  key={field}
                                  className={`border-b border-slate-100 ${
                                    changed ? 'bg-amber-50' : ''
                                  }`}
                                >
                                  <td className="px-4 py-3 text-sm font-medium text-slate-900">
                                    {field} (
                                    {field === 'I'
                                      ? 'Identification'
                                      : field === 'S'
                                      ? 'Situation'
                                      : field === 'B'
                                      ? 'Background'
                                      : field === 'A'
                                      ? 'Assessment'
                                      : 'Recommendation'}
                                    )
                                  </td>
                                  <td className="px-4 py-3 text-center">
                                    {valA ? (
                                      <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                                    ) : (
                                      <XCircle className="w-5 h-5 text-red-500 mx-auto" />
                                    )}
                                  </td>
                                  <td className="px-4 py-3 text-center">
                                    {valB ? (
                                      <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                                    ) : (
                                      <XCircle className="w-5 h-5 text-red-500 mx-auto" />
                                    )}
                                  </td>
                                  <td className="px-4 py-3 text-center">
                                    {changed ? (
                                      <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold">
                                        CHANGED
                                      </span>
                                    ) : (
                                      <span className="text-xs text-slate-400">
                                        -
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-12 text-center">
                <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">
                  Select a trace entry from the timeline to view details
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="bg-white border-t border-slate-200 shadow-sm sticky bottom-0 z-40">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-3">
              <button
                onClick={startReplay}
                disabled={filteredTrace.length === 0}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Play className="w-4 h-4" />
                Replay
              </button>
              <button
                onClick={exportJSON}
                disabled={filteredTrace.length === 0}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" />
                Export JSON
              </button>
            </div>
            <div className="flex gap-3">
              <button
                onClick={navigateToSwimlane}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors"
              >
                <Activity className="w-4 h-4" />
                Go to Swimlane
              </button>
              <button
                onClick={navigateToKPI}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors"
              >
                <BarChart3 className="w-4 h-4" />
                Go to KPI
              </button>
            </div>
          </div>
        </div>
      </footer>

      {disputeFormOpen && selectedEntry && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-6"
          onClick={() => setDisputeFormOpen(false)}
        >
          <div
            className="bg-white rounded-lg shadow-2xl max-w-lg w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-slate-600" />
                Lodge Dispute
              </h2>
            </div>
            <div className="px-6 py-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Dispute Reason
                </label>
                <textarea
                  value={disputeReason}
                  onChange={(e) => setDisputeReason(e.target.value)}
                  placeholder="Describe the reason for disputing this override..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Reviewer Name
                </label>
                <input
                  type="text"
                  value={disputeReviewer}
                  onChange={(e) => setDisputeReviewer(e.target.value)}
                  placeholder="Quality RN"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
              <button
                onClick={() => setDisputeFormOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={submitDispute}
                disabled={!disputeReason || !disputeReviewer}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Dispute
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
