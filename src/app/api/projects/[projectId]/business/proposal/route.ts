import { NextRequest, NextResponse } from 'next/server';
import { ProjectRepository, NodeRepository, ConnectionRepository } from '../../../../../../server/repositories';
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

    const nodes = await NodeRepository.findByProjectId(projectId);
    const connections = await ConnectionRepository.findByProjectId(projectId);
    
    const architectureState = {
      project: { name: project.name, client: project.clientName },
      nodes: nodes.map(n => ({ type: n.type, title: n.title, complexity: n.complexity })),
      connections: connections.map(c => ({ type: c.type }))
    };

    const systemPrompt = `You are a Principal Software Architect generating a business proposal.
Review the following project architecture JSON.
Write a professional, client-ready proposal in Markdown format.
Include these sections:
1. **Overview**: Executive summary of the technical scope.
2. **Phase Breakdown**: Break the implementation into 3 logical phases with estimated costs (in USD).
3. **Architectural Assumptions**: Bullet points of key technical assumptions.
Keep it concise and professional. Do NOT include greetings or standard AI filler text.`;

    const groqResponse = await generateGroqCompletion({
      model: 'openai/gpt-oss-120b',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: JSON.stringify(architectureState) }
      ],
      temperature: 0.5,
      max_tokens: 2000
    });

    return NextResponse.json({ success: true, proposalMarkdown: groqResponse }, { status: 200 });

  } catch (error) {
    console.error("AI Proposal Generation Error:", error);
    return NextResponse.json({ success: false, message: 'Failed to generate proposal' }, { status: 500 });
  }
}
