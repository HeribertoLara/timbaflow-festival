export function formatMxn(price: number) {
  return `$${price.toLocaleString("en-US")} MXN`;
}

export function interpolate(template: string, values: Record<string, string>) {
  return template.replace(/{(\w+)}/g, (_, key) => values[key] ?? "");
}
