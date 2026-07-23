"use client";

import React, { useState } from 'react';
import { DiscoveryAgent } from './DiscoveryAgent';
import { DiscoveryAnalysis } from './DiscoveryAnalysis';
import { DiscoveryAnswers } from './types';

export function DiscoveryEngine() {
  const [answers, setAnswers] = useState<DiscoveryAnswers>({});

  const handleAnswerChange = (id: string, value: string) => {
    setAnswers(prev => ({
      ...prev,
      [id]: value
    }));
  };

  return (
    <div className="flex h-full w-full overflow-hidden bg-transparent">
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="mx-auto flex justify-center w-full h-full">
          <DiscoveryAgent answers={answers} onChange={handleAnswerChange} />
        </div>
      </div>
      
      <DiscoveryAnalysis answers={answers} />
    </div>
  );
}
