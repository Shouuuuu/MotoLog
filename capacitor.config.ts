import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.shawn.motolog',
  appName: 'MotoLog',
  webDir: 'www',
  plugins: {
    LocalNotifications: {
      iconColor: '#8b5cf6',
    },
  },
};

export default config;
