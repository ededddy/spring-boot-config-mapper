import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createFileRoute } from "@tanstack/react-router";
import { Divide, X } from "lucide-react";

export const Route = createFileRoute("/")({ component: App });

function App() {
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
            />
            <Button size="icon-lg" aria-label="Clear" className="rounded-full">
              <X />
            </Button>
          </div>

          <div className="col-span-1 row-span-1 flex  justify-center">
            <Textarea
              id={"env-config"}
              className="md:text-lg text-xl text-gray-100 w-[80%] h-[85%] bg-gray-900 rounded-3xl corner-squircle shadow-md"
            />
          </div>
        </div>
      </div>
    </>
  );
}
