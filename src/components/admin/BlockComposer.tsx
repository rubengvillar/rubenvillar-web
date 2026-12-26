import { useState, useEffect } from 'react';
import { COMPONENT_REGISTRY } from '../blocks/registry';
import { PropertyEditor } from './PropertyEditor';
import { VisualPreview } from './VisualPreview';
import { Modal } from './modals/Modal';
import { SeoEditorModal } from './modals/SeoEditorModal';
import { VersionHistoryModal } from './modals/VersionHistoryModal';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { ReactButton as Button } from '@rubengvillar/design-system-astro';
import { savePageVersion } from '@/libs/services/content';

interface BlockInstance {
  id: string;
  type: keyof typeof COMPONENT_REGISTRY;
  props: any;
}

interface LandingPageData {
  id: string;
  title: string;
  slug: string;
  isActive: boolean;
  blocks: BlockInstance[];
  meta?: {
    title?: string;
    description?: string;
    socialTitle?: string;
    socialDescription?: string;
    socialImage?: string;
  };
}

interface Props {
  initialPageData: LandingPageData;
  onSave: (data: LandingPageData) => Promise<void>;
}

export default function BlockComposer({ initialPageData, onSave }: Props) {
  const [pageData, setPageData] = useState<LandingPageData>(initialPageData);
  const [selectedBlockIndex, setSelectedBlockIndex] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  
  // Modals state
  const [showSeoModal, setShowSeoModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showEditBlockModal, setShowEditBlockModal] = useState(false);

  const save = async () => {
    setIsSaving(true);
    try {
      // Guardar versión antes de actualizar la principal
      await savePageVersion(pageData as any);
      await onSave(pageData);
      alert('Cambios guardados y nueva versión creada.');
    } catch (err) {
      console.error(err);
      alert('Error al guardar la página.');
    } finally {
      setIsSaving(false);
    }
  };

  const addBlock = (type: keyof typeof COMPONENT_REGISTRY) => {
    const newBlock = { id: Date.now().toString(), type, props: {} };
    setPageData({
      ...pageData,
      blocks: [...pageData.blocks, newBlock]
    });
  };

  const removeBlock = (index: number) => {
    const newBlocks = [...pageData.blocks];
    newBlocks.splice(index, 1);
    setPageData({ ...pageData, blocks: newBlocks });
    setShowEditBlockModal(false);
  };

  const updateBlockProps = (index: number, newProps: any) => {
    const newBlocks = [...pageData.blocks];
    newBlocks[index] = { ...newBlocks[index], props: newProps };
    setPageData({ ...pageData, blocks: newBlocks });
  };

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const items = Array.from(pageData.blocks);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setPageData({ ...pageData, blocks: items });
  };

  const handleBlockClick = (index: number) => {
    setSelectedBlockIndex(index);
    setShowEditBlockModal(true);
  };

  const selectedBlock = selectedBlockIndex !== null ? pageData.blocks[selectedBlockIndex] : null;

  return (
    <div className="flex flex-col gap-6">
      {/* Barra de Herramientas Superior */}
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border border-border p-4 rounded-xl flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <h2 className="font-bold text-lg">{pageData.title}</h2>
          <div className="flex items-center gap-2 px-3 py-1 bg-muted rounded-full border border-border">
            <span className="text-xs font-medium uppercase tracking-wider">
              {pageData.isActive ? 'Publicado' : 'Borrador'}
            </span>
            <input 
              type="checkbox" 
              checked={pageData.isActive} 
              onChange={(e) => setPageData({ ...pageData, isActive: e.target.checked })}
              className="w-4 h-4 accent-primary"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowSeoModal(true)}>
            Configurar SEO
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowHistoryModal(true)}>
            Ver Historial
          </Button>
          <Button 
            onClick={save}
            disabled={isSaving}
            size="sm"
          >
            {isSaving ? 'Guardando...' : 'Guardar y Publicar'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Panel Lateral Izquierdo: Estructura y Bloques */}
        <div className="lg:col-span-3 space-y-6">
          <div className="rounded-xl border border-border bg-card p-4 space-y-4 shadow-sm">
            <h3 className="font-semibold text-sm">Añadir Bloques</h3>
            <div className="grid grid-cols-2 gap-2">
              {Object.keys(COMPONENT_REGISTRY).map(type => (
                <Button 
                  key={type}
                  variant="outline"
                  size="sm"
                  onClick={() => addBlock(type as any)}
                  className="justify-start px-2 py-4 h-auto flex-col gap-1 items-center"
                >
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">{type}</span>
                </Button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-4 space-y-4 shadow-sm">
            <h3 className="font-semibold text-sm">Orden de la Página</h3>
            <DragDropContext onDragEnd={onDragEnd}>
              <Droppable droppableId="blocks">
                {(provided) => (
                  <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
                    {pageData.blocks.map((block, index) => (
                      <Draggable key={block.id} draggableId={block.id} index={index}>
                        {(provided) => (
                          <div 
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className="p-2 rounded-lg border border-border bg-background hover:border-primary transition-colors cursor-grab active:cursor-grabbing text-xs flex justify-between items-center group"
                            onClick={() => handleBlockClick(index)}
                          >
                            <span className="capitalize">{block.type}</span>
                            <span className="text-[10px] text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">Editar</span>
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
        </div>

        {/* Área Central: Vista Previa Real */}
        <div className="lg:col-span-9">
          <VisualPreview 
            blocks={pageData.blocks} 
            onBlockClick={handleBlockClick} 
          />
        </div>
      </div>

      {/* MODALES */}
      
      {/* Modal Edición de Bloque */}
      {selectedBlock && (
        <Modal 
          isOpen={showEditBlockModal} 
          onClose={() => setShowEditBlockModal(false)} 
          title={`Editar Bloque: ${selectedBlock.type}`}
        >
          <div className="space-y-6">
            <PropertyEditor 
              schema={COMPONENT_REGISTRY[selectedBlock.type].schema as any} 
              props={selectedBlock.props}
              onChange={(newProps) => updateBlockProps(selectedBlockIndex!, newProps)}
            />
            <div className="flex justify-between pt-6 border-t border-border">
              <Button variant="destructive" size="sm" onClick={() => removeBlock(selectedBlockIndex!)}>
                Eliminar Bloque
              </Button>
              <Button onClick={() => setShowEditBlockModal(false)}>
                Confirmar
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Modal SEO */}
      <SeoEditorModal 
        isOpen={showSeoModal} 
        onClose={() => setShowSeoModal(false)}
        initialData={pageData.meta || {}}
        onSave={(metaData) => setPageData({ ...pageData, meta: metaData })}
      />

      {/* Modal Historial */}
      <VersionHistoryModal 
        isOpen={showHistoryModal}
        onClose={() => setShowHistoryModal(false)}
        pageId={pageData.id}
        onRestore={(versionData) => {
          setPageData({
            ...pageData,
            blocks: versionData.blocks,
            meta: versionData.meta,
            isActive: versionData.isActive
          });
          setShowHistoryModal(false);
        }}
      />
    </div>
  );
}
