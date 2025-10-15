import { useAppData } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function D5Viewer() {
  const { render } = useAppData();
  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">
        Visualização em Tempo Real (D5 Render)
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-0 overflow-hidden lg:col-span-2">
          <div className="bg-black/80 aspect-video w-full flex items-center justify-center text-white text-sm">
            Viewer 3D (mock)
          </div>
          <div className="p-4 flex flex-wrap gap-2">
            <Button variant="secondary">Explorar VR</Button>
            <Button variant="secondary">Exportar 16K</Button>
            <Button variant="secondary">Ver em 4K</Button>
            <Button>Atualizar Render</Button>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground mb-2">Propriedades</div>
          <div className="space-y-1 text-sm">
            <div>
              <span className="text-muted-foreground">Projeto:</span>{" "}
              {render.project}
            </div>
            <div>
              <span className="text-muted-foreground">Status:</span>{" "}
              {render.status}
            </div>
            <div>
              <span className="text-muted-foreground">Atualizado em:</span>{" "}
              {render.updated_at}
            </div>
            <div>
              <span className="text-muted-foreground">Modos:</span>{" "}
              {render.view_modes.join(", ")}
            </div>
            <div>
              <span className="text-muted-foreground">Sincronizado com:</span>{" "}
              {render.synced_with}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
