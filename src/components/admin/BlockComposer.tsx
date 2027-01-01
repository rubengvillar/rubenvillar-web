import { useState, useMemo } from 'react';
import { COMPONENT_REGISTRY } from '../blocks/registry';
import { ReactButton as Button } from '@rubenvillar/design-system-astro';
import { PropertyEditor } from './PropertyEditor';
import { VisualPreview } from './VisualPreview';
import { Modal } from './modals/Modal';
import { SeoEditorModal } from './modals/SeoEditorModal';
import { VersionHistoryModal } from './modals/VersionHistoryModal';
import { savePageVersion } from '@/libs/services/content';
import { BlockTypeSelector } from './BlockTypeSelector';

interface BlockInstance {
  id: string;
  type: keyof typeof COMPONENT_REGISTRY;
  props: any;
}

interface ColumnInstance {
  id: string;
  colSpan: number;
  colSpanTablet?: number;
  colSpanMobile?: number;
  blocks: BlockInstance[];
}

interface RowInstance {
  id: string;
  columns: ColumnInstance[];
}

interface LandingPageData {
  id: string;
  title: string;
  slug: string;
  isActive: boolean;
  rows: RowInstance[];
  meta: {
    title?: string;
    description?: string;
    socialTitle?: string;
    socialDescription?: string;
    socialImage?: string;
  };
}

interface Props {
  initialPageData: any;
  onSave: (data: LandingPageData) => Promise<void>;
}

