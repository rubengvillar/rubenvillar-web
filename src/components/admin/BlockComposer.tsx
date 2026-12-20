import { useState } from 'react';
import { COMPONENT_REGISTRY } from '../blocks/registry';

interface BlockInstance {
  id: string;
  type: keyof typeof COMPONENT_REGISTRY;
  props: any;
}

interface Props {
  initialBlocks: BlockInstance[];
  pageId: string;
  onSave: (pageId: string, blocks: BlockInstance[]) => Promise<void>;
}

export default function BlockComposer({ initialBlocks, pageId, onSave }: Props) {
  const [blocks, setBlocks] = useState<BlockInstance[]>(initialBlocks);

  const save = async () => {
    await onSave(pageId, blocks);
    alert('Página guardada');
  };

  const addBlock = (type: keyof typeof COMPONENT_REGISTRY) => {
    setBlocks([...blocks, { id: Date.now().toString(), type, props: {} }]);
  };

  const removeBlock = (id: string) => {
    setBlocks(blocks.filter(b => b.id !== id));
  };

  return (
    <div className="space-y-6">
      <button 
        onClick={save}
        className="w-full bg-primary text-primary-foreground px-4 py-2 rounded font-bold"
      >
        Guardar página
      </button>

      <div className="flex gap-2">
        {Object.keys(COMPONENT_REGISTRY).map(type => (
          <button 
            key={type}
            onClick={() => addBlock(type as any)}
            className="bg-secondary p-2 rounded"
          >
            Añadir {type}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {blocks.map(block => (
          <div key={block.id} className="border p-4 rounded flex justify-between items-center">
            <span>Bloque: {block.type}</span>
            <button onClick={() => removeBlock(block.id)} className="text-destructive">Eliminar</button>
          </div>
        ))}
      </div>
    </div>
  );
}
