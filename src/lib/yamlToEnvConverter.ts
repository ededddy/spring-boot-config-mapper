import { parse } from "yaml";
export function convertYamlToEnv(yml: string) {
    try {
        const jsonConfig = parse(yml);
        const result = {};
        const sep = "_";
        for (const [key, value] of Object.entries(jsonConfig)) {
            decomposeObject(value, result, key, sep);
        }
        return result;
    } catch (_) {
        return {
            error: true,
            message: "Invalid YAML",
        };
    }
}

// biome-ignore lint/suspicious/noExplicitAny: This is for dynamically checking the types and do the correct thing
function decomposeObject(value: any, result: any, key: string, sep: string) {
    if (typeof value === "object") {
        for (const [subKey, subValue] of Object.entries(value)) {
            decomposeObject(subValue, result, key + sep + subKey, sep);
        }
    } else if (Array.isArray(value)) {
        for (let i = 0; i < value.length; i++) {
            result[key + sep + i] = value[i];
        }
    } else {
        result[key] = value;
    }
}
