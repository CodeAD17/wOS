import { NextRequest, NextResponse } from 'next/server';
import { IntegrationRepository } from '../../../../server/repositories';
import { IntegrationEvent } from '../../../../types';
import { logger } from '../../../../lib/monitoring/logger';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ provider: string }> }
) {
  let provider = 'unknown';
  try {
    const resolvedParams = await params;
    provider = resolvedParams.provider;
    const payload = await request.json();
    const eventType = payload.action || payload.type || 'unknown.event';

    const event: IntegrationEvent = {
      id: crypto.randomUUID(),
      projectId: 'wos-mvp', // Hardcoded for prototype purposes
      provider: provider,
      eventType: eventType,
      payloadSummary: JSON.stringify(payload).substring(0, 100) + '...',
      processedAt: new Date().toISOString()
    };

    await IntegrationRepository.logEvent(event);
    
    logger.info('Webhook processed successfully', { provider, eventType, projectId: event.projectId });

    return NextResponse.json({ success: true, message: `Webhook received from ${provider}` }, { status: 200 });
  } catch (error) {
    logger.error('Failed to process webhook', error, { provider });
    return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
  }
}
