export const label = (name: string, value: string | number): string => `${name}: ${value}`;

export const count = (n: number): string => `${n} character${n === 1 ? "" : "s"}`;

export const quote = (text: string): string => `"${text}"`;

export const banner = (text: string): string => `== ${text} ==`;