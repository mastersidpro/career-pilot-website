"use client";

import { useState } from "react";
import type { ToolScreen } from "../tools";
import { HowItWorks } from "./how-it-works";
import { Toolkit } from "./toolkit";
import { TourDialog } from "./tour-dialog";

export function FeatureExplorer() {
  const [screen, setScreen] = useState<ToolScreen | null>(null);
  return (
    <>
      <Toolkit onOpen={setScreen} />
      <HowItWorks onOpen={setScreen} />
      {screen && (
        <TourDialog
          screen={screen}
          onChange={setScreen}
          onClose={() => setScreen(null)}
        />
      )}
    </>
  );
}
