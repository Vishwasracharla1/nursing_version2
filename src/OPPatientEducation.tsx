import React, { useState } from 'react';
import {
  BookOpen,
  Bot,
  User,
  CheckCircle2,
  Clock,
  FileText,
  Video,
  Image as ImageIcon,
  Printer,
  Mail,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Search,
  Download,
  Languages,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Share2,
  PlayCircle,
} from 'lucide-react';

interface EducationMaterial {
  id: string;
  title: string;
  category: string;
  language: string;
  format: 'document' | 'video' | 'infographic' | 'interactive';
  duration?: string;
  pages?: number;
  description: string;
  topics: string[];
  readingLevel: string;
}

interface PatientEducationSession {
  id: string;
  patientName: string;
  mrn: string;
  age: number;
  sex: string;
  primaryLanguage: string;
  literacy: string;
  diagnosis: string[];
  provider: string;
  materialsAssigned: EducationMaterial[];
  materialsCompleted: string[];
  teachBackScore: number | null;
  comprehensionLevel: 'excellent' | 'good' | 'needs-improvement' | 'not-assessed';
  status: 'pending' | 'in-progress' | 'completed' | 'needs-review';
  notes: string;
  alerts: string[];
}

const educationLibrary: EducationMaterial[] = [
  {
    id: 'EDU-001',
    title: 'Understanding Type 2 Diabetes',
    category: 'Chronic Disease',
    language: 'English',
    format: 'document',
    pages: 8,
    description: 'Comprehensive guide to managing Type 2 Diabetes including diet, exercise, and medication adherence.',
    topics: ['Blood Sugar', 'Diet', 'Exercise', 'Medication', 'Monitoring'],
    readingLevel: '6th Grade',
  },
  {
    id: 'EDU-002',
    title: 'Blood Pressure Management',
    category: 'Chronic Disease',
    language: 'English',
    format: 'video',
    duration: '5:30',
    description: 'Visual guide to understanding and controlling high blood pressure through lifestyle modifications.',
    topics: ['Hypertension', 'Lifestyle', 'Medication', 'Monitoring'],
    readingLevel: 'Visual',
  },
  {
    id: 'EDU-003',
    title: 'Post-Operative Care Instructions',
    category: 'Procedures',
    language: 'English',
    format: 'document',
    pages: 4,
    description: 'Essential guidelines for wound care, pain management, and recovery after surgery.',
    topics: ['Wound Care', 'Pain Management', 'Activity', 'Signs of Infection'],
    readingLevel: '8th Grade',
  },
  {
    id: 'EDU-004',
    title: 'Heart Healthy Diet',
    category: 'Nutrition',
    language: 'English',
    format: 'infographic',
    description: 'Visual guide to heart-healthy food choices and meal planning.',
    topics: ['Nutrition', 'Heart Health', 'Meal Planning', 'Portion Control'],
    readingLevel: 'Visual',
  },
  {
    id: 'EDU-005',
    title: 'فهم مرض السكري من النوع الثاني',
    category: 'Chronic Disease',
    language: 'Arabic',
    format: 'document',
    pages: 8,
    description: 'دليل شامل لإدارة مرض السكري من النوع الثاني',
    topics: ['Blood Sugar', 'Diet', 'Exercise', 'Medication'],
    readingLevel: '6th Grade',
  },
  {
    id: 'EDU-006',
    title: 'Asthma Action Plan',
    category: 'Chronic Disease',
    language: 'English',
    format: 'interactive',
    description: 'Interactive tool for managing asthma symptoms and medication use.',
    topics: ['Asthma', 'Inhaler Use', 'Triggers', 'Emergency Plan'],
    readingLevel: '5th Grade',
  },
  {
    id: 'EDU-007',
    title: 'Prenatal Care Guidelines',
    category: 'Pregnancy',
    language: 'English',
    format: 'document',
    pages: 12,
    description: 'Comprehensive guide for healthy pregnancy including nutrition, exercise, and warning signs.',
    topics: ['Pregnancy', 'Nutrition', 'Exercise', 'Warning Signs', 'Prenatal Vitamins'],
    readingLevel: '7th Grade',
  },
  {
    id: 'EDU-008',
    title: 'Medication Safety Tips',
    category: 'Medication',
    language: 'English',
    format: 'video',
    duration: '3:45',
    description: 'Essential tips for taking medications safely and avoiding common errors.',
    topics: ['Medication Safety', 'Side Effects', 'Storage', 'Interactions'],
    readingLevel: 'Visual',
  },
];

