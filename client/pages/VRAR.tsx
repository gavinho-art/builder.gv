import AppShell from "@/components/layout/AppShell";
import D5Viewer from "@/components/hub/D5Viewer";

export default function VRAR() {
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Visualização VR/AR
      </h1>
      <D5Viewer />
    </AppShell>
  );
}
