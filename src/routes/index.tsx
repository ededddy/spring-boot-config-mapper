import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createFileRoute } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { convertYamlToEnv } from "@/lib/yamlToEnvConverter";
import { envConfigToString } from "@/lib/envConfigToString";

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
    const checkError = flattenedConfig as { error: boolean; message: string };

    if (checkError.error) {
      setEnvConfig(checkError.message);
      return;
    }

    setEnvConfig(envConfigToString(flattenedConfig));
  }, [ymlConfig]);

  return (
    <>
      <h1 className="text-3xl text-white m-6">Spring Boot Config Mapper</h1>
      <div className="flex h-full w-full items-center justify-center">
        <div className="grid h-full w-full gap-4  p-2 grid-cols-2 grid-rows-1 rounded-lg ">
          <div className="col-span-1 row-span-1  flex  justify-center">
            <Textarea
              id={"yml-config"}
              className="md:text-lg text-xl text-gray-100 w-[80%] h-[85%] bg-gray-900 rounded-3xl corner-squircle shadow-md"
              placeholder="Place your config here"
              value={ymlConfig}
              onChange={(e) => setYmlConfig(e.target.value)}
            />
            <Button
              size="icon-lg"
              aria-label="Clear"
              className="rounded-full"
              onClick={() => setYmlConfig("")}
            >
              <X />
            </Button>
          </div>

          <div className="col-span-1 row-span-1 flex  justify-center">
            <Textarea
              id={"env-config"}
              className="md:text-lg text-xl text-gray-100 w-[80%] h-[85%] bg-gray-900 rounded-3xl corner-squircle shadow-md"
              value={envConfig}
              readOnly={true}
            />
          </div>
        </div>
      </div>
    </>
  );
}
