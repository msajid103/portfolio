/** True if the string is an unfilled placeholder. */
export const isTodo = (s: string) => /\bTODO\b/.test(s);

/** Removes a trailing "TODO..." note from a string. A string that is only a TODO becomes "". */
export const strip = (s: string) => s.replace(/\s*\bTODO\b[\s\S]*$/, "").trim();

/** Strips TODO notes and drops anything left empty, so unfilled placeholders never reach the page. */
export const clean = (items: string[]) => items.map(strip).filter(Boolean);
