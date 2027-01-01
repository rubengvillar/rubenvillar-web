import { COMPONENT_REGISTRY } from '../blocks/registry';
import { ReactButton as Button } from '@rubenvillar/design-system-astro';

const Card = ({ children, className }: any) => <div className={`border rounded-lg shadow ${className}`}>{children}</div>;
const CardHeader = ({ children }: any) => <div className="p-4 border-b">{children}</div>;
const CardTitle = ({ children, className }: any) => <h3 className={`font-semibold ${className}`}>{children}</h3>;
const CardContent = ({ children }: any) => <div className="p-4">{children}</div>;
const CardDescription = ({ children, className }: any) => <p className={`text-sm text-gray-500 ${className}`}>{children}</p>;

interface VisualPreviewProps {
  rows: any[];
  onBlockClick: (rowIndex: number, colIndex: number, blockIndex: number) => void;
  onColClick: (rowIndex: number, colIndex: number) => void;
  viewport?: 'desktop' | 'tablet' | 'mobile';
  onDropBlock?: (rowIndex: number, colIndex: number, blockType: string) => void;
  previewMode?: 'desktop' | 'tablet' | 'mobile';
  setPreviewMode?: (mode: 'desktop' | 'tablet' | 'mobile') => void;
  hoveredRow?: number | null;
  hoveredCol?: number | null;
  onAddRow?: () => void;
  onAddColumn?: (rowIndex: number) => void;
  onAddBlock?: (rowIndex: number, colIndex: number, blockType: string) => void;
  activeDropColumn?: { rowIndex: number, colIndex: number } | null;
  selectedBlockType?: string;
  setSelectedBlockType?: (type: string) => void;
  setShowBlockSelector?: (show: boolean) => void;
  removeRow?: (rowIndex: number) => void;
}

