/**
 * Structured Monitoring Logger
 * In production, this would initialize and wrap Sentry, Datadog, or an equivalent telemetry sink.
 */

type LogLevel = 'info' | 'warn' | 'error';

interface LogContext {
  [key: string]: unknown;
}

function formatLog(level: LogLevel, message: string, context?: LogContext) {
  const timestamp = new Date().toISOString();
  return JSON.stringify({
    timestamp,
    level,
    message,
    ...context
  });
}

export const logger = {
  info: (message: string, context?: LogContext) => {
    // In production, send to Datadog / APM
    console.info(formatLog('info', message, context));
  },
  
  warn: (message: string, context?: LogContext) => {
    // In production, send to Datadog / APM
    console.warn(formatLog('warn', message, context));
  },
  
  error: (message: string, error?: unknown, context?: LogContext) => {
    // In production, send to Sentry with stack trace
    const errorData = error instanceof Error ? {
      name: error.name,
      message: error.message,
      stack: error.stack
    } : { error };
    
    console.error(formatLog('error', message, { ...context, ...errorData }));
  }
};
