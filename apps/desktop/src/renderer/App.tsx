import { Button } from "@company/ui";
import React from "react";

export function App() {
  return (
    <main style={{ padding: 40, fontFamily: "system-ui" }}>
      <h1>Enterprise App — Desktop</h1>
      <p>Electron renderer reusing the shared @company/ui component library.</p>
      <Button variant="primary">Launch</Button>
    </main>
  );
}
