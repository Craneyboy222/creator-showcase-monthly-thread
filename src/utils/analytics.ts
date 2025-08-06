/* Analytics utilities */
import { v4 as uuidv4 } from 'uuid';

export function generateTrackingId(): string {
  return uuidv4();
}

export function trackEvent(event: string, data: object): void {
  console.info('Tracking Event:', event, data);
  // Integrate with an analytics service like Google Analytics or Mixpanel
}

export function logError(error: Error): void {
  console.error('Logged Error:', error);
  // Integrate with a logging service like Sentry or Loggly
}