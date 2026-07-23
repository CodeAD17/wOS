import { test } from 'node:test';
import assert from 'node:assert';

// We mock the memory records that would be pulled from the repository
const mockMemories = [
  { id: '1', type: 'project', importance: 'high', content: 'Latency risk identified in DB connection' },
  { id: '2', type: 'project', importance: 'critical', content: 'Compliance risk in payment gateway' },
  { id: '3', type: 'decision', importance: 'medium', content: 'Approved: Use Stripe for payments' },
  { id: '4', type: 'decision', importance: 'critical', content: 'Approved: Use Vercel Edge caching' }
];

// This is the core logic from src/app/api/projects/[projectId]/ai/summarize/route.ts
function calculateHealth(memories: typeof mockMemories) {
  const baseHealth = 80;
  // Penalty for open risks (-5 per risk)
  const penaltyForOpenRisks = memories.filter(m => m.type === 'project' && m.content.toLowerCase().includes('risk')).length * 5;
  // Bonus for approved decisions (+2 per decision)
  const bonusForApprovedDecisions = memories.filter(m => m.type === 'decision' && m.content.toLowerCase().includes('approved')).length * 2;
  
  return Math.min(100, Math.max(0, baseHealth - penaltyForOpenRisks + bonusForApprovedDecisions));
}

test('AI Project Health Calculation - Base', () => {
  const health = calculateHealth([]);
  assert.strictEqual(health, 80);
});

test('AI Project Health Calculation - Risks incur penalties', () => {
  // 2 risks = -10, 2 approved = +4 -> 80 - 10 + 4 = 74
  const health = calculateHealth(mockMemories);
  assert.strictEqual(health, 74);
});

test('AI Project Health Calculation - Max health is capped at 100', () => {
  // 15 approved decisions = +30 -> 110, capped at 100
  const approvedMemories = Array.from({ length: 15 }).map((_, i) => ({
    id: `m-${i}`, type: 'decision', importance: 'medium', content: 'Approved: test decision'
  }));
  const health = calculateHealth(approvedMemories);
  assert.strictEqual(health, 100);
});

test('AI Project Health Calculation - Min health is capped at 0', () => {
  // 20 risks = -100 -> -20, capped at 0
  const riskMemories = Array.from({ length: 20 }).map((_, i) => ({
    id: `m-${i}`, type: 'project', importance: 'high', content: 'Risk: test risk'
  }));
  const health = calculateHealth(riskMemories);
  assert.strictEqual(health, 0);
});
