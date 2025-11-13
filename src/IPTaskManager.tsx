import React, { useState } from 'react';
import {
  CheckSquare,
  Clock,
  AlertCircle,
  User,
  Bot,
  TrendingUp,
  MapPin,
  Zap,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface Task {
  id: string;
  patientName: string;
  room: string;
  task: string;
  priority: 'urgent' | 'high' | 'normal';
  type: 'medication' | 'vital-signs' | 'assessment' | 'procedure' | 'documentation';
  dueTime: string;
  estimatedMinutes: number;
  aiPriority: number;
}

const tasks: Task[] = [
  {
    id: 'T-001',
    patientName: 'Ahmed Al-Mansouri',
    room: '412-A',
    task: 'Administer Ceftriaxone 1g IV',
    priority: 'urgent',
    type: 'medication',
    dueTime: '09:00',
    estimatedMinutes: 15,
    aiPriority: 10,
  },
  {
    id: 'T-002',
    patientName: 'Ahmed Al-Mansouri',
    room: '412-A',
    task: 'Vital signs check (EWS 7)',
    priority: 'urgent',
    type: 'vital-signs',
    dueTime: '09:15',
    estimatedMinutes: 5,
    aiPriority: 9,
  },
  {
    id: 'T-003',
    patientName: 'Fatima Hassan',
    room: '408-B',
    task: 'Remove Foley catheter',
    priority: 'high',
    type: 'procedure',
    dueTime: '10:00',
    estimatedMinutes: 10,
    aiPriority: 7,
  },
  {
    id: 'T-004',
    patientName: 'Mohammed Khalid',
    room: '415-A',
    task: 'Wound dressing change',
    priority: 'normal',
    type: 'procedure',
    dueTime: '11:00',
    estimatedMinutes: 20,
    aiPriority: 5,
  },
  {
    id: 'T-005',
    patientName: 'Sara Abdullah',
    room: '410-A',
    task: 'Post-op assessment',
    priority: 'high',
    type: 'assessment',
    dueTime: '09:30',
    estimatedMinutes: 15,
    aiPriority: 8,
  },
];

export default function IPTaskManager() {
  const [sortBy, setSortBy] = useState<'ai' | 'time'>('ai');

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', badge: 'bg-red-500' };
      case 'high':
        return { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', badge: 'bg-amber-500' };
      default:
        return { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', badge: 'bg-blue-500' };
    }
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortBy === 'ai') return b.aiPriority - a.aiPriority;
    return a.dueTime.localeCompare(b.dueTime);
  });

  const urgentCount = tasks.filter(t => t.priority === 'urgent').length;
  const highCount = tasks.filter(t => t.priority === 'high').length;
  const normalCount = tasks.filter(t => t.priority === 'normal').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <CheckSquare className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Task Manager</h1>
                <p className="text-sm text-gray-600">AI Priority & Workload Optimization</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSortBy(sortBy === 'ai' ? 'time' : 'ai')}
                className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm font-semibold shadow-sm"
              >
                {sortBy === 'ai' ? <Bot className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                Sort by {sortBy === 'ai' ? 'AI Priority' : 'Time'}
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Optimize Route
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
                <AlertCircle className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-gray-700">Urgent</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{urgentCount}</span>
            </div>
            <p className="text-xs text-gray-600">Within 15 min</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">High Priority</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{highCount}</span>
            </div>
            <p className="text-xs text-gray-600">Within 1 hour</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Normal</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{normalCount}</span>
            </div>
            <p className="text-xs text-gray-600">This shift</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-medium text-gray-700">Completed</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">8</span>
            </div>
            <p className="text-xs text-gray-600">Today so far</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-xl p-6 shadow-card">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Bot className="w-5 h-5 text-primary-600" />
                AI Optimization Suggestion
              </h3>
              <p className="text-sm text-gray-700 mb-4">
                Based on room locations and task types, here's the most efficient route:
              </p>
              <div className="flex items-center gap-2 text-sm mb-4">
                <div className="bg-white border border-primary-200 rounded-lg px-4 py-2 font-medium text-gray-900">
                  Room 412-A
                </div>
                <span className="text-gray-600">→</span>
                <div className="bg-white border border-primary-200 rounded-lg px-4 py-2 font-medium text-gray-900">
                  Room 410-A (nearby)
                </div>
                <span className="text-gray-600">→</span>
                <div className="bg-white border border-primary-200 rounded-lg px-4 py-2 font-medium text-gray-900">
                  Room 408-B
                </div>
              </div>
              <p className="text-sm text-primary-700 font-medium flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Estimated time savings: <span className="font-bold">12 minutes</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-card overflow-hidden">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Task Queue</h2>
            <div className="space-y-3">
              {sortedTasks.map((task) => {
                const colors = getPriorityColor(task.priority);

                return (
                  <div
                    key={task.id}
                    className={`border rounded-xl p-4 transition-all shadow-card hover:shadow-card-hover ${colors.border} ${colors.bg}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs font-mono text-gray-400">{task.id}</span>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold text-white ${colors.badge}`}
                          >
                            {task.priority.toUpperCase()}
                          </span>
                          {sortBy === 'ai' && (
                            <span className="px-2 py-1 bg-primary-100 text-primary-700 border border-primary-200 rounded-full text-xs font-bold flex items-center gap-1">
                              <TrendingUp className="w-3 h-3" />
                              AI: {task.aiPriority}/10
                            </span>
                          )}
                          <span className="text-sm font-medium text-gray-700 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {task.dueTime}
                          </span>
                          <span className="text-sm text-gray-600">~{task.estimatedMinutes} min</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <p className="text-xs text-gray-600 mb-1">Patient</p>
                            <p className="font-semibold text-gray-900">{task.patientName}</p>
                            <p className="text-sm text-gray-600">{task.room}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-600 mb-1">Task</p>
                            <p className="font-semibold text-gray-900">{task.task}</p>
                            <p className="text-sm text-gray-600 capitalize">{task.type.replace('-', ' ')}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                                <User className="w-4 h-4 text-white" />
                              </div>
                              <span>Nurse Action</span>
                            </div>

                            <button className="w-full px-4 py-2 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                              Start Task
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
                                Priority Score
                              </div>
                              <div className="text-xs text-gray-600">
                                Based on urgency & efficiency
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
