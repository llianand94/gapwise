/** One look for every tab and nav link: the active one is filled with the accent color. */
export const tabClass = (active: boolean) =>
  `rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
    active
      ? 'bg-accent text-white shadow-sm hover:bg-accent-hover'
      : 'text-slate-700 hover:bg-accent-soft hover:text-accent-text'
  }`;

/** The pill-shaped track the tabs sit on. */
export const tabListClass = 'inline-flex gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1';