const patientSessions: PatientEducationSession[] = [
  {
    id: 'SES-001',
    patientName: 'Ahmed Al-Mansouri',
    mrn: '12345678',
    age: 58,
    sex: 'Male',
    primaryLanguage: 'Arabic',
    literacy: 'Basic',
    diagnosis: ['Type 2 Diabetes', 'Hypertension', 'Dyslipidemia'],
    provider: 'Dr. Sarah Khan',
    materialsAssigned: [educationLibrary[0], educationLibrary[1], educationLibrary[3]],
    materialsCompleted: ['EDU-001', 'EDU-002'],
    teachBackScore: 85,
    comprehensionLevel: 'good',
    status: 'in-progress',
    notes: 'Patient demonstrates good understanding of diabetes management. Prefers visual materials due to literacy level.',
    alerts: ['Primary language is Arabic - Arabic materials recommended'],
  },
  {
    id: 'SES-002',
    patientName: 'Fatima Hassan',
    mrn: '87654321',
    age: 42,
    sex: 'Female',
    primaryLanguage: 'English',
    literacy: 'College',
    diagnosis: ['Acute Bronchitis'],
    provider: 'Dr. Sarah Khan',
    materialsAssigned: [educationLibrary[7]],
    materialsCompleted: [],
    teachBackScore: null,
    comprehensionLevel: 'not-assessed',
    status: 'pending',
    notes: '',
    alerts: [],
  },
  {
    id: 'SES-003',
    patientName: 'Sara Abdullah',
    mrn: '55667788',
    age: 28,
    sex: 'Female',
    primaryLanguage: 'English',
    literacy: 'High School',
    diagnosis: ['Pregnancy - 28 weeks'],
    provider: 'Dr. Sarah Khan',
    materialsAssigned: [educationLibrary[6]],
    materialsCompleted: ['EDU-007'],
    teachBackScore: 95,
    comprehensionLevel: 'excellent',
    status: 'completed',
    notes: 'Excellent engagement. Patient asked thoughtful questions and demonstrated clear understanding of warning signs.',
    alerts: [],
  },
];

