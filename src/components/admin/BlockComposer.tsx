import { useState } from 'react';
import { COMPONENT_REGISTRY } from '../blocks/registry';
import { PropertyEditor } from './PropertyEditor';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Button, Card, CardHeader, CardTitle, CardContent, CardFooter } from '@rubenvillar/design-system-astro';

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
  const [isSaving, setIsSaving] = useState(false);

  const save = async () => {
    setIsSaving(true);
    try {
      await onSave(pageId, blocks);
      // TODO: Implementar toast del sistema de diseño
      alert('Página guardada correctamente');
    } finally {
      setIsSaving(false);
    }
  };

  const addBlock = (type: keyof typeof COMPONENT_REGISTRY) => {
    setBlocks([...blocks, { id: Date.now().toString(), type, props: {} }]);
  };

  const removeBlock = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <Button 
          onClick={save}
          disabled={isSaving}
          className="w-full"
        >
          {isSaving ? 'Guardando...' : 'Guardar cambios de la página'}
        </Button>

        <div className="flex gap-2 flex-wrap">
          {Object.keys(COMPONENT_REGISTRY).map(type => (
            <Button 
              key={type}
              variant="outline"
              size="sm"
              onClick={() => addBlock(type as any)}
            >
              + {type}
            </Button>
          ))}
        </div>

        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="blocks">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                {blocks.map((block, index) => (
                  <Draggable key={block.id} draggableId={block.id} index={index}>
                    {(provided) => (
                      <Card 
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={`cursor-pointer transition-colors ${selectedBlockId === block.id ? 'border-primary' : 'border-border'}`}
                        onClick={() => setSelectedBlockId(block.id)}
                      >
                        <div {...provided.dragHandleProps} className="p-4 flex justify-between items-center">
                          <span className="font-medium">Bloque: {block.type}</span>
                          <Button variant="destructive" size="sm" onClick={(e) => removeBlock(e, block.id)}>Eliminar</Button>
                        </div>
                      </Card>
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
        <Card className="h-fit sticky top-24">
          <CardHeader>
            <CardTitle>Editar {selectedBlock.type}</CardTitle>
          </CardHeader>
          <CardContent>
            <PropertyEditor 
              schema={COMPONENT_REGISTRY[selectedBlock.type].schema as any} 
              props={selectedBlock.props}
              onChange={(newProps) => updateBlockProps(selectedBlock.id, newProps)}
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
