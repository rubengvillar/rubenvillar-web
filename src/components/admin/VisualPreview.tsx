import { COMPONENT_REGISTRY } from '../blocks/registry';
import { Button } from '@rubenvillar/design-system-astro';

// Usamos componentes mockeados para evitar errores de importación directa de astro-components en React
const Card = ({ children, className }: any) => <div className={`border rounded-lg shadow ${className}`}>{children}</div>;
const CardHeader = ({ children }: any) => <div className="p-4 border-b">{children}</div>;
const CardTitle = ({ children, className }: any) => <h3 className={`font-semibold ${className}`}>{children}</h3>;
const CardContent = ({ children }: any) => <div className="p-4">{children}</div>;
const CardDescription = ({ children, className }: any) => <p className={`text-sm text-gray-500 ${className}`}>{children}</p>;

interface VisualPreviewProps {
  blocks: any[];
  onBlockClick: (index: number) => void;
}

export function VisualPreview({ blocks, onBlockClick }: VisualPreviewProps) {
  return (
    <div className="bg-background rounded-xl border border-border shadow-2xl overflow-hidden min-h-[800px]">
      <div className="bg-muted/30 p-2 border-b border-border flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-destructive/20 border border-destructive/30" />
          <div className="w-3 h-3 rounded-full bg-warning/20 border border-warning/30" />
          <div className="w-3 h-3 rounded-full bg-success/20 border border-success/30" />
        </div>
        <div className="bg-background rounded-md px-4 py-1 text-xs text-muted-foreground w-full max-w-md mx-auto text-center border border-border">
          vista-previa-en-tiempo-real.local
        </div>
      </div>
      
      <div className="relative">
        {blocks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-40 text-muted-foreground">
            <p className="text-xl font-medium">La página está vacía</p>
            <p>Añade bloques desde el panel lateral</p>
          </div>
        ) : (
          <div className="divide-y divide-border/50">
            {blocks.map((block, index) => (
              <div 
                key={block.id || index} 
                className="group relative cursor-pointer hover:ring-2 hover:ring-primary hover:ring-inset transition-all"
                onClick={() => onBlockClick(index)}
              >
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex gap-2">
                  <div className="bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                    {block.type.toUpperCase()}
                  </div>
                </div>
                
                <BlockPreview type={block.type} props={block.props} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function BlockPreview({ type, props }: { type: string, props: any }) {
  // Aquí replicamos visualmente los componentes de Astro en React
  if (type === 'hero') {
    const alignmentClasses = {
      left: 'text-left items-start',
      center: 'text-center items-center',
      right: 'text-right items-end',
    };
    const alignment = props.alignment || 'center';

    return (
      <section className={`py-12 px-6 flex flex-col gap-4 ${alignmentClasses[alignment as keyof typeof alignmentClasses]}`}>
        {props.badge && (
          <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
            {props.badge}
          </span>
        )}
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground max-w-2xl">
          {props.title || 'Título del Hero'}
        </h1>
        <p className="text-base text-muted-foreground max-w-xl">
          {props.description || 'Descripción del bloque hero...'}
        </p>
        
        <div className="flex flex-wrap gap-3 pt-2">
          {props.primaryCTA && (
            <Button variant="primary" size="sm">
              {props.primaryCTA.label}
            </Button>
          )}
          {props.secondaryCTA && (
            <Button variant="outline" size="sm">
              {props.secondaryCTA.label}
            </Button>
          )}
        </div>
      </section>
    );
  }

  if (type === 'stats') {
    return (
      <div className="p-6">
        <Card className="max-w-xs mx-auto">
          <CardHeader>
            <CardTitle className="text-sm">{props.title || 'Estadística'}</CardTitle>
            {props.description && <CardDescription className="text-xs">{props.description}</CardDescription>}
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-primary">{props.value || '0'}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-10 text-center bg-muted/20">
      <p className="text-sm font-medium text-muted-foreground">Vista previa no disponible para {type}</p>
    </div>
  );
}