export function VisualPreview({ rows, onBlockClick, onColClick, viewport = 'desktop', onBlockTypeSelect, activeDropColumn, selectedBlockType, onBlockTypeChange }: VisualPreviewProps) {
  const containerClasses = {
    desktop: 'w-full',
    tablet: 'max-w-3xl mx-auto',
    mobile: 'max-w-sm mx-auto',
  };

  return (
    <div className={`bg-background rounded-xl border border-border shadow-2xl overflow-hidden min-h-[800px] transition-all duration-300 ${containerClasses[viewport]}`}>
      <div className="bg-muted/30 p-2 border-b border-border flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-destructive/20 border border-destructive/30" />
          <div className="w-3 h-3 rounded-full bg-warning/20 border border-warning/30" />
          <div className="w-3 h-3 rounded-full bg-success/20 border border-success/30" />
        </div>
        <div className="bg-background rounded-md px-4 py-1 text-xs text-muted-foreground w-full max-w-md mx-auto text-center border border-border">
          {viewport === 'desktop' ? 'vista-previa.local' : viewport === 'tablet' ? 'vista-previa-tablet.local' : 'vista-previa-mobile.local'}
        </div>
      </div>
      
      <div className="relative">
        {rows.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-40 text-muted-foreground">
            <p className="text-xl font-medium">La página está vacía</p>
            <button 
              onClick={() => onAddRow?.()}
              className="mt-4 px-4 py-2 border border-primary text-primary rounded hover:bg-primary/5"
            >
              + Añadir fila
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-8 p-4">
            {rows.map((row, rowIndex) => (
              <div 
                key={row.id || rowIndex} 
                className="border border-dashed border-border/40 p-2 rounded-lg relative group/row"
                onMouseEnter={() => setHoveredRow?.(rowIndex)}
                onMouseLeave={() => setHoveredRow?.(null)}
              >
                <div className="grid grid-cols-12 gap-4">
                  {row.columns.map((column: any, colIndex: number) => (
                    <div
                      key={column.id || colIndex}
                      className={`
                        col-span-12 
                        md:col-span-${column.colSpanTablet || column.colSpan || 12} 
                        lg:col-span-${column.colSpan || 12}
                        border border-dotted border-border/30 p-1 rounded min-h-[50px] relative group/col
                        cursor-pointer hover:bg-muted/10
                      `}
                      onClick={(e) => { e.stopPropagation(); onColClick?.(rowIndex, colIndex); }}
                      onMouseEnter={() => { setHoveredCol?.(colIndex); onAddColumn?.(rowIndex); }}
                      onMouseLeave={() => setHoveredCol?.(null)}
                    >
                      {/* Botón añadir bloque al hover */}
                      {hoveredRow === rowIndex && (
                        <button
                          onClick={(e) => { e.stopPropagation(); setShowBlockSelector?.(true); setActiveDropColumn?.({ rowIndex, colIndex }); }}
                          className="absolute top-2 right-2 w-6 h-6 bg-primary text-primary-foreground rounded-full shadow-md hover:scale-105 transition-transform text-xs font-bold"
                          title="Añadir bloque"
                        >
                          +
                        </button>
                      )}
                      
                      {column.blocks.map((block: any, blockIndex: number) => (
                        <div
                          key={block.id || blockIndex}
                          className="group relative cursor-pointer hover:ring-2 hover:ring-primary hover:ring-inset transition-all mb-2 last:mb-0"
                          onClick={(e) => { e.stopPropagation(); onBlockClick(rowIndex, colIndex, blockIndex); }}
                        >
                          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                            <div className="bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded">
                              {block.type.toUpperCase()}
                            </div>
                          </div>
                          <BlockPreview type={block.type} props={block.props} />
                        </div>
                      ))}
                      
                      {column.blocks.length === 0 && (
                        <div className="flex-1 flex items-center justify-center text-muted-foreground text-xs">
                          Empty col
                        </div>
                      )}
                      
                      {/* Indicador tipo de bloqueSeleccionado */}
                      {activeDropColumn?.rowIndex === rowIndex && activeDropColumn?.colIndex === colIndex && onBlockTypeChange && (
                        <div className="absolute inset-0 border-2 border-dashed border-primary rounded p-1 flex items-center justify-center bg-primary/5 pointer-events-none">
                          <span className="text-xs text-primary font-medium">Añadir: {selectedBlockType}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                {/* Botón eliminar fila al hover */}
                {hoveredRow === rowIndex && (
                  <button
                    onClick={() => removeRow?.(rowIndex)}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full shadow-md hover:scale-105 transition-transform text-xs font-bold"
                    title="Eliminar fila"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function BlockPreview({ type, props }: { type: string, props: any }) {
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

  if (type === 'container') {
    return (
      <div className={`p-4 ${props.fluid ? 'w-full' : 'container mx-auto'} ${props.tailwindClasses || ''}`}>
        {props.children}
      </div>
    );
  }

  if (type === 'row') {
    return (
      <div className={`flex flex-wrap ${props.tailwindClasses || ''}`}>
        {props.children}
      </div>
    );
  }

  if (type === 'column') {
    return (
      <div className={`flex-1 ${props.tailwindClasses || ''}`}>
        {props.children}
      </div>
    );
  }

  if (type === 'title') {
    const Tag = props.level || 'h2';
    return (
      <Tag className={`${props.tailwindClasses || ''}`}>
        {props.text}
      </Tag>
    );
  }

  if (type === 'text') {
    return (
      <p className={`${props.tailwindClasses || ''}`}>
        {props.content}
      </p>
    );
  }

  if (type === 'button') {
    return (
      <button className={`px-4 py-2 rounded font-medium ${props.variant === 'primary' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'} ${props.tailwindClasses || ''}`}>
        {props.text}
      </button>
    );
  }

  if (type === 'image') {
    return (
      <img src={props.src} alt={props.alt || ''} className={`${props.tailwindClasses || 'max-w-full h-auto'}`} />
    );
  }

  if (type === 'list') {
    const ListTag = props.ordered ? 'ol' : 'ul';
    return (
      <ListTag className={`${props.tailwindClasses || ''}`}>
        {props.items?.map((item: string, i: number) => (
          <li key={i}>{item}</li>
        ))}
      </ListTag>
    );
  }

  return null;
}