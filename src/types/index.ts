export type Complexity = 'Low Cplx' | 'Med Cplx' | 'High Cplx';
export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type NodeStatus = 'Draft' | 'Reviewed' | 'Approved' | 'Risk' | 'Risk: Latency';

export interface Canvas {
  id: string;
  projectId: string;
  name: string;
  version: number;
  isCurrent: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CanvasNode {
  id: string;
  projectId: string;
  type: string; // Authentication, Database, Admin Dashboard, etc.
  title: string;
  description?: string;
  positionX: number;
  positionY: number;
  width: number;
  height: number;
  complexity: Complexity;
  riskLevel: RiskLevel;
  status: NodeStatus;
  owner?: string;
  requiredInputs?: string[];
  missingInputs?: string[];
  dependencies?: string[];
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  
  // Presentation layer hints
  icon: string;
}

export interface Connection {
  id: string;
  projectId: string;
  canvasId: string;
  sourceNodeId: string;
  targetNodeId: string;
  type: string; // Depends on, Sends data to, etc.
  label?: string; // HTTPS, gRPC, etc.
  riskLevel?: RiskLevel;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectHealth {
  scopeClarity: number; // percentage
  architectureHealth: number; // percentage
  riskLevel: RiskLevel;
  timelineConfidence: string; // 'On Track', 'At Risk', etc.
  deliveryReadiness: number; // percentage
  pendingDecisions: number;
  estCost?: number;
  engineeringHours?: number;
}

export interface Project {
  id: string;
  name: string;
  clientName: string;
  currentPhase: string;
  status: string;
  startDate: string;
  targetLaunchDate?: string;
  health: ProjectHealth;
}

export interface Requirement {
  id: string;
  projectId: string;
  nodeId?: string;
  title: string;
  description: string;
  priority: string;
  status: string;
  source: string;
  createdAt: string;
  updatedAt: string;
}

export interface Decision {
  id: string;
  projectId: string;
  nodeId?: string;
  title: string;
  context: string;
  decision: string;
  status: string;
  ownerId: string;
  approvedById?: string;
  approvedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  nodeId?: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  ownerId: string;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AIRecommendation {
  id: string;
  projectId: string;
  type: string;
  title: string;
  summary: string;
  reasoning: string;
  confidence: number;
  impact: string;
  status: string;
  metadataJson?: string;
  createdAt: string;
  updatedAt: string;
}

export interface NodeMetadata {
  name: string;
  score: number;
  role: string;
  risks: string;
  missingComponents: string[];
  recommendedStep: string;
  costImpact: string;
  timelineImpact: string;
  details: string;
  dependencies: string[];
  businessReadiness: string;
}

export interface IntegrationConnection {
  id: string;
  projectId: string;
  provider: string; // 'github', 'linear', 'vercel', 'stripe'
  status: 'connected' | 'error' | 'syncing' | 'disconnected';
  lastSyncAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IntegrationEvent {
  id: string;
  projectId: string;
  provider: string;
  eventType: string; // e.g., 'issue.created', 'deployment.succeeded'
  payloadSummary: string;
  processedAt: string;
}

export interface AIMemoryRecord {
  id: string;
  projectId: string;
  type: 'project' | 'decision' | 'meeting' | 'architecture' | 'delivery';
  importance: 'low' | 'medium' | 'high' | 'critical';
  content: string;
  sourceReference: string; // e.g., 'Decision: d-1', 'Canvas Node: node-2'
  createdAt: string;
  updatedAt: string;
}
