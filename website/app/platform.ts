export type Platform = 'mac'|'windows';
export type Release = {
  platform: Platform;
  label: string;
  architecture: string;
  build: string;
  extension: string;
  requirements: string;
  url?: string;
  installationSteps: readonly (readonly [title: string, detail: string])[];
};
export function detectPlatform(platform:string, ua:string, touchPoints:number, mobile=false):Platform|null {
  if(mobile || /Android|Mobile|iPhone|iPad|iPod/i.test(ua)) return null;
  if(/mac/i.test(platform) && touchPoints>1) return null;
  if(/^(windows|win32|win64|win)$/i.test(platform)) return 'windows';
  if(/mac/i.test(platform)) return 'mac';
  if(/CrOS|Linux|X11/i.test(ua)) return null;
  if(/Windows NT/i.test(ua)) return 'windows';
  if(/Macintosh/i.test(ua) && touchPoints<2) return 'mac';
  return null;
}
