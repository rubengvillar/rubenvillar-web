import { BlockInstance } from '../libs/schemas/content';
import { COMPONENT_REGISTRY } from '@/components/blocks/registry';

interface BlockDemonstrationsProps {
  onSelect?: (block: BlockInstance) => void;
  showAddButton?: boolean;
  onAdd?: (type: string) => void;
}

const BLOCK_CATEGORIES: { category: string; blocks: string[] }[] = [
  { category: 'Layout', blocks: ['container', 'row', 'column'] },
  { category: 'Tipografía', blocks: ['title', 'text'] },
  { category: 'Media', blocks: ['image'] },
  { category: 'Interactividad', blocks: ['button'] },
  { category: 'Datos', blocks: ['stats', 'list'] },
  { category: 'Heroes', blocks: ['hero'] },
];

export function BlockDemonstrations({ onSelect, showAddButton, onAdd }: BlockDemonstrationsProps) {
  const renderBlockPreview = (type: string) => {
    const Component = COMPONENT_REGISTRY[type]?.component;
    if (!Component) return null;
    
    return (
      <div className="border rounded-lg p-4 bg-background hover:shadow-md transition-shadow" onClick={() => onSelect?.({ id: `demo-${type}`, type, props: {} })}>
        <div className="text-xs text-muted-foreground mb-2 uppercase">{type}</div>
        <div className="h-24 flex items-center justify-center border-dashed border-border rounded">
          Preview
        </div>
        {showAddButton && onSelect && (
          <button 
            className="mt-2 w-full text-xs text-primary hover:text-primary/80"
            onClick={(e) => { e.stopPropagation(); onAdd?.(type); }}
          >
            Añadir bloque
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Bloques disponibles</h3>
      
      {BLOCK_CATEGORIES.map(({ category, blocks }) => (
        <div key={category} className="space-y-3">
          <h4 className="text-sm font-medium text-muted-foreground">{category}</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {blocks.map((type) => (
              <div key={type} className="border rounded-lg p-3 bg-card hover:shadow-sm transition-shadow">
                <div className="text-xs text-muted-foreground mb-2 font-medium">{type}</div>
                <div className="h-20 flex items-center justify-center border-dashed border-border rounded bg-muted/20">
                  <span className="text-xs text-muted-foreground">Preview</span>
                </div>
                <button 
                  className="mt-2 w-full text-xs text-primary hover:text-primary/80 font-medium"
                  onClick={() => onAdd?.(type)}
                >
                  + Añadir
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}