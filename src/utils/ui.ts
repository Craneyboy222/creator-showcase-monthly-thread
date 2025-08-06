export function displayNotification(message: string, type: 'success' | 'error'): void {
  console.log(`[${type.toUpperCase()}] ${message}`);
}

export function formatTime(date: Date): string {
  return date.toLocaleString();
}