export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function withBase(path: string) {
  if (!path.startsWith('/')) return path;
  return `${import.meta.env.BASE_URL}${path.slice(1)}`;
}

export function asset(name: string) {
  return `${import.meta.env.BASE_URL}assets/img/${name}`;
}
