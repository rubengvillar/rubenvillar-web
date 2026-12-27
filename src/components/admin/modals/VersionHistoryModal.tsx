import { Modal } from './Modal';
import { ReactButton as Button } from '@rubenvillar/design-system-astro';

import { useEffect, useState } from 'react';
import { getPageVersions, deletePageVersion } from '@/libs/services/content';

interface VersionHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  pageId: string;
  onRestore: (versionData: any) => void;
}

export function VersionHistoryModal({ isOpen, onClose, pageId, onRestore }: VersionHistoryModalProps) {
  const [versions, setVersions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadVersions();
    }
  }, [isOpen]);

  const loadVersions = async () => {
    setIsLoading(true);
    try {
      const data = await getPageVersions(pageId);
      setVersions(data);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (versionId: string) => {
    if (confirm('¿Estás seguro de eliminar esta versión?')) {
      await deletePageVersion(pageId, versionId);
      loadVersions();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Historial de Versiones">
      <div className="space-y-4">
        {isLoading ? (
          <p className="text-center py-4">Cargando versiones...</p>
        ) : versions.length === 0 ? (
          <p className="text-center py-4 text-muted-foreground">No hay versiones anteriores.</p>
        ) : (
          <div className="max-h-96 overflow-y-auto space-y-2 pr-2">
            {versions.map((v) => (
              <div key={v.id} className="flex items-center justify-between p-3 rounded-lg border border-border bg-card">
                <div>
                  <p className="font-medium">
                    {new Date(v.createdAt?.seconds * 1000).toLocaleString('es-ES')}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Bloques: {v.blocks?.length || 0}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => onRestore(v)}>Restaurar</Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(v.id)}>Eliminar</Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
}
