import fs from 'fs/promises';
import path from 'path';
import { Project, CanvasNode, Connection, Canvas, NodeMetadata, AIRecommendation, IntegrationConnection, IntegrationEvent, AIMemoryRecord, Decision, Task, Requirement } from '../../types';
import { mockProject, mockNodes, mockConnections, mockMetadataMap } from '../../data/mockProject';

const DB_PATH = path.join(process.cwd(), 'src', 'data', 'db.json');

export interface DatabaseSchema {
  projects: Project[];
  canvases: Canvas[];
  nodes: CanvasNode[];
  connections: Connection[];
  metadata: Record<string, NodeMetadata>;
  aiRecommendations: AIRecommendation[];
  integrationConnections: IntegrationConnection[];
  integrationEvents: IntegrationEvent[];
  aiMemoryRecords: AIMemoryRecord[];
  decisions: Decision[];
  tasks: Task[];
  requirements: Requirement[];
}

let memoryDb: DatabaseSchema | null = null;

export async function getDb(): Promise<DatabaseSchema> {
  // If in production or serverless, rely on memory mostly if disk fails
  if (memoryDb && process.env.NODE_ENV === 'production') {
    return memoryDb;
  }

  try {
    const data = await fs.readFile(DB_PATH, 'utf-8');
    memoryDb = JSON.parse(data) as DatabaseSchema;
    if (!memoryDb.aiRecommendations) {
      memoryDb.aiRecommendations = [];
    }
    if (!memoryDb.integrationConnections) memoryDb.integrationConnections = [];
    if (!memoryDb.integrationEvents) memoryDb.integrationEvents = [];
    if (!memoryDb.aiMemoryRecords) memoryDb.aiMemoryRecords = [];
    if (!memoryDb.decisions) memoryDb.decisions = [];
    if (!memoryDb.tasks) memoryDb.tasks = [];
    if (!memoryDb.requirements) memoryDb.requirements = [];
    return memoryDb;
  } catch {
    // If file doesn't exist or is invalid, create it with seed data
    const initialData: DatabaseSchema = {
      projects: [mockProject],
      canvases: [{
        id: 'canvas-1',
        projectId: mockProject.id,
        name: 'Initial Scope',
        version: 1,
        isCurrent: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }],
      nodes: mockNodes,
      connections: mockConnections,
      metadata: mockMetadataMap,
      aiRecommendations: [],
      integrationConnections: [],
      integrationEvents: [],
      aiMemoryRecords: [],
      decisions: [],
      tasks: [],
      requirements: []
    };
    
    try {
      await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
      await fs.writeFile(DB_PATH, JSON.stringify(initialData, null, 2), 'utf-8');
    } catch {
      console.warn("Failed to write db.json, falling back to in-memory store.");
    }
    
    memoryDb = initialData;
    return initialData;
  }
}

export async function saveDb(data: DatabaseSchema): Promise<void> {
  memoryDb = data;
  try {
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch {
    console.warn("Failed to write to db.json");
  }
}
