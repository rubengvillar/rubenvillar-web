import { useState, useMemo } from 'react';
import { COMPONENT_REGISTRY } from '@/components/blocks/registry';
import { ReactButton as Button } from '@rubenvillar/design-system-astro';
import { PropertyEditor } from './PropertyEditor';
import { VisualPreview } from './VisualPreview';
import { Modal } from './modals/Modal';
import { SeoEditorModal } from './modals/SeoEditorModal';
import { VersionHistoryModal } from './modals/VersionHistoryModal';
import { savePageVersion } from '@/libs/services/content';
import { BlockTypeSelector } from './BlockTypeSelector';

export interface BlockInstance {
  id: string;
  type: string;
  props: any;
}

export interface ColumnInstance {
  id: string;
  colSpan: number;
  colSpanTablet?: number;
  colSpanMobile?: number;
  blocks: BlockInstance[];
}

export interface RowInstance {
  id: string;
  columns: ColumnInstance[];
}

export interface LandingPageData {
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

const BLOCK_TYPES = Object.keys(COMPONENT_REGISTRY) as Array<keyof typeof COMPONENT_REGISTRY>;

export default function BlockComposer({ initialPageData, onSave }: { initialPageData: any; onSave: (data: LandingPageData) => Promise<void> }) {
  const getInitialRows = (): RowInstance[] => {
    if (initialPageData.rows && initialPageData.rows.length > 0) return initialPageData.rows;
    if (initialPageData.blocks && initialPageData.blocks.length > 0) {
      return [{
        id: 'initial-row',
        columns: [{ id: 'initial-col', colSpan: 12, blocks: initialPageData.blocks }]
      }];
    }
    return [];
  };

  const [pageData, setPageData] = useState<LandingPageData>({
    ...initialPageData,
    rows: getInitialRows()
  });
  
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [selectedBlockRef, setSelectedBlockRef] = useState<{ rowIndex: number; colIndex: number; blockIndex: number } | null>(null);
  const [selectedColRef, setSelectedColRef] = useState<{ rowIndex: number; colIndex: number } | null>(null);
  const [activeDropColumn, setActiveDropColumn] = useState<{ rowIndex: number; colIndex: number } | null>(null);
  const [selectedBlockType, setSelectedBlockType] = useState<string>('hero');
  const [isSaving, setIsSaving] = useState(false);
  const [showSeoModal, setShowSeoModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showEditBlockModal, setShowEditBlockModal] = useState(false);
  const [showEditColModal, setShowEditColModal] = useState(false);
  const [showBlockSelector, setShowBlockSelector] = useState(false);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);

