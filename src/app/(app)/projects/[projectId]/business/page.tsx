"use client";

import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function BusinessPage({ params }: { params: Promise<{ projectId: string }> }) {
  const [projectId, setProjectId] = React.useState<string>('');
  const [proposalMarkdown, setProposalMarkdown] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    params.then(p => setProjectId(p.projectId));
  }, [params]);

  const generateProposal = async () => {
    if (!projectId) return;
    setIsGenerating(true);
    setError(null);
    try {
      const res = await fetch(`/api/projects/${projectId}/business/proposal`, {
        method: 'POST'
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Failed to generate proposal');
      setProposalMarkdown(data.proposalMarkdown);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex h-full w-full bg-transparent overflow-y-auto">
      <div className="max-w-5xl w-full mx-auto p-8 md:p-12">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <h1 className="text-[40px] md:text-[56px] font-bold tracking-tighter text-white mb-2 leading-none">Business</h1>
            <p className="text-[14px] font-mono tracking-widest uppercase text-white/40">Proposals & Economics</p>
          </div>
          <button 
            onClick={generateProposal}
            disabled={isGenerating}
            className="px-6 py-4 bg-white text-black text-[14px] font-semibold rounded-2xl hover:bg-white/90 transition-all disabled:opacity-50 disabled:hover:scale-100 hover:scale-[0.98] flex items-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            {isGenerating ? <span className="material-symbols-outlined text-[18px] animate-spin">refresh</span> : <span className="material-symbols-outlined text-[18px]">auto_awesome</span>}
            {isGenerating ? 'Compiling AI Document...' : 'Generate AI Proposal'}
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-5 rounded-2xl mb-10 text-[14px] apple-glass shadow-2xl flex items-center gap-3">
             <span className="material-symbols-outlined text-[20px]">error</span>
            {error}
          </div>
        )}

        {proposalMarkdown ? (
          <div className="apple-glass rounded-[2.5rem] p-10 md:p-16 border border-white/10 shadow-2xl">
            <div className="mb-12 pb-6 border-b border-white/10 flex items-center justify-between">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                   <span className="material-symbols-outlined text-[24px] text-white/80">description</span>
                 </div>
                 <div>
                   <h2 className="text-[18px] font-semibold text-white tracking-tight">Generated Proposal</h2>
                   <div className="text-[12px] font-mono text-emerald-400 tracking-widest uppercase mt-1">Ready for Review</div>
                 </div>
               </div>
            </div>
            <div className="prose prose-invert prose-brand max-w-none prose-headings:tracking-tight prose-headings:font-bold prose-h1:text-[32px] prose-p:text-[15px] prose-p:font-light prose-p:leading-relaxed">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{proposalMarkdown}</ReactMarkdown>
            </div>
          </div>
        ) : (
          <div className="apple-glass border border-dashed border-white/20 rounded-[3rem] p-20 text-center flex flex-col items-center justify-center shadow-2xl h-[500px]">
            <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-8 shadow-inner relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50" />
               <span className="material-symbols-outlined text-[40px] text-white/40 relative z-10">description</span>
            </div>
            <h2 className="text-[24px] font-bold text-white tracking-tight mb-4">No Document Present</h2>
            <p className="max-w-md text-[15px] text-white/50 leading-relaxed font-light">
              Click the button above to authorize the Groq Copilot. It will analyze your canvas topology and generate a complete commercial proposal automatically.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
