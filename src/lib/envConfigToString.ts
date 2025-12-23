export function envConfigToString(envConfig: object, ymlMode: boolean = false) {
  let result = "";
  for (const [key, value] of Object.entries(envConfig)) {
    let output = `${key.toUpperCase()}`;

    if (ymlMode) output += `: ${value}\n`;
    else output += `=${value}\n`;

    result += output;
  }
  return result;
}
