"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useScript } from "@/hooks/use-script";

function Status() {
  const status = useScript("/demo-script.js");
  return <p>The script is {status}.</p>;
}

export function UseScriptDemo() {
  const [wanted, setWanted] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3 text-sm">
      <Button variant="outline" onClick={() => setWanted(true)}>
        Load a script
      </Button>
      {wanted ? <Status /> : <p>Nothing loaded yet.</p>}
    </div>
  );
}
