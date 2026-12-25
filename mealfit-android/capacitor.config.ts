import type { CapacitorConfig } from '@capacitor/cli';

const appId = process.env.MEALFIT_APP_ID;
if (!appId) throw new Error('Set MEALFIT_APP_ID to the package name approved by the app owner.');
if (!/^[A-Za-z][A-Za-z0-9_]*(\\.[A-Za-z][A-Za-z0-9_]*)+$/.test(appId)) {
  throw new Error('MEALFIT_APP_ID must be a valid reverse-domain Android package name.');
}

const config: CapacitorConfig = {
  appId,
  appName: '한끼핏',
  webDir: '../mealfit',
  android: { allowMixedContent: false }
};
export default config;
