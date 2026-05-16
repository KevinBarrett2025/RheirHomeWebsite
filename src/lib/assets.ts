import assetMap from '../data/asset-map.json';

export function assetPath(src: string) {
  return (assetMap as Record<string, string>)[src] ?? src;
}
