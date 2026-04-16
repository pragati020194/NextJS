export default function ArchitecturePage() {
  return (
    <div className="space-y-4 max-w-3xl">
      <h1 className="text-2xl font-bold">System Architecture</h1>

      <div className="p-4 bg-white rounded shadow">
        <p><b>Frontend:</b> Next.js App Router</p>
        <p><b>State Management:</b> Zustand (lightweight global state)</p>
        <p><b>Data Layer:</b> React Query for caching & async</p>
        <p><b>Structure:</b> Feature-based modular architecture</p>
      </div>
    </div>
  );
}