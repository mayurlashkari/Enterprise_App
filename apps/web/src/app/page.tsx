import { Button } from "@company/ui";

export default function HomePage() {
  return (
    <main style={{ padding: 40, fontFamily: "system-ui" }}>
      <h1>Enterprise App</h1>
      <p>Web client scaffolded with Next.js, consuming shared workspace packages.</p>
      <Button variant="primary">Get started</Button>
    </main>
  );
}
