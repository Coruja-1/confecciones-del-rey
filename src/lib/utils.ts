export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function asset(name: string) {
  return `/assets/img/${name}`;
}
