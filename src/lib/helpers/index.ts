export function generateId() {
  return Math.random().toString(36).substring(2, 8);
}

export function hexToRgbA(hex: string, opacity: number): string {
  if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
    hex = hex.replace(/^#/, "");
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((char) => char + char)
        .join("");
    }
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }

  if (hex.startsWith("rgb")) {
    const parts = hex.match(/\d+/g);
    if (parts && parts.length >= 3) {
      return `rgba(${parts[0]},${parts[1]},${parts[2]},${opacity})`;
    }
  }
  return `rgba(0,0,0,${opacity})`; // Fallback or handle error
}
