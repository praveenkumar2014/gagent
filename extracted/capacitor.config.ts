import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.guidesoft.agentcrew',
  appName: 'GUIDESOFT Agent Crew',
  webDir: 'dist',
  bundledWebRuntime: false,
  android: { allowMixedContent: false },
  ios: { contentInset: 'always' },
};

export default config;