export default function BlockComposer({ initialPageData, onSave }: Props) {
  // Migración simple de datos antiguos (blocks -> rows/columns)
  const getInitialRows = (): RowInstance[] => {
    if (initialPageData.rows && initialPageData.rows.length > 0) return initialPageData.rows;
    if (initialPageData.blocks && initialPageData.blocks.length > 0) {
      return [{
        id: 'initial-row',
        columns: [{
          id: 'initial-col',
          colSpan: 12,
          blocks: initialPageData.blocks
        }]
      }];
    }
    return [];
  };

  const [pageData, setPageData] = useState<LandingPageData>({
    ...initialPageData,
    rows: getInitialRows()
  });
  
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [selectedBlockRef, setSelectedBlockRef] = useState<{ rowIndex: number, colIndex: number, blockIndex: number } | null>(null);
  const [selectedColRef, setSelectedColRef] = useState<{ rowIndex: number, colIndex: number } | null>(null);
  const [activeDropColumn, setActiveDropColumn] = useState<{ rowIndex: number, colIndex: number } | null>(null);
  const [selectedBlockType, setSelectedBlockType] = useState<string>('hero');
  
  const [isSaving, setIsSaving] = useState(false);
  
  // Modals state
  const [showSeoModal, setShowSeoModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showEditBlockModal, setShowEditBlockModal] = useState(false);
  const [showEditColModal, setShowEditColModal] = useState(false);

  const save = async () => {
    setIsSaving(true);
    try {
      // Validar que onSave sea una función antes de llamar
      if (typeof onSave !== 'function') {
        throw new Error('onSave no es una función válida');
      }

      await savePageVersion(pageData);
      await onSave(pageData);
      alert('Cambios guardados y nueva versión creada.');
    } catch (err: any) {
      console.error('Error al guardar:', err);
      alert(`Error al guardar: ${err.message || 'Error desconocido'}`);
    } finally {
      setIsSaving(false);
    }
  };

  const addRow = () => {
    const newRow: RowInstance = {
      id: Date.now().toString(),
      columns: [{ id: `col-${Date.now()}`, colSpan: 12, blocks: [] }]
    };
    setPageData({ ...pageData, rows: [...pageData.rows, newRow] });
  };

  const addColumn = (rowIndex: number) => {
    const newRows = [...pageData.rows];
    newRows[rowIndex].columns.push({
      id: `col-${Date.now()}`,
      colSpan: 6,
      blocks: []
    });
    setPageData({ ...pageData, rows: newRows });
  };

  const removeRow = (rowIndex: number) => {
    const newRows = [...pageData.rows];
    newRows.splice(rowIndex, 1);
    setPageData({ ...pageData, rows: newRows });
  };

  const removeColumn = (rowIndex: number, colIndex: number) => {
    const newRows = [...pageData.rows];
    newRows[rowIndex].columns.splice(colIndex, 1);
    setPageData({ ...pageData, rows: newRows });
  };

  const addBlockToColumn = (rowIndex: number, colIndex: number, type: keyof typeof COMPONENT_REGISTRY) => {
    const newRows = [...pageData.rows];
    const newBlock = { id: Date.now().toString(), type, props: {} };
    newRows[rowIndex].columns[colIndex].blocks.push(newBlock);
    setPageData({ ...pageData, rows: newRows });
  };

  const removeBlock = (rowIndex: number, colIndex: number, blockIndex: number) => {
    const newRows = [...pageData.rows];
    newRows[rowIndex].columns[colIndex].blocks.splice(blockIndex, 1);
    setPageData({ ...pageData, rows: newRows });
    setShowEditBlockModal(false);
  };

  const updateBlockProps = (rowIndex: number, colIndex: number, blockIndex: number, newProps: any) => {
    const newRows = [...pageData.rows];
    newRows[rowIndex].columns[colIndex].blocks[blockIndex].props = newProps;
    setPageData({ ...pageData, rows: newRows });
  };

  const updateColumnProps = (rowIndex: number, colIndex: number, updates: Partial<ColumnInstance>) => {
    const newRows = [...pageData.rows];
    newRows[rowIndex].columns[colIndex] = { ...newRows[rowIndex].columns[colIndex], ...updates };
    setPageData({ ...pageData, rows: newRows });
  };

  const handleColClick = (rowIndex: number, colIndex: number) => {
    setSelectedColRef({ rowIndex, colIndex });
    setShowEditColModal(true);
  };

  const handleBlockClick = (rowIndex: number, colIndex: number, blockIndex: number) => {
    setSelectedBlockRef({ rowIndex, colIndex, blockIndex });
    setShowEditBlockModal(true);
  };

  const handleBlockTypeSelect = (rowIndex: number, colIndex: number) => {
    setActiveDropColumn({ rowIndex, colIndex });
  };

  const handleConfirmBlockType = (blockType: string) => {
    if (activeDropColumn) {
      addBlockToColumn(activeDropColumn.rowIndex, activeDropColumn.colIndex, blockType as any);
    }
    setActiveDropColumn(null);
    setSelectedBlockType('hero');
  };

  const closeBlockTypeSelector = () => {
    setActiveDropColumn(null);
    setSelectedBlockType('hero');
  };

  const selectedBlock = selectedBlockRef ? pageData.rows[selectedBlockRef.rowIndex].columns[selectedBlockRef.colIndex].blocks[selectedBlockRef.blockIndex] : null;

  const handleConfirmBlockType = (blockType: string) => {
    if (activeDropColumn) {
      addBlockToColumn(activeDropColumn.rowIndex, activeDropColumn.colIndex, blockType as any);
    }
    setActiveDropColumn(null);
    setSelectedBlockType('hero');
  };

  const closeBlockTypeSelector = () => {
    setActiveDropColumn(null);
    setSelectedBlockType('hero');
  };

  const selectedBlock = selectedBlockRef ? pageData.rows[selectedBlockRef.rowIndex].columns[selectedBlockRef.colIndex].blocks[selectedBlockRef.blockIndex] : null;
  const selectedCol = selectedColRef ? pageData.rows[selectedColRef.rowIndex].columns[selectedColRef.colIndex] : null;
  const blockTypes = useMemo(() => Object.keys(COMPONENT_REGISTRY) as Array<keyof typeof COMPONENT_REGISTRY>, []);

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
          
          {/* Selector de Vista Previa */}
          <div className="flex bg-muted p-1 rounded-lg gap-1 border border-border">
            {(['desktop', 'tablet', 'mobile'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setPreviewMode(mode)}
                className={`px-3 py-1 text-xs rounded-md transition-all ${previewMode === mode ? 'bg-background shadow-sm font-bold' : 'text-muted-foreground'}`}
              >
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </button>
            ))}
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
        {/* Panel Lateral Izquierdo */}
        <div className="lg:col-span-3 space-y-6">
          <div className="rounded-xl border border-border bg-card p-4 space-y-4 shadow-sm">
            <h3 className="font-semibold text-sm">Añadir Estructura</h3>
            <Button variant="outline" size="sm" className="w-full" onClick={addRow}>+ Nueva Fila</Button>
          </div>

          <div className="rounded-xl border border-border bg-card p-4 space-y-4 shadow-sm">
            <h3 className="font-semibold text-sm">Árbol de Contenido</h3>
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {pageData.rows.map((row, rIdx) => (
                <div key={row.id} className="p-3 border border-border rounded-lg bg-muted/30 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase text-muted-foreground">Fila {rIdx + 1}</span>
                    <div className="flex gap-1">
                      <Button variant="ghost" className="h-6 w-6 p-0 text-xs" onClick={() => addColumn(rIdx)}>+</Button>
                      <Button variant="destructive" className="h-6 w-6 p-0 text-xs text-red-500" onClick={() => removeRow(rIdx)}>🗑️</Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {row.columns.map((col, cIdx) => (
                      <div key={col.id} className="p-2 border border-border rounded-md bg-background">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[9px] font-medium cursor-pointer hover:text-primary" onClick={() => handleColClick(rIdx, cIdx)}>Col {cIdx + 1} ({col.colSpan}/12)</span>
                          <Button variant="destructive" className="h-5 w-5 p-0 text-xs text-red-500" onClick={(e) => { e.stopPropagation(); removeColumn(rIdx, cIdx); }}>🗑️</Button>
                        </div>
                        <div className="grid grid-cols-2 gap-1">
                          {Object.keys(COMPONENT_REGISTRY).map(type => (
                            <button 
                              key={type}
                              onClick={() => addBlockToColumn(rIdx, cIdx, type as any)}
                              className="text-[8px] border border-dashed p-1 rounded hover:bg-muted"
                            >
                              + {type}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Área Central */}
        <div className="lg:col-span-9 flex justify-center bg-muted/20 p-8 rounded-2xl min-h-[900px]">
          <div className={`transition-all duration-300 w-full ${
            previewMode === 'mobile' ? 'max-w-[375px]' : 
            previewMode === 'tablet' ? 'max-w-[768px]' : 
            'max-w-full'
          }`}>
            <VisualPreview 
              rows={pageData.rows} 
              onBlockClick={handleBlockClick}
              onColClick={handleColClick}
              viewport={previewMode}
              onDropBlock={addBlockToColumn}
              onBlockTypeSelect={activeDropColumn ? handleBlockTypeSelect : undefined}
              isAddingBlock={!!activeDropColumn}
              onBlockTypeChange={setSelectedBlockType}
              activeDropColumn={activeDropColumn}
              selectedBlockType={selectedBlockType}
            />
          </div>
        </div>
      </div>

      {/* MODALES */}
      
      {/* Modal Edición de Bloque */}
      {selectedBlock && selectedBlockRef && (
        <Modal 
          isOpen={showEditBlockModal} 
          onClose={() => setShowEditBlockModal(false)} 
          title={`Editar Bloque: ${selectedBlock.type}`}
        >
          <div className="space-y-6">
            <PropertyEditor 
              schema={COMPONENT_REGISTRY[selectedBlock.type].schema as any} 
              props={selectedBlock.props}
              onChange={(newProps) => updateBlockProps(selectedBlockRef.rowIndex, selectedBlockRef.colIndex, selectedBlockRef.blockIndex, newProps)}
            />
            <div className="flex justify-between pt-6 border-t border-border">
              <Button variant="destructive" size="sm" onClick={() => removeBlock(selectedBlockRef.rowIndex, selectedBlockRef.colIndex, selectedBlockRef.blockIndex)}>
                Eliminar Bloque
              </Button>
              <Button onClick={() => setShowEditBlockModal(false)}>
                Confirmar
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Modal Edición de Columna */}
      {selectedCol && selectedColRef && (
        <Modal 
          isOpen={showEditColModal} 
          onClose={() => setShowEditColModal(false)} 
          title="Configurar Columna"
        >
          <div className="space-y-4">
            <div>
              <span>Ancho Escritorio (1-12)</span>
              <input 
                type="number" min="1" max="12" 
                value={selectedCol.colSpan} 
                onChange={(e) => updateColumnProps(selectedColRef.rowIndex, selectedColRef.colIndex, { colSpan: parseInt(e.target.value) })}
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <span>Ancho Tablet (opcional)</span>
              <input 
                type="number" min="1" max="12" 
                value={selectedCol.colSpanTablet || ''} 
                onChange={(e) => updateColumnProps(selectedColRef.rowIndex, selectedColRef.colIndex, { colSpanTablet: e.target.value ? parseInt(e.target.value) : undefined })}
                className="w-full p-2 border rounded"
              />
            </div>
            <Button className="w-full" onClick={() => setShowEditColModal(false)}>Confirmar</Button>
          </div>
        </Modal>
      )}

      {/* Modal Selector de Bloque Visual */}
      {activeDropColumn && (
        <Modal 
          isOpen={true} 
          onClose={closeBlockTypeSelector} 
          title="Seleccionar tipo de bloque"
        >
          <div className="space-y-4">
            <BlockTypeSelector 
              selectedType={selectedBlockType}
              onSelect={setSelectedBlockType}
            />
            <div className="flex justify-end gap-2 pt-4 border-t border-border">
              <Button variant="outline" onClick={closeBlockTypeSelector}>
                Cancelar
              </Button>
              <Button onClick={() => handleConfirmBlockType(selectedBlockType)}>
                Añadir Bloque
              </Button>
            </div>
          </div>
        </Modal>
      )}

      <SeoEditorModal 
        isOpen={showSeoModal} 
        onClose={() => setShowSeoModal(false)}
        initialData={pageData.meta || {}}
        onSave={(metaData) => setPageData({ ...pageData, meta: metaData })}
      />

      <VersionHistoryModal 
        isOpen={showHistoryModal}
        onClose={() => setShowHistoryModal(false)}
        pageId={pageData.id}
        onRestore={(versionData) => {
          setPageData({
            ...pageData,
            rows: versionData.rows || [],
            meta: versionData.meta,
            isActive: versionData.isActive
          });
          setShowHistoryModal(false);
        }}
      />
    </div>
  );
}
