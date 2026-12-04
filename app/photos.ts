import sources from "./photo-sources.json";
import { withBasePath } from "./base-path";

const dimensions: Record<string, number[]> = sources;
const widths = [160, 320, 640, 960];
export function photoProps(path: string, sizes: string) {
  const size = dimensions[path];
  if (!size) return { src: withBasePath(path) };
  const [width, height] = size;
  const name = path.split("/").pop()!.replace(/\.webp$/, "");
  const variants = widths.filter(w => w < width).map(w => `${withBasePath(`/images/responsive/${name}-${w}.webp`)} ${w}w`);
  return { src: withBasePath(path), width, height, srcSet: [...variants, `${withBasePath(path)} ${width}w`].join(", "), sizes, decoding: "async" as const };
}
