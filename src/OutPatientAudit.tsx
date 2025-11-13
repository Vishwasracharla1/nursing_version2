import React, { useState } from 'react';
import {
  Shield,
  User,
  Bot,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Filter,
  Download,
  Play,
  Pause,
  Eye,
  EyeOff,
  FileText,
  Hash,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Search,
  Calendar,
  BarChart3,
  Stethoscope,
  AlertCircle,
  X,
} from 'lucide-react';

type Actor = 'OH' | 'DH';
type Result = 'pass' | 'blocked' | 'override' | 'warning';

interface BlockchainEntry {
  id: string;
  timestamp: string;
  actor: Actor;
  step: string;
  action: string;
  bl?: string;
  result: Result;
  evidence?: string[];
  reason?: string;
  hash: string;
  previousHash: string;
}

interface FilterState {
  actor: string;
  step: string;
  bl: string;
  result: string;
  dateRange: string;
}

const mockBlockchainEntries: BlockchainEntry[] = [
  {
    id: 'BT-01',
    timestamp: '2024-01-15 09:30:15',
    actor: 'OH',
    step: 'OP-REG-01',
    action: 'Verified ID',
    bl: 'BL.id.verification',
    result: 'pass',
    evidence: ['ID Scan', 'Photo Match'],
    hash: 'a3f7c9d2e1b4...',
    previousHash: '0000000000...',
  },
  {
    id: 'BT-02',
    timestamp: '2024-01-15 09:32:48',
    actor: 'DH',
    step: 'OP-TRI-02',
    action: 'Auto-EWS calculation',
    result: 'pass',
    evidence: ['Vitals Data', 'EWS Score: 2'],
    hash: 'b8e4d1c5f2a9...',
    previousHash: 'a3f7c9d2e1b4...',
  },
  {
    id: 'BT-03',
    timestamp: '2024-01-15 09:35:22',
    actor: 'OH',
    step: 'OP-DOC-03',
    action: 'Documented chief complaint',
    bl: 'BL.doc.completeness',
    result: 'pass',
    evidence: ['Clinical Note', 'SNOMED Code'],
    hash: 'c2f9e8a7d4b3...',
    previousHash: 'b8e4d1c5f2a9...',
  },
  {
    id: 'BT-04',
    timestamp: '2024-01-15 09:38:56',
    actor: 'DH',
    step: 'OP-ORD-04',
    action: 'Medication safety check',
    bl: 'BL.med.safety',
    result: 'pass',
    evidence: ['Allergy Check: Clear', 'Interaction Check: Clear'],
    hash: 'd7a3b8c4e2f1...',
    previousHash: 'c2f9e8a7d4b3...',
  },
  {
    id: 'BT-05',
    timestamp: '2024-01-15 09:42:10',
    actor: 'OH',
    step: 'OP-ORD-04',
    action: 'Attempt med without allergy check',
    bl: 'BL.med.safety',
    result: 'blocked',
    evidence: ['System Block', 'Required: Allergy Verification'],
    hash: 'e1c8d4f9a2b7...',
    previousHash: 'd7a3b8c4e2f1...',
  },
  {
    id: 'BT-06',
    timestamp: '2024-01-15 09:45:33',
    actor: 'OH',
    step: 'OP-PROC-05',
    action: 'Minor procedure completed',
    bl: 'BL.asepsis',
    result: 'pass',
    evidence: ['Aseptic Checklist', 'Procedure Note'],
    hash: 'f5d2e7c1b9a4...',
    previousHash: 'e1c8d4f9a2b7...',
  },
  {
    id: 'BT-07',
    timestamp: '2024-01-15 09:48:21',
    actor: 'DH',
    step: 'OP-EDU-06',
    action: 'Generated patient education',
    result: 'pass',
    evidence: ['Education Handout', 'Delivery Confirmed'],
    hash: 'g3e8f4c2d1a7...',
    previousHash: 'f5d2e7c1b9a4...',
  },
  {
    id: 'BT-08',
    timestamp: '2024-01-15 09:52:45',
    actor: 'OH',
    step: 'OP-DSC-07',
    action: 'Discharge override',
    bl: 'BL.discharge.criteria',
    result: 'override',
    reason: 'Physician authorization - Dr. Sharma',
    evidence: ['Override Authorization', 'Physician Sign-off'],
    hash: 'h8f3d9e2c4b1...',
    previousHash: 'g3e8f4c2d1a7...',
  },
  {
    id: 'BT-09',
    timestamp: '2024-01-15 09:55:12',
    actor: 'DH',
    step: 'OP-DSC-07',
    action: 'Discharge plan generated',
    result: 'pass',
    evidence: ['Discharge Summary', 'Follow-up Schedule'],
    hash: 'i2d7e9f1c8a3...',
    previousHash: 'h8f3d9e2c4b1...',
  },
  {
    id: 'BT-10',
    timestamp: '2024-01-15 09:58:30',
    actor: 'OH',
    step: 'OP-DSC-07',
    action: 'Visit completed',
    result: 'pass',
    evidence: ['Final Documentation', 'Billing Sent'],
    hash: 'j7e4f8c3d2a9...',
    previousHash: 'i2d7e9f1c8a3...',
  },
];

