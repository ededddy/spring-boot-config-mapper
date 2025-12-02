import { createFileRoute } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { envConfigToString } from "@/lib/envConfigToString";
import { convertYamlToEnv } from "@/lib/yamlToEnvConverter";

export const Route = createFileRoute("/")({ component: App });

function App() {
    const [ymlConfig, setYmlConfig] = useState("");
    const [envConfig, setEnvConfig] = useState("");

    useEffect(() => {
        if (!ymlConfig) {
            setEnvConfig("");
            return;
        }
        const flattenedConfig = convertYamlToEnv(ymlConfig);
        const checkError = flattenedConfig as {
            error: boolean;
            message: string;
        };
        console.log(checkError);

        if (checkError.error) {
            setEnvConfig(checkError.message);
            return;
        }

        setEnvConfig(envConfigToString(flattenedConfig));
    }, [ymlConfig]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex flex-col">
            <div className="mx-auto max-w-7xl px-4 py-8 w-full flex flex-col flex-1">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">
                        Spring Boot Config Mapper
                    </h1>
                    <p className="text-gray-400">
                        Convert your YAML configuration to environment variables
                    </p>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 overflow-hidden">
                    {/* Input Section */}
                    <div className="flex flex-col">
                        <div className="flex items-center justify-between mb-3">
                            <label
                                htmlFor="yml-config"
                                className="text-sm font-semibold text-gray-300"
                            >
                                YAML Input
                            </label>
                            <Button
                                size="sm"
                                variant="outline"
                                aria-label="Clear input"
                                className="h-8 px-3 text-xs hover:bg-red-500/20 hover:text-red-400 hover:border-red-500 rounded-full corner-squricle"
                                onClick={() => setYmlConfig("")}
                            >
                                <X className="h-3 w-3 mr-1" />
                            </Button>
                        </div>
                        <Textarea
                            id={"yml-config"}
                            className="flex-1 text-sm text-gray-100 bg-gray-800/50 border border-gray-700 rounded-lg shadow-sm hover:border-gray-600 focus:border-blue-500 focus:bg-gray-800 focus:shadow-md transition-all resize-none overflow-y-auto"
                            placeholder="Paste your Spring Boot YAML configuration here..."
                            value={ymlConfig}
                            onChange={(e) => setYmlConfig(e.target.value)}
                        />
                    </div>

                    {/* Output Section */}
                    <div className="flex flex-col">
                        <div className="flex items-center justify-between mb-3">
                            <label
                                htmlFor="env-config"
                                className="text-sm font-semibold text-gray-300"
                            >
                                Environment Variables
                            </label>
                            <div className="h-8 w-24" />
                        </div>
                        <Textarea
                            id={"env-config"}
                            className="flex-1 text-sm text-gray-100 bg-gray-800/50 border border-gray-700 rounded-lg shadow-sm hover:border-gray-600 focus:border-blue-500 focus:bg-gray-800 focus:shadow-md transition-all resize-none overflow-y-auto"
                            placeholder="Your .env configuration will appear here..."
                            value={envConfig}
                            readOnly
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-8 pt-8 border-t border-gray-700 text-center">
                    <a
                        className="text-sm text-gray-400"
                        href="https://tanstack.com/start/latest"
                    >
                        Built with{" "}
                        <span className="text-blue-400">@tanstack/start</span>
                    </a>
                    <p className="text-xs text-gray-500 mt-2">
                        Made by{" "}
                        <a
                            href="https://github.com/ededddy"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:underline"
                        >
                            ededddy
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}
