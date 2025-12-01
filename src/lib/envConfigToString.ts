export function envConfigToString(envConfig: object) {
    let result = "";
    for (const [key, value] of Object.entries(envConfig)) {
        result += `${key.toUpperCase()}=${value}\n`;
    }
    return result;
}
