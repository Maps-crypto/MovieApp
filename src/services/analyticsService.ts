export function trackEvent(name: string, data?: any) {
  // In a real app, this would send data to Mixpanel, PostHog, or custom backend
  console.log(`[Analytics] Event: ${name}`, data);
  
  // Real-time reporting simulation:
  const log = JSON.parse(localStorage.getItem('cinesphere_analytics') || '[]');
  log.push({ event: name, timestamp: new Date().toISOString(), ...data });
  // Keep only last 100 for storage limits
  localStorage.setItem('cinesphere_analytics', JSON.stringify(log.slice(-100)));
}

export function getAnalyticsReport() {
  return JSON.parse(localStorage.getItem('cinesphere_analytics') || '[]');
}