export default function OPPatientEducation() {
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [expandedSession, setExpandedSession] = useState<string | null>(null);
  const [showLibrary, setShowLibrary] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);

  const selected = patientSessions.find(s => s.id === selectedSession);
  const selectedMatDetail = educationLibrary.find(m => m.id === selectedMaterial);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500' };
      case 'in-progress': return { bg: 'bg-blue-50', border: 'border-blue-200', badge: 'bg-blue-500' };
      case 'completed': return { bg: 'bg-teal-50', border: 'border-teal-200', badge: 'bg-teal-500' };
      case 'needs-review': return { bg: 'bg-amber-50', border: 'border-amber-200', badge: 'bg-amber-500' };
      default: return { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500' };
    }
  };

  const getComprehensionColor = (level: string) => {
    switch (level) {
      case 'excellent': return 'text-teal-600';
      case 'good': return 'text-blue-600';
      case 'needs-improvement': return 'text-amber-600';
      case 'not-assessed': return 'text-gray-500';
      default: return 'text-gray-500';
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'document': return FileText;
      case 'video': return Video;
      case 'infographic': return ImageIcon;
      case 'interactive': return PlayCircle;
      default: return FileText;
    }
  };

  const pendingCount = patientSessions.filter(s => s.status === 'pending').length;
  const inProgressCount = patientSessions.filter(s => s.status === 'in-progress').length;
  const completedCount = patientSessions.filter(s => s.status === 'completed').length;
  const avgComprehension = patientSessions
    .filter(s => s.teachBackScore !== null)
    .reduce((acc, s) => acc + (s.teachBackScore || 0), 0) /
    patientSessions.filter(s => s.teachBackScore !== null).length;

  const categories = ['All', ...Array.from(new Set(educationLibrary.map(m => m.category)))];
  const filteredLibrary = educationLibrary.filter(m => {
    const matchesSearch = m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         m.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Patient Education</h1>
                <p className="text-sm text-gray-600">Materials & Teach-Back Assessment</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowLibrary(!showLibrary)}
                className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-xl text-sm font-semibold shadow-sm transition-all flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                Education Library
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
                <Bot className="w-4 h-4" />
                AI Education Assistant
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
                <Clock className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Pending</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{pendingCount}</span>
            </div>
            <p className="text-xs text-gray-600">Not started</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">In Progress</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{inProgressCount}</span>
            </div>
            <p className="text-xs text-gray-600">Learning active</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-medium text-gray-700">Completed</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{completedCount}</span>
            </div>
            <p className="text-xs text-gray-600">Teach-back done</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <ThumbsUp className="w-5 h-5 text-primary-600" />
                <span className="text-sm font-medium text-gray-700">Avg Score</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{Math.round(avgComprehension)}%</span>
            </div>
            <p className="text-xs text-gray-600">Comprehension rate</p>
          </div>
        </div>

        {showLibrary && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Education Library</h2>
              <button
                onClick={() => setShowLibrary(false)}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Close
              </button>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search materials..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="flex gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedCategory === cat
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {filteredLibrary.map((material) => {
                const FormatIcon = getFormatIcon(material.format);
                return (
                  <div
                    key={material.id}
                    className={`border rounded-xl p-4 cursor-pointer transition-all ${
                      selectedMaterial === material.id
                        ? 'border-primary-500 bg-primary-50 shadow-md'
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                    }`}
                    onClick={() => setSelectedMaterial(material.id)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <FormatIcon className="w-8 h-8 text-primary-600" />
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                        {material.format}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">{material.title}</h3>
                    <p className="text-xs text-gray-600 mb-3 line-clamp-2">{material.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Languages className="w-3 h-3" />
                        {material.language}
                      </div>
                      <span>{material.readingLevel}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {selectedMatDetail && (
              <div className="mt-4 p-4 bg-primary-50 border border-primary-200 rounded-xl">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{selectedMatDetail.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{selectedMatDetail.description}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {selectedMatDetail.topics.map((topic, idx) => (
                        <span key={idx} className="px-2 py-1 bg-white border border-primary-200 rounded-lg text-xs text-gray-700">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                    <Eye className="w-4 h-4" />
                    Preview
                  </button>
                  <button className="flex-1 px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                  <button className="flex-1 px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                    <Printer className="w-4 h-4" />
                    Print
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">Patient Education Sessions</h2>

            {patientSessions.map((session) => {
              const statusColors = getStatusColor(session.status);
              const isExpanded = expandedSession === session.id;
              const completionRate = session.materialsAssigned.length > 0
                ? Math.round((session.materialsCompleted.length / session.materialsAssigned.length) * 100)
                : 0;

              return (
                <div
                  key={session.id}
                  className={`border rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden cursor-pointer ${
                    selectedSession === session.id
                      ? 'border-primary-500 bg-primary-50'
                      : `${statusColors.border} bg-white`
                  }`}
                >
                  <div className="p-4" onClick={() => setSelectedSession(session.id)}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-gray-400">{session.id}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${statusColors.badge}`}>
                            {session.status.toUpperCase().replace('-', ' ')}
                          </span>
                          {session.teachBackScore !== null && (
                            <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                              session.teachBackScore >= 90 ? 'bg-teal-100 text-teal-700' :
                              session.teachBackScore >= 75 ? 'bg-blue-100 text-blue-700' :
                              'bg-amber-100 text-amber-700'
                            }`}>
                              Score: {session.teachBackScore}%
                            </span>
                          )}
                          {session.alerts.length > 0 && (
                            <span className="px-2 py-0.5 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold">
                              {session.alerts.length} alerts
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{session.patientName}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span>{session.age}yo {session.sex}</span>
                          <span className="flex items-center gap-1">
                            <Languages className="w-3 h-3" />
                            {session.primaryLanguage}
                          </span>
                          <span>{session.materialsAssigned.length} materials</span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedSession(isExpanded ? null : session.id);
                        }}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )}
                      </button>
                    </div>

                    <div className="mb-3">
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                        <span>Completion Progress</span>
                        <span className="font-semibold">{completionRate}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary-500 h-2 rounded-full transition-all"
                          style={{ width: `${completionRate}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {session.diagnosis.map((dx, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 border border-gray-200 rounded-lg text-xs text-gray-700">
                          {dx}
                        </span>
                      ))}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-4 pb-4 border-t border-gray-200 pt-3 bg-gray-50">
                      <div className="mb-3">
                        <p className="text-xs font-semibold text-gray-700 mb-2">Assigned Materials</p>
                        <div className="space-y-2">
                          {session.materialsAssigned.map((material) => {
                            const FormatIcon = getFormatIcon(material.format);
                            const isCompleted = session.materialsCompleted.includes(material.id);
                            return (
                              <div key={material.id} className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded-lg">
                                <div className="flex items-center gap-2 flex-1">
                                  <FormatIcon className="w-4 h-4 text-primary-600" />
                                  <span className="text-xs text-gray-900">{material.title}</span>
                                </div>
                                {isCompleted && (
                                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {session.notes && (
                        <div className="mb-3">
                          <p className="text-xs font-semibold text-gray-700 mb-2">Clinical Notes</p>
                          <div className="bg-white border border-gray-200 rounded-lg p-2">
                            <p className="text-xs text-gray-900">{session.notes}</p>
                          </div>
                        </div>
                      )}

                      {session.alerts.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-amber-900 mb-2">Alerts</p>
                          {session.alerts.map((alert, idx) => (
                            <div key={idx} className="bg-amber-100 border border-amber-200 rounded-lg p-2 mb-1">
                              <p className="text-xs text-amber-900">{alert}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="space-y-6">
            {selected ? (
              <div className="bg-white border border-gray-200 rounded-xl shadow-card overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-mono text-gray-400">{selected.id}</span>
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-1">{selected.patientName}</h2>
                  <p className="text-sm text-gray-600 mb-6">{selected.provider}</p>

                  <div className="space-y-4">
                    <div className="border-t border-gray-200 pt-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">Patient Profile</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Primary Language</span>
                          <span className="text-gray-900 font-medium">{selected.primaryLanguage}</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Literacy Level</span>
                          <span className="text-gray-900 font-medium">{selected.literacy}</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Comprehension</span>
                          <span className={`font-semibold ${getComprehensionColor(selected.comprehensionLevel)}`}>
                            {selected.comprehensionLevel.replace('-', ' ').toUpperCase()}
                          </span>
                        </div>
                        {selected.teachBackScore !== null && (
                          <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                            <span className="text-gray-600">Teach-Back Score</span>
                            <span className="text-gray-900 font-bold">{selected.teachBackScore}%</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">Learning Materials</h3>
                      <div className="space-y-2">
                        {selected.materialsAssigned.map((material) => {
                          const FormatIcon = getFormatIcon(material.format);
                          const isCompleted = selected.materialsCompleted.includes(material.id);
                          return (
                            <div key={material.id} className={`border rounded-lg p-3 ${
                              isCompleted ? 'bg-teal-50 border-teal-200' : 'bg-gray-50 border-gray-200'
                            }`}>
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  <FormatIcon className="w-4 h-4 text-primary-600" />
                                  <span className="text-sm font-semibold text-gray-900">{material.title}</span>
                                </div>
                                {isCompleted && (
                                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                                )}
                              </div>
                              <p className="text-xs text-gray-600 mb-2">{material.description}</p>
                              <div className="flex gap-2">
                                <button className="px-3 py-1 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-medium transition-colors flex items-center gap-1">
                                  <Eye className="w-3 h-3" />
                                  View
                                </button>
                                <button className="px-3 py-1 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-medium transition-colors flex items-center gap-1">
                                  <Share2 className="w-3 h-3" />
                                  Share
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                            <User className="w-4 h-4 text-white" />
                          </div>
                          <span>Staff Action</span>
                        </div>

                        <button className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                          Teach-Back Assessment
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
                            EduAssist AI
                          </div>
                          <div className="text-xs text-gray-600">
                            Personalized material recommendations
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">Actions</h3>
                      <div className="space-y-2">
                        <button className="w-full px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                          <Mail className="w-4 h-4" />
                          Email Materials
                        </button>
                        <button className="w-full px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                          <Printer className="w-4 h-4" />
                          Print All Materials
                        </button>
                        <button className="w-full px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                          <MessageSquare className="w-4 h-4" />
                          Add Notes
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-gray-200 rounded-xl shadow-card p-12 text-center">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Select a session to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
