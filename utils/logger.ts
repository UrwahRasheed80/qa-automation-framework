// utils/logger.ts
function timestamp(): string {
  return new Date().toISOString().split('T')[1].split('.')[0];
}

export const logger = {
  info: (message: string) => console.log(`[INFO  ${timestamp()}] ${message}`),
  warn: (message: string) => console.warn(`[WARN  ${timestamp()}] ${message}`),
  error: (message: string) => console.error(`[ERROR ${timestamp()}] ${message}`),
  step: (message: string) => console.log(`[STEP  ${timestamp()}] ▶ ${message}`),
};