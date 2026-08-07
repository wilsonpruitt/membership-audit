let counter = 0;

// crypto.randomUUID() is preferred but isn't guaranteed in every runtime this static
// export might run in (older Safari on an old church office machine, for instance).
export function genId(prefix: string): string {
  counter += 1;
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${prefix}-${Date.now()}-${counter}`;
}
