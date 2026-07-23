import { NextRequest, NextResponse } from 'next/server';
import { ProjectRepository, AIMemoryRepository, NodeRepository, ConnectionRepository } from '../../../../../../server/repositories';
import { generateGroqCompletion } from '../../../../../../lib/ai/groq';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    const project = await ProjectRepository.findById(projectId);
    
    if (!project) {
      return NextResponse.json({ success: false, message: 'Project not found' }, { status: 404 });
    }

    const memories = await AIMemoryRepository.findByProjectId(projectId);
    const nodes = await NodeRepository.findByProjectId(projectId);
    const connections = await ConnectionRepository.findByProjectId(projectId);
    
    const architectureState = {
      project: { name: project.name, phase: project.currentPhase, client: project.clientName },
      memories: memories.map(m => `[${m.importance}] ${m.content}`),
      nodes: nodes.map(n => ({ id: n.id, type: n.type, title: n.title, status: n.status })),
      connections: connections.map(c => ({ source: c.sourceNodeId, target: c.targetNodeId, type: c.type }))
    };

    const systemPrompt = `You are the wOS AI Copilot, an expert Software Architect.
Your job is to review the following project architecture JSON and calculate a health score (0-100) and a short summary (1-2 sentences).
Return ONLY a valid JSON object in this exact format, with no markdown formatting or backticks around it:
{ "calculatedHealth": 85, "summary": "Your text here" }`;

    const groqResponse = await generateGroqCompletion({
      model: 'openai/gpt-oss-120b',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: JSON.stringify(architectureState) }
      ],
      temperature: 0.2
    });

    try {
      const parsed = JSON.parse(groqResponse);
      return NextResponse.json({ 
        success: true, 
        summary: parsed.summary,
        calculatedHealth: parsed.calculatedHealth,
        contextUsed: memories.map(m => m.id)
      }, { status: 200 });
    } catch {
      // Fallback if Groq hallucinates non-JSON
      return NextResponse.json({ 
        success: true, 
        summary: groqResponse,
        calculatedHealth: 75,
        contextUsed: memories.map(m => m.id)
      }, { status: 200 });
    }

  } catch (error) {
    console.error("AI Summarize Error:", error);
    return NextResponse.json({ success: false, message: 'Failed to summarize AI Memory' }, { status: 500 });
  }
}
