import React, { useMemo } from 'react';
import { DISCOVERY_QUESTIONS, DiscoveryAnswers } from './types';

interface DiscoveryAnalysisProps {
  answers: DiscoveryAnswers;
}

export function DiscoveryAnalysis({ answers }: DiscoveryAnalysisProps) {
  const { missingQuestions, completionRate } = useMemo(() => {
    const answeredCount = DISCOVERY_QUESTIONS.filter(q => !!answers[q.id]?.trim()).length;
    const missing = DISCOVERY_QUESTIONS.filter(q => !answers[q.id]?.trim());
    return {
      completionRate: Math.round((answeredCount / DISCOVERY_QUESTIONS.length) * 100),
      missingQuestions: missing,
    };
  }, [answers]);

  const suggestedNodes = useMemo(() => {
    const nodes = new Set<string>();
    const allAnswersText = Object.values(answers).join(' ').toLowerCase();

    if (allAnswersText.includes('login') || allAnswersText.includes('auth') || allAnswersText.includes('user')) {
      nodes.add('Authentication');
    }
    if (allAnswersText.includes('data') || allAnswersText.includes('store') || allAnswersText.includes('record')) {
      nodes.add('Database');
    }
    if (allAnswersText.includes('pay') || allAnswersText.includes('stripe') || allAnswersText.includes('subscrip')) {
      nodes.add('Payments');
    }
    if (allAnswersText.includes('api') || allAnswersText.includes('webhook')) {
      nodes.add('API');
    }
    if (allAnswersText.includes('admin') || allAnswersText.includes('dashboard') || allAnswersText.includes('manage')) {
      nodes.add('Admin Dashboard');
    }
    if (allAnswersText.includes('search') || allAnswersText.includes('find')) {
      nodes.add('Search');
    }
    if (allAnswersText.includes('upload') || allAnswersText.includes('file') || allAnswersText.includes('image')) {
      nodes.add('File Storage');
    }
    if (allAnswersText.includes('email') || allAnswersText.includes('notify') || allAnswersText.includes('alert')) {
      nodes.add('Notifications');
    }

    return Array.from(nodes);
  }, [answers]);

  return (
    <aside className="w-[360px] bg-[#101012]/80 backdrop-blur-2xl border-l border-white/[0.05] flex flex-col shrink-0 overflow-y-auto">
      <div className="h-[56px] border-b border-white/[0.05] flex items-center px-6 font-medium text-[13px] text-white sticky top-0 bg-transparent z-10 shadow-sm">
        Knowledge Graph Extraction
      </div>

      <div className="p-5 flex flex-col gap-6">
        
        {/* Completion Status */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-[11px] text-[#888] font-tech uppercase tracking-wider">Extraction Confidence</span>
            <span className="text-[11px] font-tech text-white">{completionRate}%</span>
          </div>
          <div className="h-[3px] w-full bg-white/[0.05] rounded-full overflow-hidden">
            <div 
              className="h-full bg-white transition-all duration-300"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        {/* Actionable Summary */}
        <div className="p-4 bg-white/[0.02] border border-white/[0.05] rounded-xl shadow-inner">
          <div className="text-[11px] text-[#888] font-tech uppercase tracking-wider mb-2">Agent Synthesis</div>
          {completionRate > 20 || Object.keys(answers).length > 0 ? (
            <p className="text-[13px] text-[#ccc] leading-relaxed">
              Based on the inputs, this project primarily requires {suggestedNodes.length > 0 ? suggestedNodes.slice(0, 3).join(', ') : 'basic infrastructure'}. 
              The technical risk appears {answers['tech_codebase']?.includes('refactoring') ? 'high due to legacy codebase constraints' : 'manageable'}.
            </p>
          ) : (
            <p className="text-[13px] text-[#666] italic">
              Listening to conversation to generate synthesis...
            </p>
          )}
        </div>

        {/* Suggested Nodes */}
        {suggestedNodes.length > 0 && (
          <div>
            <div className="text-[11px] text-[#888] font-tech uppercase tracking-wider mb-3">Extracted Nodes</div>
            <div className="flex flex-wrap gap-2">
              {suggestedNodes.map(node => (
                <div key={node} className="px-3 py-1.5 bg-white/[0.05] border border-white/[0.1] text-white text-[11px] font-medium rounded-full flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[12px] opacity-70">account_tree</span>
                  {node}
                </div>
              ))}
            </div>
            <p className="text-[11px] text-[#666] mt-3">
              These will be injected into the architecture canvas.
            </p>
          </div>
        )}

        {/* Missing Information */}
        {missingQuestions.length > 0 && (
          <div>
            <div className="text-[11px] text-system-amber font-tech uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[14px]">radar</span>
              Pending Discoveries ({missingQuestions.length})
            </div>
            <div className="flex flex-col gap-2">
              {missingQuestions.slice(0, 5).map(q => (
                <div key={q.id} className="text-[12px] text-[#888] border border-white/[0.05] bg-white/[0.02] rounded-lg p-2.5 flex items-start gap-2 leading-relaxed">
                  <span className="text-system-amber mt-0.5">•</span>
                  <span>{q.question}</span>
                </div>
              ))}
              {missingQuestions.length > 5 && (
                <div className="text-[11px] text-[#666] italic pl-4">
                  + {missingQuestions.length - 5} more context gaps...
                </div>
              )}
            </div>
          </div>
        )}
        
      </div>
    </aside>
  );
}