  const save = async () => {
    setIsSaving(true);
    try {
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

  const addBlockToColumn = (rowIndex: number, colIndex: number, type: string) => {
    const newRows = [...pageData.rows];
    const newBlock = { id: Date.now().toString(), type, props: {} };
    newRows[rowIndex].columns[colIndex].blocks.push(newBlock);
    setPageData({ ...pageData, rows: newRows });
    setActiveDropColumn(null);
    setShowBlockSelector(false);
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

  const handleBlockClick = (rowIndex: number, colIndex: number, blockIndex: number) => {
    setSelectedBlockRef({ rowIndex, colIndex, blockIndex });
    setShowEditBlockModal(true);
  };

  const handleColClick = (rowIndex: number, colIndex: number) => {
    setSelectedColRef({ rowIndex, colIndex });
    setShowEditColModal(true);
  };

  const selectedBlock = selectedBlockRef ? pageData.rows[selectedBlockRef.rowIndex].columns[selectedBlockRef.colIndex].blocks[selectedBlockRef.blockIndex] : null;
  const selectedCol = selectedColRef ? pageData.rows[selectedColRef.rowIndex].columns[selectedColRef.colIndex] : null;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-lg">{pageData.title || 'Página'}</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowSeoModal(true)}>SEO</Button>
          <Button variant="outline" size="sm" onClick={() => setShowHistoryModal(true)}>Historial</Button>
          <Button onClick={save} disabled={isSaving} size="sm">{isSaving ? 'Guardando...' : 'Guardar'}</Button>
        </div>
      </div>

      <VisualPreview
        rows={pageData.rows}
        onBlockClick={handleBlockClick}
        onColClick={handleColClick}
        viewport={previewMode}
        previewMode={previewMode}
        setPreviewMode={setPreviewMode}
        hoveredRow={hoveredRow}
        hoveredCol={hoveredCol}
        onAddRow={addRow}
        onAddColumn={addColumn}
        onAddBlock={addBlockToColumn}
        activeDropColumn={activeDropColumn}
        selectedBlockType={selectedBlockType}
        setSelectedBlockType={setSelectedBlockType}
        setShowBlockSelector={setShowBlockSelector}
      />

      <div className="flex gap-2 justify-end">
        <Button variant="ghost" size="sm" onClick={() => setPreviewMode(prev => prev === 'desktop' ? 'tablet' : 'desktop')}>{previewMode === 'desktop' ? 'Tablet' : 'Desktop'}</Button>
        <Button variant="ghost" size="sm" onClick={() => setPreviewMode('mobile')}>Mobile</Button>
      </div>

      {/* Modal Edición de Bloque */}
      {selectedBlock && selectedBlockRef && (
        <Modal isOpen={showEditBlockModal} onClose={() => setShowEditBlockModal(false)} title={`Editar Bloque: ${selectedBlock.type}`}>
          <div className="space-y-6">
            <PropertyEditor
              schema={COMPONENT_REGISTRY[selectedBlock.type]?.schema || COMPONENT_REGISTRY.hero.schema}
              props={selectedBlock.props}
              onChange={(newProps) => updateBlockProps(selectedBlockRef.rowIndex, selectedBlockRef.colIndex, selectedBlockRef.blockIndex, newProps)}
            />
            <div className="flex justify-end gap-2 pt-4 border-t border-border">
              <Button variant="destructive" size="sm" onClick={() => removeBlock(selectedBlockRef.rowIndex, selectedBlockRef.colIndex, selectedBlockRef.blockIndex)}>Eliminar</Button>
              <Button onClick={() => setShowEditBlockModal(false)}>Cerrar</Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Modal Edición de Columna */}
      {selectedCol && selectedColRef && (
        <Modal isOpen={showEditColModal} onClose={() => setShowEditColModal(false)} title="Configurar Columna">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium">Ancho Escritorio (1-12)</label>
              <input
                type="number"
                min="1"
                max="12"
                value={selectedCol.colSpan}
                onChange={(e) => updateColumnProps(selectedColRef.rowIndex, selectedColRef.colIndex, { colSpan: parseInt(e.target.value) })}
                className="w-full p-2 border rounded"
              />
            </div>
            <Button className="w-full" onClick={() => setShowEditColModal(false)}>Cerrar</Button>
          </div>
        </Modal>
      )}

      {/* Modal Selector de Bloque */}
      {showBlockSelector && (
        <Modal isOpen={true} onClose={() => setShowBlockSelector(false)} title="Seleccionar tipo de bloque">
          <BlockTypeSelector selectedType={selectedBlockType} onSelect={setSelectedBlockType} />
          <div className="flex justify-end gap-2 pt-4 border-t border-border">
            <Button variant="outline" onClick={() => setShowBlockSelector(false)}>Cancelar</Button>
            {activeDropColumn && (
              <Button onClick={() => addBlockToColumn(activeDropColumn.rowIndex, activeDropColumn.colIndex, selectedBlockType)}>Añadir Bloque</Button>
            )}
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
          setPageData({ ...pageData, rows: versionData.rows || [], meta: versionData.meta, isActive: versionData.isActive });
          setShowHistoryModal(false);
        }}
      />
    </div>
  );
}