import { useState } from "react";
import { SidebarLayout } from "@/components/SidebarLayout";
import { WaterMap } from "@/components/WaterMap";
import { useReservoirs } from "@/hooks/use-reservoirs";
import { useRivers } from "@/hooks/use-rivers";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ScrollText, ShieldCheck, Anchor, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const GUIDES_CONTENT = [
  {
    id: 1,
    title: "Licencias de Navegación",
    desc: "Requisitos para navegar en las confederaciones hidrográficas.",
    icon: Anchor,
    color: "text-blue-600",
    bg: "bg-blue-50",
    content: `
      <div class="space-y-4">
        <p class="text-lg leading-relaxed">Para navegar en los embalses españoles, es obligatorio obtener la autorización de la <strong>Confederación Hidrográfica</strong> correspondiente a la cuenca.</p>
        <h3 class="text-xl font-bold border-b pb-2">Requisitos Principales:</h3>
        <ul class="list-disc pl-5 space-y-2">
          <li><strong>Declaración Responsable:</strong> Documento donde el titular declara cumplir la normativa.</li>
          <li><strong>Seguro de Responsabilidad Civil:</strong> Obligatorio para embarcaciones a motor y vela de cierta eslora.</li>
          <li><strong>Desinfección:</strong> Crucial para evitar la propagación del mejillón cebra entre diferentes masas de agua.</li>
        </ul>
        <p class="bg-blue-50 p-4 rounded-lg border border-blue-100 text-blue-800">Cada cuenca (Ebro, Tajo, Guadiana, etc.) tiene sus propios periodos de tramitación y tasas. Consulta siempre el boletín oficial de la confederación antes de botar tu embarcación.</p>
      </div>
    `
  },
  {
    id: 2,
    title: "Permisos de Pesca",
    desc: "Cómo tramitar tu licencia de pesca fluvial por comunidad autónoma.",
    icon: ScrollText,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    content: `
      <div class="space-y-4">
        <p class="text-lg leading-relaxed">La pesca continental en España está regulada por las <strong>Comunidades Autónomas</strong>. No existe una licencia única nacional, aunque existe la licencia interautonómica para algunas regiones.</p>
        <h3 class="text-xl font-bold border-b pb-2">Documentación Necesaria:</h3>
        <ul class="list-disc pl-5 space-y-2">
          <li>DNI o Pasaporte en vigor.</li>
          <li>Justificante de pago de la tasa anual.</li>
          <li>Licencia específica de la autonomía donde se va a pescar.</li>
        </ul>
        <div class="bg-emerald-50 p-4 rounded-lg border border-emerald-100 text-emerald-800">
          <strong>Recuerda:</strong> Es obligatorio respetar las tallas mínimas, los cupos de captura y los tramos de "captura y suelta" (sin muerte).
        </div>
      </div>
    `
  },
  {
    id: 3,
    title: "Seguridad en el Baño",
    desc: "Recomendaciones y zonas autorizadas para el baño seguro.",
    icon: ShieldCheck,
    color: "text-amber-600",
    bg: "bg-amber-50",
    content: `
      <div class="space-y-4">
        <p class="text-lg leading-relaxed">Los embalses y ríos presentan riesgos diferentes a las playas marinas, como fango en el fondo, corrientes profundas y cambios térmicos bruscos.</p>
        <h3 class="text-xl font-bold border-b pb-2">Normas de Oro:</h3>
        <ul class="list-disc pl-5 space-y-2">
          <li>Báñate exclusivamente en <strong>zonas habilitadas</strong> y con vigilancia si es posible.</li>
          <li>No te lances de cabeza: el fondo puede ser rocoso o haber troncos sumergidos.</li>
          <li>Evita nadar cerca de presas, torres de toma o aliviaderos.</li>
        </ul>
        <p class="text-muted-foreground italic">"La prudencia es tu mejor salvavidas en aguas continentales."</p>
      </div>
    `
  }
];

export default function Guides() {
  const { data: reservoirs } = useReservoirs();
  const { data: rivers } = useRivers();
  const [selectedGuide, setSelectedGuide] = useState<typeof GUIDES_CONTENT[0] | null>(null);

  return (
    <SidebarLayout
      rightPanel={<WaterMap reservoirs={reservoirs || []} rivers={rivers || []} />}
    >
      <div className="space-y-6">
        <div className="mb-6">
          <h2 className="text-3xl font-display font-bold text-primary mb-2">Guías y Permisos</h2>
          <p className="text-muted-foreground">Documentación esencial para disfrutar de nuestros recursos hídricos con seguridad y legalidad.</p>
        </div>

        <div className="grid gap-4">
          {GUIDES_CONTENT.map((guide) => (
            <div 
              key={guide.id} 
              className="flex gap-4 p-5 rounded-2xl border border-border bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer"
              onClick={() => setSelectedGuide(guide)}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${guide.bg} ${guide.color}`}>
                <guide.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                  {guide.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                  {guide.desc}
                </p>
                <div className="mt-3 flex items-center text-primary font-semibold text-sm">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Leer Artículo
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-muted/30 rounded-2xl border border-border">
          <h3 className="font-bold text-lg mb-4">¿Necesitas tramitar una declaración responsable?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Para la navegación en la mayoría de embalses es necesario presentar una declaración responsable ante la Confederación Hidrográfica correspondiente.
          </p>
          <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg shadow-primary/20">
            Ver Modelos Oficiales
          </Button>
        </div>

        <Dialog open={!!selectedGuide} onOpenChange={() => setSelectedGuide(null)}>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl">
            <DialogHeader className="border-b pb-4">
              <DialogTitle className="text-2xl font-bold flex items-center gap-3">
                <div className={`p-2 rounded-lg ${selectedGuide?.bg} ${selectedGuide?.color}`}>
                  {selectedGuide?.icon && <selectedGuide.icon size={24} />}
                </div>
                {selectedGuide?.title}
              </DialogTitle>
              <DialogDescription className="text-base">
                {selectedGuide?.desc}
              </DialogDescription>
            </DialogHeader>
            <div 
              className="prose prose-slate dark:prose-invert max-w-none mt-6 pb-6"
              dangerouslySetInnerHTML={{ __html: selectedGuide?.content || "" }}
            />
          </DialogContent>
        </Dialog>
      </div>
    </SidebarLayout>
  );
}
