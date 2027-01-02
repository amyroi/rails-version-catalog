export function normalizeCompareKeys(input: string | string[] | undefined, knownKeys: string[]) {
  const values = Array.isArray(input) ? input : [input ?? ""];
  const selectedKeys = values
    .flatMap((value) => value.split(","))
    .map((key) => key.trim())
    .filter((key) => knownKeys.includes(key));

  return selectedKeys.length > 0 ? [...new Set(selectedKeys)] : knownKeys;
}
