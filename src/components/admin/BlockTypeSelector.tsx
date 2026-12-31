import { COMPONENT_REGISTRY } from '@/components/blocks/registry';

interface BlockTypeSelectorProps {
  selectedType: string;
  onSelect: (type: string) => void;
  disabled?: boolean;
}

export function BlockTypeSelector({ selectedType, onSelect, disabled = false }: BlockTypeSelectorProps) {
  const blockTypes = Object.keys(COMPONENT_REGISTRY) as Array<keyof typeof COMPONENT_REGISTRY>;

  return (
    <div className="space-y-3">
      <label className="text-xs font-medium text-muted-foreground block">Tipo de Bloque</label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {blockTypes.map(type => (
          <button
            key={type}
            type="button"
            onClick={() => onSelect(type)}
            disabled={disabled}
            className={`
              p-3 border-2 rounded-lg transition-all text-xs text-left
              ${selectedType === type 
                ? 'border-primary bg-primary/5 shadow-sm ring-2 ring-primary' 
                : 'border-dashed border-border hover:border-primary/50 hover:bg-muted/30'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:cursor-pointer'}
            `}
          >
            <span className="font-medium block">{type}</span>
          </button>
        ))}
      </div>
    </div>
  );
}