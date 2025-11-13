import React, { useState, useMemo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle2,
  Activity,
  Shield,
  FileText,
  Calendar,
  Filter,
  ChevronRight,
  X,
  Zap,
  Eye,
  ExternalLink,
  ArrowUpCircle,
  BarChart3,
  Clock,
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

const INITIAL_BR_KPIS = [
  {
    id: 'BR.med_accuracy',
    name: 'Medication Administration Accuracy',
    target: 0.995,
    current: 0.991,
    unit: 'ratio',
    bl_refs: ['BL.med.safety'],
    contributors: ['IP-INT-02a (BCMA)', 'IP-INT-02b (Dual RN)'],
    trend: [0.988, 0.989, 0.991, 0.992, 0.991],
    dimensions: { unit: 'IP - Ward A', shift: 'Day' },
  },
  {
    id: 'BR.vitals_compliance',
    name: 'Vitals Compliance',
    target: 0.97,
    current: 0.953,
    unit: 'ratio',
    bl_refs: ['BL.vitals.schedule'],
    contributors: [
      'IP-ADM-01b (Baseline Vitals)',
      'IP-INT-02c (I/O & schedule)',
    ],
    trend: [0.94, 0.946, 0.952, 0.956, 0.953],
    dimensions: { unit: 'IP - Ward A', shift: 'Day' },
  },
  {
    id: 'BR.sbar_complete',
    name: 'ISBAR Handoff Completeness',
    target: 0.99,
    current: 0.984,
    unit: 'ratio',
    bl_refs: ['BL.handoff.quality'],
    contributors: [
      'IP-DOC-03a (Progress Note)',
      'IP-DOC-03b (ISBAR Handoff)',
    ],
    trend: [0.978, 0.981, 0.983, 0.985, 0.984],
    dimensions: { unit: 'IP - Ward A', shift: 'Day' },
  },
  {
    id: 'BR.doc_time',
    name: 'Avg Documentation Time per Shift (mins)',
    target: 35,
    current: 39,
    unit: 'minutes',
    bl_refs: ['BL.handoff.quality'],
    contributors: ['IP-DOC-03a', 'IP-DOC-03b'],
    trend: [42, 41, 40, 39, 39],
    dimensions: { unit: 'IP - Ward A', shift: 'Day' },
  },
  {
    id: 'BR.disch_before_noon',
    name: 'Discharge Before Noon',
    target: 0.45,
    current: 0.38,
    unit: 'ratio',
    bl_refs: [],
    contributors: [
      'IP-DIS-04a (Readiness & final vitals)',
      'IP-DIS-04b (Education & teach-back)',
    ],
    trend: [0.34, 0.37, 0.36, 0.39, 0.38],
    dimensions: { unit: 'IP - Ward A', shift: 'Day' },
  },
  {
    id: 'BR.education_completion',
    name: 'Patient Education Completion',
    target: 0.98,
    current: 0.965,
    unit: 'ratio',
    bl_refs: [],
    contributors: ['IP-DIS-04b (Education & teach-back)'],
    trend: [0.958, 0.962, 0.967, 0.966, 0.965],
    dimensions: { unit: 'IP - Ward A', shift: 'Day' },
  },
];

const QUALITY_INDICATORS = [
  {
    id: 'QI.pressure_injury',
    name: 'Hospital-Acquired Pressure Injury (HAPI)',
    rate_per_1000: 0.9,
    target: 0.7,
  },
  {
    id: 'QI.falls',
    name: 'Patient Falls with Injury',
    rate_per_1000: 0.6,
    target: 0.4,
  },
  { id: 'QI.clabsi', name: 'CLABSI', rate_per_1000: 0.2, target: 0.1 },
];

const INCIDENTS = [
  {
    id: 'INC-001',
    date: '2025-10-20',
    type: 'Med Override',
    bl: 'BL.med.safety',
    summary: 'BCMA override without second RN',
    status: 'Open',
  },
  {
    id: 'INC-002',
    date: '2025-10-21',
    type: 'Vitals Missed',
    bl: 'BL.vitals.schedule',
    summary: 'Missed 2am vitals for high acuity',
    status: 'Under Review',
  },
  {
    id: 'INC-003',
    date: '2025-10-22',
    type: 'Handoff Gap',
    bl: 'BL.handoff.quality',
    summary: 'ISBAR assessment incomplete at transfer',
    status: 'Closed',
  },
];

type KPI = typeof INITIAL_BR_KPIS[0];

function kpiStatus(k: KPI): 'On Track' | 'At Risk' | 'Off Track' {
  if (k.unit === 'minutes') {
    if (k.current <= k.target) return 'On Track';
    if (k.current <= k.target + 3) return 'At Risk';
    return 'Off Track';
  } else {
    if (k.current >= k.target) return 'On Track';
    if (k.current >= k.target - 0.01) return 'At Risk';
    return 'Off Track';
  }
}

function Sparkline({ data, width = 80, height = 24, color = '#10b981' }: { data: number[]; width?: number; height?: number; color?: string }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((val, idx) => {
      const x = (idx / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * height;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg width={width} height={height} className="inline-block">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MultiLineChart({ kpis }: { kpis: KPI[] }) {
  const width = 500;
  const height = 200;
  const padding = 40;

  const colors = ['#3b82f6', '#10b981', '#8b5cf6'];

  const allValues = kpis.flatMap((k) => k.trend);
  const min = Math.min(...allValues) * 0.98;
  const max = Math.max(...allValues) * 1.02;
  const range = max - min || 1;

  const createPath = (trend: number[]) => {
    return trend
      .map((val, idx) => {
        const x = padding + (idx / (trend.length - 1)) * (width - 2 * padding);
        const y = padding + (1 - (val - min) / range) * (height - 2 * padding);
        return idx === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
      })
      .join(' ');
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
      <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-blue-600" />
        KPI Trends Over Time
      </h3>
      <svg width={width} height={height} className="w-full">
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="#e2e8f0"
          strokeWidth="1"
        />
        <line
          x1={padding}
          y1={padding}
          x2={padding}
          y2={height - padding}
          stroke="#e2e8f0"
          strokeWidth="1"
        />

        {kpis.map((kpi, idx) => (
          <path
            key={kpi.id}
            d={createPath(kpi.trend)}
            fill="none"
            stroke={colors[idx]}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}

        {kpis.map((kpi, idx) =>
          kpi.trend.map((val, pointIdx) => {
            const x =
              padding +
              (pointIdx / (kpi.trend.length - 1)) * (width - 2 * padding);
            const y =
              padding + (1 - (val - min) / range) * (height - 2 * padding);
            return (
              <circle
                key={`${kpi.id}-${pointIdx}`}
                cx={x}
                cy={y}
                r="3"
                fill={colors[idx]}
              />
            );
          })
        )}

        <text x={10} y={padding - 10} fontSize="12" fill="#64748b">
          {(max * 100).toFixed(1)}%
        </text>
        <text x={10} y={height - padding + 20} fontSize="12" fill="#64748b">
          {(min * 100).toFixed(1)}%
        </text>
      </svg>
      <div className="flex justify-center gap-6 mt-4">
        {kpis.map((kpi, idx) => (
          <div key={kpi.id} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: colors[idx] }}
            />
            <span className="text-xs text-slate-600">{kpi.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ComplianceByBLChart({ kpis }: { kpis: KPI[] }) {
  const width = 400;
  const height = 200;
  const padding = 40;

  const blCategories = useMemo(() => {
    const categories: Record<string, { name: string; values: number[] }> = {};
    BL_RULES.forEach((rule) => {
      categories[rule.id] = { name: rule.title, values: [] };
    });

    kpis.forEach((kpi) => {
      if (kpi.unit === 'ratio') {
        kpi.bl_refs.forEach((blId) => {
          if (categories[blId]) {
            categories[blId].values.push(kpi.current);
          }
        });
      }
    });

    return Object.entries(categories)
      .filter(([_, data]) => data.values.length > 0)
      .map(([id, data]) => ({
        id,
        name: data.name,
        avg: data.values.reduce((a, b) => a + b, 0) / data.values.length,
      }));
  }, [kpis]);

  const maxVal = Math.max(...blCategories.map((c) => c.avg), 1);
  const barWidth = (width - 2 * padding) / blCategories.length - 20;

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
      <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-purple-600" />
        Compliance by Business Law Category
      </h3>
      <svg width={width} height={height} className="w-full">
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="#e2e8f0"
          strokeWidth="1"
        />
        <line
          x1={padding}
          y1={padding}
          x2={padding}
          y2={height - padding}
          stroke="#e2e8f0"
          strokeWidth="1"
        />

        {blCategories.map((cat, idx) => {
          const x =
            padding + idx * ((width - 2 * padding) / blCategories.length) + 10;
          const barHeight = (cat.avg / maxVal) * (height - 2 * padding);
          const y = height - padding - barHeight;

          const color =
            cat.avg >= 0.99
              ? '#10b981'
              : cat.avg >= 0.95
              ? '#f59e0b'
              : '#ef4444';

          return (
            <g key={cat.id}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={color}
                rx="4"
              />
              <text
                x={x + barWidth / 2}
                y={y - 5}
                textAnchor="middle"
                fontSize="11"
                fill="#64748b"
                fontWeight="600"
              >
                {(cat.avg * 100).toFixed(1)}%
              </text>
            </g>
          );
        })}

        <text x={5} y={padding - 5} fontSize="12" fill="#64748b">
          100%
        </text>
      </svg>
      <div className="space-y-1 mt-4">
        {blCategories.map((cat) => (
          <div key={cat.id} className="text-xs text-slate-600 truncate">
            {cat.name}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function KPIDashboard() {
  const [selectedUnit, setSelectedUnit] = useState('IP - Ward A');
  const [selectedShift, setSelectedShift] = useState('Day');
  const [brKpis, setBrKpis] = useState(INITIAL_BR_KPIS);
  const [activeTab, setActiveTab] = useState<'kpi' | 'quality' | 'incidents' | 'drilldown'>('kpi');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [detailsDrawerOpen, setDetailsDrawerOpen] = useState(false);
  const [selectedKpi, setSelectedKpi] = useState<KPI | null>(null);
  const [sortColumn, setSortColumn] = useState<string>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [incidentFilter, setIncidentFilter] = useState<string>('all');
  const [drilldownKpi, setDrilldownKpi] = useState<string>('BR.med_accuracy');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleFilterChange = () => {
    showToast(`Filtered to ${selectedUnit} - ${selectedShift}`);
  };

  const simulateBCMA = () => {
    setBrKpis((prev) =>
      prev.map((kpi) => {
        if (kpi.id === 'BR.med_accuracy') {
          const newCurrent = Math.min(1.0, kpi.current + 0.002);
          const newTrend = [...kpi.trend.slice(1), newCurrent];
          return { ...kpi, current: newCurrent, trend: newTrend };
        }
        return kpi;
      })
    );
    showToast('BCMA scans increased - Med accuracy improved!');
  };

  const simulateVitals = () => {
    setBrKpis((prev) =>
      prev.map((kpi) => {
        if (kpi.id === 'BR.vitals_compliance') {
          const newCurrent = Math.min(1.0, kpi.current + 0.005);
          const newTrend = [...kpi.trend.slice(1), newCurrent];
          return { ...kpi, current: newCurrent, trend: newTrend };
        }
        return kpi;
      })
    );
    showToast('Vitals recorded on-time - Compliance improved!');
  };

  const simulateISBAR = () => {
    setBrKpis((prev) =>
      prev.map((kpi) => {
        if (kpi.id === 'BR.sbar_complete') {
          const newCurrent = Math.min(1.0, kpi.current + 0.004);
          const newTrend = [...kpi.trend.slice(1), newCurrent];
          return { ...kpi, current: newCurrent, trend: newTrend };
        }
        return kpi;
      })
    );
    showToast('ISBAR fields completed - Handoff quality improved!');
  };

  const sortedKpis = useMemo(() => {
    const sorted = [...brKpis].sort((a, b) => {
      let aVal: any = a[sortColumn as keyof KPI];
      let bVal: any = b[sortColumn as keyof KPI];

      if (sortColumn === 'status') {
        aVal = kpiStatus(a);
        bVal = kpiStatus(b);
      }

      if (typeof aVal === 'string') {
        return sortDirection === 'asc'
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }

      return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
    });
    return sorted;
  }, [brKpis, sortColumn, sortDirection]);

  const filteredIncidents = useMemo(() => {
    if (incidentFilter === 'all') return INCIDENTS;
    return INCIDENTS.filter((inc) => inc.bl === incidentFilter);
  }, [incidentFilter]);

  const selectedDrilldownKpi = brKpis.find((k) => k.id === drilldownKpi);

  const navigateToSwimlane = () => {
    alert('Navigation to /ip/swimlane - In production, this would open the IP Swimlane view');
  };

  const navigateToAudit = () => {
    alert('Navigation to /ip/audit - In production, this would open the Audit Trail (BT) view');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500 rounded-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  In-Patient KPI & Compliance
                </h1>
                <p className="text-sm text-slate-600">
                  Real-time monitoring & governance
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setDrawerOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
              >
                <Shield className="w-4 h-4" />
                Governance
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-600" />
              <select
                value={selectedUnit}
                onChange={(e) => {
                  setSelectedUnit(e.target.value);
                  handleFilterChange();
                }}
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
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
                value={selectedShift}
                onChange={(e) => {
                  setSelectedShift(e.target.value);
                  handleFilterChange();
                }}
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {SHIFTS.map((shift) => (
                  <option key={shift} value={shift}>
                    {shift}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-slate-100 rounded-lg">
              <Calendar className="w-4 h-4 text-slate-600" />
              <span className="text-sm text-slate-700">Oct 20-26, 2025</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1800px] mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {brKpis.map((kpi) => {
            const status = kpiStatus(kpi);
            const statusColor =
              status === 'On Track'
                ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                : status === 'At Risk'
                ? 'bg-amber-100 text-amber-700 border-amber-200'
                : 'bg-red-100 text-red-700 border-red-200';

            const StatusIcon =
              status === 'On Track'
                ? CheckCircle2
                : status === 'At Risk'
                ? AlertCircle
                : AlertCircle;

            return (
              <div
                key={kpi.id}
                className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-slate-900 text-sm leading-tight">
                    {kpi.name}
                  </h3>
                  <div
                    className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${statusColor}`}
                  >
                    <StatusIcon className="w-3 h-3" />
                    {status}
                  </div>
                </div>

                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-slate-900">
                    {kpi.unit === 'ratio'
                      ? `${(kpi.current * 100).toFixed(1)}%`
                      : kpi.current.toFixed(0)}
                  </span>
                  <span className="text-sm text-slate-500">
                    / Target:{' '}
                    {kpi.unit === 'ratio'
                      ? `${(kpi.target * 100).toFixed(1)}%`
                      : kpi.target.toFixed(0)}
                    {kpi.unit === 'minutes' ? ' mins' : ''}
                  </span>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <Sparkline
                    data={kpi.trend}
                    color={
                      status === 'On Track'
                        ? '#10b981'
                        : status === 'At Risk'
                        ? '#f59e0b'
                        : '#ef4444'
                    }
                  />
                  <div className="flex items-center gap-1 text-xs text-slate-600">
                    {kpi.trend[kpi.trend.length - 1] > kpi.trend[0] ? (
                      <TrendingUp className="w-3 h-3 text-emerald-500" />
                    ) : (
                      <TrendingDown className="w-3 h-3 text-red-500" />
                    )}
                    <span>
                      {(
                        ((kpi.trend[kpi.trend.length - 1] - kpi.trend[0]) /
                          kpi.trend[0]) *
                        100
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedKpi(kpi);
                    setDetailsDrawerOpen(true);
                  }}
                  className="w-full px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                  View Details
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <MultiLineChart
            kpis={brKpis.filter(
              (k) =>
                k.id === 'BR.med_accuracy' ||
                k.id === 'BR.vitals_compliance' ||
                k.id === 'BR.sbar_complete'
            )}
          />
          <ComplianceByBLChart kpis={brKpis} />
        </div>

        <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-4 mb-6">
          <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500" />
            Simulate Workflow Completions
          </h3>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={simulateBCMA}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors shadow-sm hover:shadow"
            >
              <ArrowUpCircle className="w-4 h-4" />
              BCMA Scans ↑
            </button>
            <button
              onClick={simulateVitals}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors shadow-sm hover:shadow"
            >
              <ArrowUpCircle className="w-4 h-4" />
              Vitals On-Time ↑
            </button>
            <button
              onClick={simulateISBAR}
              className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-colors shadow-sm hover:shadow"
            >
              <ArrowUpCircle className="w-4 h-4" />
              ISBAR Completeness ↑
            </button>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
          <div className="border-b border-slate-200 px-4">
            <div className="flex gap-6">
              {[
                { id: 'kpi', label: 'KPI Table', icon: Activity },
                { id: 'quality', label: 'Quality Indicators', icon: CheckCircle2 },
                { id: 'incidents', label: 'Incidents', icon: AlertCircle },
                { id: 'drilldown', label: 'Drilldowns', icon: Eye },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-4 py-3 border-b-2 font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'kpi' && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200">
                      {[
                        { key: 'name', label: 'KPI Name' },
                        { key: 'current', label: 'Current' },
                        { key: 'target', label: 'Target' },
                        { key: 'status', label: 'Status' },
                        { key: 'bl_refs', label: 'Business Laws' },
                      ].map((col) => (
                        <th
                          key={col.key}
                          onClick={() => {
                            setSortColumn(col.key);
                            setSortDirection((d) =>
                              d === 'asc' ? 'desc' : 'asc'
                            );
                          }}
                          className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase cursor-pointer hover:bg-slate-50"
                        >
                          {col.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sortedKpis.map((kpi) => {
                      const status = kpiStatus(kpi);
                      return (
                        <tr
                          key={kpi.id}
                          className="border-b border-slate-100 hover:bg-slate-50"
                        >
                          <td className="px-4 py-3 text-sm font-medium text-slate-900">
                            {kpi.name}
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-700">
                            {kpi.unit === 'ratio'
                              ? `${(kpi.current * 100).toFixed(1)}%`
                              : `${kpi.current.toFixed(0)} mins`}
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-700">
                            {kpi.unit === 'ratio'
                              ? `${(kpi.target * 100).toFixed(1)}%`
                              : `${kpi.target.toFixed(0)} mins`}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                                status === 'On Track'
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : status === 'At Risk'
                                  ? 'bg-amber-100 text-amber-700'
                                  : 'bg-red-100 text-red-700'
                              }`}
                            >
                              {status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-600">
                            {kpi.bl_refs.length > 0
                              ? kpi.bl_refs.join(', ')
                              : 'None'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'quality' && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase">
                        Quality Indicator
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase">
                        Current Rate (per 1000)
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase">
                        Target (per 1000)
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase">
                        Delta
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {QUALITY_INDICATORS.map((qi) => {
                      const delta = qi.rate_per_1000 - qi.target;
                      const isGood = delta <= 0;
                      return (
                        <tr
                          key={qi.id}
                          className="border-b border-slate-100 hover:bg-slate-50"
                        >
                          <td className="px-4 py-3 text-sm font-medium text-slate-900">
                            {qi.name}
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-700">
                            {qi.rate_per_1000.toFixed(1)}
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-700">
                            {qi.target.toFixed(1)}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                                isGood
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-red-100 text-red-700'
                              }`}
                            >
                              {delta > 0 ? '+' : ''}
                              {delta.toFixed(1)}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'incidents' && (
              <div>
                <div className="mb-4 flex items-center gap-2">
                  <label className="text-sm font-medium text-slate-700">
                    Filter by BL:
                  </label>
                  <select
                    value={incidentFilter}
                    onChange={(e) => setIncidentFilter(e.target.value)}
                    className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All</option>
                    {BL_RULES.map((rule) => (
                      <option key={rule.id} value={rule.id}>
                        {rule.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase">
                          ID
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase">
                          Date
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase">
                          Type
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase">
                          Business Law
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase">
                          Summary
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-slate-600 uppercase">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredIncidents.map((inc) => (
                        <tr
                          key={inc.id}
                          className="border-b border-slate-100 hover:bg-slate-50"
                        >
                          <td className="px-4 py-3 text-sm font-mono text-slate-700">
                            {inc.id}
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-700">
                            {inc.date}
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-900 font-medium">
                            {inc.type}
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-600">
                            {inc.bl}
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-700">
                            {inc.summary}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                inc.status === 'Closed'
                                  ? 'bg-slate-100 text-slate-700'
                                  : inc.status === 'Open'
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-amber-100 text-amber-700'
                              }`}
                            >
                              {inc.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'drilldown' && (
              <div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Select KPI:
                  </label>
                  <select
                    value={drilldownKpi}
                    onChange={(e) => setDrilldownKpi(e.target.value)}
                    className="w-full max-w-md px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {brKpis.map((kpi) => (
                      <option key={kpi.id} value={kpi.id}>
                        {kpi.name}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedDrilldownKpi && (
                  <div className="space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-bold text-blue-900 mb-2">
                        Description
                      </h4>
                      <p className="text-sm text-blue-800">
                        {selectedDrilldownKpi.name} tracks the performance of{' '}
                        {selectedDrilldownKpi.contributors.length} workflow
                        activities related to patient care quality and safety.
                      </p>
                    </div>

                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                      <h4 className="font-bold text-purple-900 mb-2">
                        Formula
                      </h4>
                      <p className="text-sm text-purple-800 font-mono">
                        {selectedDrilldownKpi.unit === 'ratio'
                          ? '(Successful completions / Total attempts) × 100%'
                          : 'Average time spent across all documented activities'}
                      </p>
                    </div>

                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                      <h4 className="font-bold text-emerald-900 mb-3">
                        Contributing BP Steps
                      </h4>
                      <ul className="space-y-2">
                        {selectedDrilldownKpi.contributors.map((contrib, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-2 text-sm text-emerald-800"
                          >
                            <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                            {contrib}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <h4 className="font-bold text-amber-900 mb-3">
                        Linked Business Laws
                      </h4>
                      {selectedDrilldownKpi.bl_refs.length > 0 ? (
                        <ul className="space-y-2">
                          {selectedDrilldownKpi.bl_refs.map((blId) => {
                            const rule = BL_RULES.find((r) => r.id === blId);
                            return (
                              <li
                                key={blId}
                                className="flex items-start gap-2 text-sm text-amber-800"
                              >
                                <Shield className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                <div>
                                  <div className="font-semibold">
                                    {rule?.title}
                                  </div>
                                  <div className="text-xs">{rule?.must}</div>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      ) : (
                        <p className="text-sm text-amber-800">
                          No specific business laws govern this KPI
                        </p>
                      )}
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={navigateToAudit}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-800 text-white rounded-lg font-medium transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        Go to Audit (BT)
                      </button>
                      <button
                        onClick={navigateToSwimlane}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Go to Swimlane (IP)
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {drawerOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-50"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-96 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-slate-600" />
                <h2 className="text-lg font-bold text-slate-900">
                  Governance & Links
                </h2>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-2 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto h-[calc(100%-80px)]">
              <div className="mb-6">
                <h3 className="font-bold text-slate-900 mb-3">
                  Business Law Rules
                </h3>
                <div className="space-y-3">
                  {BL_RULES.map((rule) => (
                    <div
                      key={rule.id}
                      className="bg-amber-50 border border-amber-200 rounded-lg p-3"
                    >
                      <div className="flex items-start gap-2">
                        <Shield className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-amber-900 text-sm">
                            {rule.title}
                          </div>
                          <div className="text-xs text-amber-700 mt-1">
                            {rule.must}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-bold text-slate-900 mb-3">
                  Navigation Links
                </h3>
                <button
                  onClick={navigateToSwimlane}
                  className="w-full flex items-center justify-between px-4 py-3 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg font-medium transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    Open IP Swimlane
                  </div>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={navigateToAudit}
                  className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg font-medium transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    Open Audit Trail (BT)
                  </div>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {detailsDrawerOpen && selectedKpi && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-50"
          onClick={() => setDetailsDrawerOpen(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-96 bg-white shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50 sticky top-0">
              <h2 className="text-lg font-bold text-slate-900">KPI Details</h2>
              <button
                onClick={() => setDetailsDrawerOpen(false)}
                className="p-2 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-bold text-slate-900 mb-2">
                  {selectedKpi.name}
                </h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-3xl font-bold text-slate-900">
                    {selectedKpi.unit === 'ratio'
                      ? `${(selectedKpi.current * 100).toFixed(1)}%`
                      : selectedKpi.current.toFixed(0)}
                  </span>
                  <span className="text-sm text-slate-500">
                    / {selectedKpi.unit === 'ratio'
                      ? `${(selectedKpi.target * 100).toFixed(1)}%`
                      : `${selectedKpi.target.toFixed(0)} mins`}
                  </span>
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h4 className="font-bold text-purple-900 mb-2 flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Business Laws
                </h4>
                {selectedKpi.bl_refs.length > 0 ? (
                  <ul className="space-y-2">
                    {selectedKpi.bl_refs.map((blId) => {
                      const rule = BL_RULES.find((r) => r.id === blId);
                      return (
                        <li key={blId} className="text-sm text-purple-800">
                          <div className="font-semibold">{rule?.title}</div>
                          <div className="text-xs">{rule?.must}</div>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="text-sm text-purple-800">
                    No specific business laws
                  </p>
                )}
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                <h4 className="font-bold text-emerald-900 mb-2 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Contributing Activities
                </h4>
                <ul className="space-y-1">
                  {selectedKpi.contributors.map((contrib, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-emerald-800 flex items-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                      {contrib}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  onClick={navigateToAudit}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-slate-700 hover:bg-slate-800 text-white rounded-lg font-medium transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  Open Audit (BT)
                </button>
                <button
                  onClick={navigateToSwimlane}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Swimlane (IP)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
          {toast}
        </div>
      )}
    </div>
  );
}
