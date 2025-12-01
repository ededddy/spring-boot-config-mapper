export function envConfigToString(envConfig: object) {
  let result = "";
  for (const [key, value] of Object.entries(envConfig)) {
    result += `${key}=${value}\n`;
  }
  return result;
}
