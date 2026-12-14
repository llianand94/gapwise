/** Normalized key used to compare skills: "Node.js" and "nodejs" give the same slug. */
export function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9+#]/g, '');
}