const businessLaws: Record<string, string> = {
  'BL.id.verification': '2-factor ID before care',
  'BL.vitals.protocol': 'Follow OP vitals protocol',
  'BL.doc.completeness': 'All mandatory documentation',
  'BL.med.safety': 'Check allergies & interactions',
  'BL.asepsis': 'Aseptic technique checklist',
  'BL.discharge.criteria': 'Safe discharge criteria met',
};

const stepLabels: Record<string, string> = {
  'OP-REG-01': 'Registration & ID Check',
  'OP-TRI-02': 'Triage & Vitals',
  'OP-DOC-03': 'Chief Complaint & History',
  'OP-ORD-04': 'Carry Out Doctor Orders',
  'OP-PROC-05': 'Minor Procedures',
  'OP-EDU-06': 'Patient Education',
  'OP-DSC-07': 'Discharge + Follow-up',
};

export default function OutPatientAudit() {
  const [entries] = useState<BlockchainEntry[]>(mockBlockchainEntries);
  const [selectedEntry, setSelectedEntry] = useState<BlockchainEntry | null>(null);
  const [piiRedacted, setPiiRedacted] = useState(false);
  const [isReplaying, setIsReplaying] = useState(false);
  const [replayIndex, setReplayIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    actor: 'all',
    step: 'all',
    bl: 'all',
    result: 'all',
    dateRange: 'today',
  });
  const [showFilters, setShowFilters] = useState(false);

  const getActorIcon = (actor: Actor) => {
    return actor === 'OH' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />;
  };

  const getActorLabel = (actor: Actor) => {
    return actor === 'OH' ? 'Organic Human' : 'Digital Agent';
  };

  const getActorColor = (actor: Actor) => {
    return actor === 'OH' ? 'bg-primary-50 text-primary-700 border-primary-200' : 'bg-teal-50 text-teal-700 border-teal-200';
  };

  const getResultIcon = (result: Result) => {
    switch (result) {
      case 'pass':
        return <CheckCircle2 className="w-5 h-5 text-teal-600" />;
      case 'blocked':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'override':
        return <AlertTriangle className="w-5 h-5 text-amber-600" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-amber-600" />;
      default:
        return null;
    }
  };

  const getResultColor = (result: Result) => {
    switch (result) {
      case 'pass':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'blocked':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'override':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'warning':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getResultLabel = (result: Result) => {
    switch (result) {
      case 'pass':
        return 'Passed';
      case 'blocked':
        return 'Blocked';
      case 'override':
        return 'Override';
      case 'warning':
        return 'Warning';
      default:
        return result;
    }
  };

  const getRiskLevel = (result: Result) => {
    switch (result) {
      case 'blocked':
        return 'high';
      case 'override':
        return 'medium';
      case 'warning':
        return 'medium';
      case 'pass':
        return 'low';
      default:
        return 'low';
    }
  };

  const redactPII = (text: string) => {
    if (!piiRedacted) return text;
    return text.replace(/Dr\.\s+\w+/g, 'Dr. [REDACTED]').replace(/\d{3}-\d{2}-\d{4}/g, 'XXX-XX-XXXX');
  };

  const filteredEntries = entries.filter((entry) => {
    if (filters.actor !== 'all' && entry.actor !== filters.actor) return false;
    if (filters.step !== 'all' && entry.step !== filters.step) return false;
    if (filters.bl !== 'all' && entry.bl !== filters.bl) return false;
    if (filters.result !== 'all' && entry.result !== filters.result) return false;
    if (searchTerm && !entry.action.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const handleReplay = () => {
    if (isReplaying) {
      setIsReplaying(false);
      return;
    }

    setIsReplaying(true);
    setReplayIndex(0);

    const interval = setInterval(() => {
      setReplayIndex((prev) => {
        if (prev >= filteredEntries.length - 1) {
          setIsReplaying(false);
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(filteredEntries, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `opd-audit-trail-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  const handleOpenException = () => {
    const newEntry: BlockchainEntry = {
      id: `BT-${entries.length + 1}`,
      timestamp: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
      actor: 'OH',
      step: 'EXCEPTION',
      action: 'Clinical exception opened',
      result: 'warning',
      reason: 'Manual exception logged by nurse',
      evidence: ['Exception Form', 'Nurse Signature'],
      hash: `z${Math.random().toString(36).substr(2, 9)}...`,
      previousHash: entries[entries.length - 1]?.hash || '0000000000...',
    };
    alert(`Exception entry created:\n${JSON.stringify(newEntry, null, 2)}`);
  };

  const statsData = {
    total: entries.length,
    passed: entries.filter((e) => e.result === 'pass').length,
    blocked: entries.filter((e) => e.result === 'blocked').length,
    overrides: entries.filter((e) => e.result === 'override').length,
    ohActions: entries.filter((e) => e.actor === 'OH').length,
    dhActions: entries.filter((e) => e.actor === 'DH').length,
  };

  return (
    <div className="min-h-screen bg-background-primary">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Out-Patient Audit Console</h1>
                <p className="text-sm text-gray-600">Blockchain Trace & Evidence Trail</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setPiiRedacted(!piiRedacted)}
                className={`px-4 py-2 border rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                  piiRedacted
                    ? 'bg-primary-50 border-primary-300 text-primary-700'
                    : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {piiRedacted ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {piiRedacted ? 'PII Redacted' : 'Show PII'}
              </button>
              <button
                onClick={handleReplay}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                  isReplaying
                    ? 'bg-red-500 hover:bg-red-600 text-white'
                    : 'bg-primary-500 hover:bg-primary-600 text-white'
                }`}
              >
                {isReplaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isReplaying ? 'Stop Replay' : 'Replay Timeline'}
              </button>
              <button
                onClick={handleExportJSON}
                className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export JSON
              </button>
              <button
                onClick={handleOpenException}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-sm font-medium rounded-lg transition-all shadow-sm flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4" />
                Open Clinical Exception
              </button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-6 gap-4 mb-4">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-lg p-3">
              <div className="text-xs text-gray-600 mb-1">Total Entries</div>
              <div className="text-2xl font-bold text-gray-900">{statsData.total}</div>
            </div>
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 border border-teal-200 rounded-lg p-3">
              <div className="text-xs text-teal-700 mb-1">Passed</div>
              <div className="text-2xl font-bold text-teal-900">{statsData.passed}</div>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-lg p-3">
              <div className="text-xs text-red-700 mb-1">Blocked</div>
              <div className="text-2xl font-bold text-red-900">{statsData.blocked}</div>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-lg p-3">
              <div className="text-xs text-amber-700 mb-1">Overrides</div>
              <div className="text-2xl font-bold text-amber-900">{statsData.overrides}</div>
            </div>
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-lg p-3">
              <div className="text-xs text-primary-700 mb-1">Human Actions</div>
              <div className="text-2xl font-bold text-primary-900">{statsData.ohActions}</div>
            </div>
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 border border-teal-200 rounded-lg p-3">
              <div className="text-xs text-teal-700 mb-1">AI Actions</div>
              <div className="text-2xl font-bold text-teal-900">{statsData.dhActions}</div>
            </div>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search actions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2 border rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                showFilters ? 'bg-primary-50 border-primary-300 text-primary-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Filter className="w-4 h-4" />
              Filters
              {showFilters ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
              <div className="grid grid-cols-5 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-700 mb-1 block">Actor</label>
                  <select
                    value={filters.actor}
                    onChange={(e) => setFilters({ ...filters, actor: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="all">All Actors</option>
                    <option value="OH">Organic Human</option>
                    <option value="DH">Digital Agent</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-700 mb-1 block">Step</label>
                  <select
                    value={filters.step}
                    onChange={(e) => setFilters({ ...filters, step: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="all">All Steps</option>
                    {Object.keys(stepLabels).map((step) => (
                      <option key={step} value={step}>
                        {step}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-700 mb-1 block">Business Law</label>
                  <select
                    value={filters.bl}
                    onChange={(e) => setFilters({ ...filters, bl: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="all">All BLs</option>
                    {Object.keys(businessLaws).map((bl) => (
                      <option key={bl} value={bl}>
                        {bl}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-700 mb-1 block">Result</label>
                  <select
                    value={filters.result}
                    onChange={(e) => setFilters({ ...filters, result: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="all">All Results</option>
                    <option value="pass">Passed</option>
                    <option value="blocked">Blocked</option>
                    <option value="override">Override</option>
                    <option value="warning">Warning</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-700 mb-1 block">Date Range</label>
                  <select
                    value={filters.dateRange}
                    onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="today">Today</option>
                    <option value="yesterday">Yesterday</option>
                    <option value="week">Last 7 Days</option>
                    <option value="month">Last 30 Days</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1800px] mx-auto px-6 py-6">
        <div className="flex gap-6">
          {/* Timeline */}
          <div className="flex-1">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Blockchain Timeline</h3>
                <div className="text-sm text-gray-600">
                  Showing {filteredEntries.length} of {entries.length} entries
                </div>
              </div>

              <div className="space-y-4">
                {filteredEntries.map((entry, index) => {
                  const isHighlighted = isReplaying && index <= replayIndex;
                  const isCurrent = isReplaying && index === replayIndex;

                  return (
                    <div
                      key={entry.id}
                      onClick={() => setSelectedEntry(entry)}
                      className={`relative p-4 border-2 rounded-xl transition-all cursor-pointer ${
                        isCurrent
                          ? 'border-primary-500 bg-primary-50 shadow-lg scale-105'
                          : isHighlighted
                          ? 'border-teal-300 bg-teal-50'
                          : selectedEntry?.id === entry.id
                          ? 'border-primary-300 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                      }`}
                    >
                      {/* Timeline connector */}
                      {index < filteredEntries.length - 1 && (
                        <div className="absolute left-8 top-full h-4 w-0.5 bg-gray-300"></div>
                      )}

                      <div className="flex items-start gap-4">
                        {/* Left: Actor Badge */}
                        <div
                          className={`flex-shrink-0 w-12 h-12 rounded-lg border-2 flex items-center justify-center ${getActorColor(
                            entry.actor
                          )}`}
                        >
                          {getActorIcon(entry.actor)}
                        </div>

                        {/* Middle: Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-mono text-gray-500">{entry.id}</span>
                            <span className={`px-2 py-0.5 rounded text-xs font-medium border ${getActorColor(entry.actor)}`}>
                              {getActorLabel(entry.actor)}
                            </span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                              {stepLabels[entry.step] || entry.step}
                            </span>
                          </div>

                          <div className="text-sm font-semibold text-gray-900 mb-1">{redactPII(entry.action)}</div>

                          <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                            <Clock className="w-3 h-3" />
                            {entry.timestamp}
                          </div>

                          {entry.bl && (
                            <div className="flex items-start gap-1.5 px-2 py-1 bg-primary-50 border border-primary-200 rounded text-xs mb-2">
                              <Shield className="w-3 h-3 text-primary-600 mt-0.5 flex-shrink-0" />
                              <span className="text-primary-700">{businessLaws[entry.bl]}</span>
                            </div>
                          )}

                          {entry.evidence && entry.evidence.length > 0 && (
                            <div className="flex flex-wrap gap-1 mb-2">
                              {entry.evidence.map((ev, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-1 bg-teal-50 border border-teal-200 rounded text-xs text-teal-700"
                                >
                                  {redactPII(ev)}
                                </span>
                              ))}
                            </div>
                          )}

                          {entry.reason && (
                            <div className="text-xs text-gray-600 italic mb-2">Reason: {redactPII(entry.reason)}</div>
                          )}

                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Hash className="w-3 h-3" />
                            <code className="font-mono">{entry.hash}</code>
                          </div>
                        </div>

                        {/* Right: Result Badge */}
                        <div className={`flex-shrink-0 px-3 py-1.5 rounded-lg border-2 flex items-center gap-2 ${getResultColor(entry.result)}`}>
                          {getResultIcon(entry.result)}
                          <span className="text-xs font-semibold">{getResultLabel(entry.result)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Detail Drawer */}
          {selectedEntry && (
            <div className="w-96 flex-shrink-0">
              <div className="bg-white border border-gray-200 rounded-xl shadow-card sticky top-24">
                <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-900">Entry Details</h3>
                  <button
                    onClick={() => setSelectedEntry(null)}
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                  >
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                </div>

                <div className="p-4 space-y-4">
                  {/* Entry ID */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-1">Entry ID</div>
                    <div className="text-sm font-mono text-primary-600">{selectedEntry.id}</div>
                  </div>

                  {/* Timestamp */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-1">Timestamp</div>
                    <div className="flex items-center gap-2 text-sm text-gray-900">
                      <Clock className="w-4 h-4 text-gray-400" />
                      {selectedEntry.timestamp}
                    </div>
                  </div>

                  {/* Actor */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-1">Actor</div>
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border ${getActorColor(selectedEntry.actor)}`}>
                      {getActorIcon(selectedEntry.actor)}
                      <span className="text-sm font-medium">{getActorLabel(selectedEntry.actor)}</span>
                    </div>
                  </div>

                  {/* Step */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-1">Workflow Step</div>
                    <div className="text-sm text-gray-900">
                      <div className="font-medium">{stepLabels[selectedEntry.step] || selectedEntry.step}</div>
                      <div className="text-xs text-gray-600 font-mono">{selectedEntry.step}</div>
                    </div>
                  </div>

                  {/* Action */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-1">Action Performed</div>
                    <div className="text-sm text-gray-900">{redactPII(selectedEntry.action)}</div>
                  </div>

                  {/* Business Law */}
                  {selectedEntry.bl && (
                    <div>
                      <div className="text-xs font-semibold text-gray-700 mb-1">Business Law</div>
                      <div className="p-2 bg-primary-50 border border-primary-200 rounded-lg">
                        <div className="text-xs font-mono text-primary-600 mb-1">{selectedEntry.bl}</div>
                        <div className="text-xs text-primary-700">{businessLaws[selectedEntry.bl]}</div>
                      </div>
                    </div>
                  )}

                  {/* Result */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-1">Result</div>
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border ${getResultColor(selectedEntry.result)}`}>
                      {getResultIcon(selectedEntry.result)}
                      <span className="text-sm font-semibold">{getResultLabel(selectedEntry.result)}</span>
                    </div>
                  </div>

                  {/* Risk Level */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-1">Risk Level</div>
                    <div
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        getRiskLevel(selectedEntry.result) === 'high'
                          ? 'bg-red-100 text-red-700'
                          : getRiskLevel(selectedEntry.result) === 'medium'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-teal-100 text-teal-700'
                      }`}
                    >
                      {getRiskLevel(selectedEntry.result).toUpperCase()}
                    </div>
                  </div>

                  {/* Reason */}
                  {selectedEntry.reason && (
                    <div>
                      <div className="text-xs font-semibold text-gray-700 mb-1">Reason</div>
                      <div className="text-sm text-gray-700 italic p-2 bg-amber-50 border border-amber-200 rounded">
                        {redactPII(selectedEntry.reason)}
                      </div>
                    </div>
                  )}

                  {/* Evidence */}
                  {selectedEntry.evidence && selectedEntry.evidence.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold text-gray-700 mb-2">Evidence Tags</div>
                      <div className="space-y-1">
                        {selectedEntry.evidence.map((ev, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-2 bg-teal-50 border border-teal-200 rounded">
                            <FileText className="w-3 h-3 text-teal-600 flex-shrink-0" />
                            <span className="text-xs text-teal-700">{redactPII(ev)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Blockchain Hash */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-1">Chain Hash</div>
                    <div className="p-2 bg-gray-50 border border-gray-200 rounded font-mono text-xs text-gray-900 break-all">
                      {selectedEntry.hash}
                    </div>
                  </div>

                  {/* Previous Hash */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-1">Previous Hash</div>
                    <div className="p-2 bg-gray-50 border border-gray-200 rounded font-mono text-xs text-gray-600 break-all">
                      {selectedEntry.previousHash}
                    </div>
                  </div>

                  {/* Chain Verification */}
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-2 p-3 bg-teal-50 border border-teal-200 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-teal-600" />
                      <div>
                        <div className="text-xs font-semibold text-teal-900">Chain Verified</div>
                        <div className="text-xs text-teal-700">Hash integrity confirmed</div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-gray-200 space-y-2">
                    <button className="w-full px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      View in Workflow
                    </button>
                    <button className="w-full px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" />
                      Export Entry
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
