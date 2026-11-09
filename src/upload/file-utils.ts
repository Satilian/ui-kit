export function acceptsFile(file: File, accept: string | undefined): boolean {
  if (!accept?.trim()) return true;
  const type = file.type.toLocaleLowerCase();
  const name = file.name.toLocaleLowerCase();
  return accept.split(',').some((raw) => {
    const rule = raw.trim().toLocaleLowerCase();
    if (!rule) return false;
    if (rule.startsWith('.')) return name.endsWith(rule);
    if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
    return type === rule;
  });
}
export function sameFile(a: File, b: File): boolean {
  return (
    a.name === b.name &&
    a.size === b.size &&
    a.lastModified === b.lastModified &&
    a.type === b.type
  );
}
