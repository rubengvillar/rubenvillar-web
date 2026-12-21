import { useState } from 'react';
import { COMPONENT_REGISTRY } from '../blocks/registry';
import { PropertyEditor } from './PropertyEditor';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';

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
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);

  const save = async () => {
    await onSave(pageId, blocks);
    alert('Página guardada');
  };

  const addBlock = (type: keyof typeof COMPONENT_REGISTRY) => {
    setBlocks([...blocks, { id: Date.now().toString(), type, props: {} }]);
  };

  const removeBlock = (id: string) => {
    setBlocks(blocks.filter(b => b.id !== id));
    if (selectedBlockId === id) setSelectedBlockId(null);
  };

  const updateBlockProps = (id: string, newProps: any) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, props: newProps } : b));
  };

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const items = Array.from(blocks);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setBlocks(items);
  };

  const selectedBlock = blocks.find(b => b.id === selectedBlockId);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-6">
        <button 
          onClick={save}
          className="w-full bg-primary text-primary-foreground px-4 py-2 rounded font-bold"
        >
          Guardar página
        </button>

        <div className="flex gap-2 flex-wrap">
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

        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="blocks">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                {blocks.map((block, index) => (
                  <Draggable key={block.id} draggableId={block.id} index={index}>
                    {(provided) => (
                      <div 
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={`border p-4 rounded flex justify-between items-center cursor-pointer bg-card ${selectedBlockId === block.id ? 'border-primary' : ''}`}
                        onClick={() => setSelectedBlockId(block.id)}
                      >
                        <span>Bloque: {block.type}</span>
                        <button onClick={(e) => { e.stopPropagation(); removeBlock(block.id); }} className="text-destructive">Eliminar</button>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>

      {selectedBlock && (
        <div className="border p-4 rounded bg-card">
          <h2 className="font-bold mb-4">Editar {selectedBlock.type}</h2>
          <PropertyEditor 
            schema={COMPONENT_REGISTRY[selectedBlock.type].schema as any} 
            props={selectedBlock.props}
            onChange={(newProps) => updateBlockProps(selectedBlock.id, newProps)}
          />
        </div>
      )}
    </div>
  );
}
