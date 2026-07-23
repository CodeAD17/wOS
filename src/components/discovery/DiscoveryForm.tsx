import React from 'react';
import { DISCOVERY_QUESTIONS, DiscoveryAnswers, QuestionCategory } from './types';

interface DiscoveryFormProps {
  answers: DiscoveryAnswers;
  onChange: (id: string, value: string) => void;
}

export function DiscoveryForm({ answers, onChange }: DiscoveryFormProps) {
  const categories: QuestionCategory[] = ['Business', 'Product', 'Technical', 'Commercial'];

  return (
    <div className="flex flex-col gap-10 p-8 max-w-3xl">
      <div>
        <h1 className="text-2xl font-semibold text-on-surface mb-2">Discovery Intake</h1>
        <p className="text-on-surface-variant text-sm">Fill out the questionnaire to generate project scope and architecture nodes.</p>
      </div>

      {categories.map(category => {
        const categoryQuestions = DISCOVERY_QUESTIONS.filter(q => q.category === category);
        
        return (
          <section key={category} className="flex flex-col gap-6">
            <h2 className="text-lg font-medium text-primary border-b border-outline-variant pb-2">{category} Requirements</h2>
            
            <div className="flex flex-col gap-6">
              {categoryQuestions.map(q => (
                <div key={q.id} className="flex flex-col gap-2">
                  <label htmlFor={q.id} className="text-sm font-medium text-on-surface">
                    {q.question}
                  </label>
                  
                  {q.type === 'textarea' ? (
                    <textarea
                      id={q.id}
                      className="bg-surface border border-outline-variant rounded-md p-3 text-sm text-on-surface focus:outline-none focus:border-primary min-h-[100px] resize-y"
                      placeholder={q.placeholder}
                      value={answers[q.id] || ''}
                      onChange={(e) => onChange(q.id, e.target.value)}
                    />
                  ) : q.type === 'select' ? (
                    <select
                      id={q.id}
                      className="bg-surface border border-outline-variant rounded-md p-3 text-sm text-on-surface focus:outline-none focus:border-primary h-[46px]"
                      value={answers[q.id] || ''}
                      onChange={(e) => onChange(q.id, e.target.value)}
                    >
                      <option value="" disabled>Select an option...</option>
                      {q.options?.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={q.id}
                      type="text"
                      className="bg-surface border border-outline-variant rounded-md p-3 text-sm text-on-surface focus:outline-none focus:border-primary h-[46px]"
                      placeholder={q.placeholder}
                      value={answers[q.id] || ''}
                      onChange={(e) => onChange(q.id, e.target.value)}
                    />
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
