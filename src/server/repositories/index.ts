import { getDb, saveDb } from '../../lib/db/localDb';
import { Project, Canvas, CanvasNode, Connection, NodeMetadata, AIRecommendation, IntegrationEvent, AIMemoryRecord, Decision, Task, Requirement, IntegrationConnection } from '../../types';

// Project Repository
export const ProjectRepository = {
  async findAll(): Promise<Project[]> {
    const db = await getDb();
    return db.projects;
  },
  
  async findById(id: string): Promise<Project | undefined> {
    const db = await getDb();
    return db.projects.find(p => p.id === id);
  },
  
  async save(project: Project): Promise<void> {
    const db = await getDb();
    const index = db.projects.findIndex(p => p.id === project.id);
    if (index >= 0) {
      db.projects[index] = project;
    } else {
      db.projects.push(project);
    }
    await saveDb(db);
  }
};

// Canvas Repository
export const CanvasRepository = {
  async findByProjectId(projectId: string): Promise<Canvas | undefined> {
    const db = await getDb();
    return db.canvases.find(c => c.projectId === projectId && c.isCurrent);
  },

  async save(canvas: Canvas): Promise<void> {
    const db = await getDb();
    const index = db.canvases.findIndex(c => c.id === canvas.id);
    if (index >= 0) {
      db.canvases[index] = canvas;
    } else {
      db.canvases.push(canvas);
    }
    await saveDb(db);
  }
};

// Node Repository
export const NodeRepository = {
  async findByProjectId(projectId: string): Promise<CanvasNode[]> {
    const db = await getDb();
    return db.nodes.filter(n => n.projectId === projectId);
  },
  
  async save(node: CanvasNode): Promise<void> {
    const db = await getDb();
    const index = db.nodes.findIndex(n => n.id === node.id);
    if (index >= 0) {
      db.nodes[index] = node;
    } else {
      db.nodes.push(node);
    }
    await saveDb(db);
  },

  async delete(id: string): Promise<void> {
    const db = await getDb();
    db.nodes = db.nodes.filter(n => n.id !== id);
    delete db.metadata[id];
    db.connections = db.connections.filter(c => c.sourceNodeId !== id && c.targetNodeId !== id);
    await saveDb(db);
  }
};

// Connection Repository
export const ConnectionRepository = {
  async findByProjectId(projectId: string): Promise<Connection[]> {
    const db = await getDb();
    return db.connections.filter(c => c.projectId === projectId);
  },
  
  async save(connection: Connection): Promise<void> {
    const db = await getDb();
    const index = db.connections.findIndex(c => c.id === connection.id);
    if (index >= 0) {
      db.connections[index] = connection;
    } else {
      db.connections.push(connection);
    }
    await saveDb(db);
  },

  async delete(id: string): Promise<void> {
    const db = await getDb();
    db.connections = db.connections.filter(c => c.id !== id);
    await saveDb(db);
  }
};

// Metadata Repository
export const MetadataRepository = {
  async findByNodeId(nodeId: string): Promise<NodeMetadata | undefined> {
    const db = await getDb();
    return db.metadata[nodeId];
  },
  
  async save(nodeId: string, metadata: NodeMetadata): Promise<void> {
    const db = await getDb();
    db.metadata[nodeId] = metadata;
    await saveDb(db);
  }
};

// AI Recommendation Repository
export const AIRecommendationRepository = {
  async findByProjectId(projectId: string): Promise<AIRecommendation[]> {
    const db = await getDb();
    return db.aiRecommendations.filter(r => r.projectId === projectId);
  },

  async findById(id: string): Promise<AIRecommendation | undefined> {
    const db = await getDb();
    return db.aiRecommendations.find(r => r.id === id);
  },
  
  async save(recommendation: AIRecommendation): Promise<void> {
    const db = await getDb();
    const index = db.aiRecommendations.findIndex(r => r.id === recommendation.id);
    if (index >= 0) {
      db.aiRecommendations[index] = recommendation;
    } else {
      db.aiRecommendations.push(recommendation);
    }
    await saveDb(db);
  }
};

export const IntegrationRepository = {
  async findAll(): Promise<IntegrationConnection[]> {
    const db = await getDb();
    return db.integrationConnections;
  },

  async save(connection: IntegrationConnection): Promise<void> {
    const db = await getDb();
    const index = db.integrationConnections.findIndex(c => c.id === connection.id);
    if (index >= 0) {
      db.integrationConnections[index] = connection;
    } else {
      db.integrationConnections.push(connection);
    }
    await saveDb(db);
  },

  async logEvent(event: IntegrationEvent): Promise<void> {
    const db = await getDb();
    db.integrationEvents.push(event);
    await saveDb(db);
  }
};

export const AIMemoryRepository = {
  async findByProjectId(projectId: string): Promise<AIMemoryRecord[]> {
    const db = await getDb();
    return db.aiMemoryRecords.filter(r => r.projectId === projectId);
  },
  
  async save(record: AIMemoryRecord): Promise<void> {
    const db = await getDb();
    db.aiMemoryRecords.push(record);
    await saveDb(db);
  }
};

export const DecisionRepository = {
  async findByProjectId(projectId: string): Promise<Decision[]> {
    const db = await getDb();
    return db.decisions.filter(d => d.projectId === projectId);
  },

  async save(decision: Decision): Promise<void> {
    const db = await getDb();
    const index = db.decisions.findIndex(d => d.id === decision.id);
    if (index >= 0) {
      db.decisions[index] = decision;
    } else {
      db.decisions.push(decision);
    }
    await saveDb(db);
  }
};

export const TaskRepository = {
  async findByProjectId(projectId: string): Promise<Task[]> {
    const db = await getDb();
    return db.tasks.filter(t => t.projectId === projectId);
  },

  async save(task: Task): Promise<void> {
    const db = await getDb();
    const index = db.tasks.findIndex(t => t.id === task.id);
    if (index >= 0) {
      db.tasks[index] = task;
    } else {
      db.tasks.push(task);
    }
    await saveDb(db);
  }
};

export const RequirementRepository = {
  async findByProjectId(projectId: string): Promise<Requirement[]> {
    const db = await getDb();
    return db.requirements.filter(r => r.projectId === projectId);
  },

  async save(requirement: Requirement): Promise<void> {
    const db = await getDb();
    const index = db.requirements.findIndex(r => r.id === requirement.id);
    if (index >= 0) {
      db.requirements[index] = requirement;
    } else {
      db.requirements.push(requirement);
    }
    await saveDb(db);
  }
};
