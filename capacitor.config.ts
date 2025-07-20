import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.69b249a9de6a4746849953f1097cee5c',
  appName: 'feedback-first-campus',
  webDir: 'dist',
  server: {
    url: 'https://69b249a9-de6a-4746-8499-53f1097cee5c.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#ffffff',
      androidScaleType: 'CENTER_CROP',
      splashFullScreen: true,
      splashImmersive: true,
    },
  },
};

export default config;