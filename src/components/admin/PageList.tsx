import { useState, useEffect } from 'react';
import { getAllPages, deletePage, createPage } from '@/libs/services/content';
import { type LandingPage } from '@/libs/schemas/landing/landing.schema';
import { ReactButton as Button } from '@rubenvillar/design-system-astro';
import { Modal } from './modals/Modal';

// Mocks locales para evitar errores de importación si los componentes del DS fallan en React
const Input = (props: any) => <input {...props} className="w-full p-2 border rounded bg-background text-foreground" />;
const Label = ({ children }: any) => <label className="block text-sm font-medium mb-1">{children}</label>;

export default function PageList() {
  const [pages, setPages] = useState<LandingPage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newPage, setNewPage] = useState({ id: '', title: '', slug: '' });

  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = async () => {
    setIsLoading(true);
    try {
      const data = await getAllPages();
      setPages(data);
    } catch (error) {
      console.error('Error loading pages:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('¿Estás seguro de eliminar esta página?')) {
      await deletePage(id);
      loadPages();
    }
  };

  const handleCreate = async () => {
    if (!newPage.id || !newPage.title || !newPage.slug) {
      alert('Por favor completa todos los campos');
      return;
    }
    try {
      await createPage({
        ...newPage,
        isActive: false,
        blocks: [],
        meta: { title: newPage.title }
      } as any);
      setShowCreateModal(false);
      setNewPage({ id: '', title: '', slug: '' });
      loadPages();
    } catch (error) {
      console.error('Error creating page:', error);
      alert('Error al crear la página. Asegúrate de que el ID sea único.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Páginas de Aterrizaje</h2>
        <Button onClick={() => setShowCreateModal(true)}>Nueva Página</Button>
      </div>

      {isLoading ? (
        <p>Cargando páginas...</p>
      ) : (
        <div className="grid gap-4">
          {pages.length === 0 ? (
            <p className="text-muted-foreground text-center py-8 border-2 border-dashed rounded-xl">
              No hay páginas creadas aún.
            </p>
          ) : (
            pages.map((page) => (
              <div key={page.id} className="p-4 rounded-xl border border-border bg-card flex items-center justify-between shadow-sm">
                <div>
                  <h3 className="font-bold">{page.title}</h3>
                  <p className="text-sm text-muted-foreground">ID: {page.id} | Slug: {page.slug}</p>
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${page.isActive ? 'bg-success/20 text-success' : 'bg-muted text-muted-foreground'}`}>
                    {page.isActive ? 'Publicado' : 'Borrador'}
                  </span>
                </div>
                <div className="flex gap-2">
                  <a href={`/admin/contenido/${page.id}`} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium">
                    Editar
                  </a>
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(page.id)}>
                    Eliminar
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Modal Nueva Página */}
      <Modal 
        isOpen={showCreateModal} 
        onClose={() => setShowCreateModal(false)} 
        title="Crear Nueva Página"
      >
        <div className="space-y-4">
          <div>
            <Label>ID Único (ej: servicios-web)</Label>
            <Input 
              value={newPage.id} 
              onChange={(e: any) => setNewPage({ ...newPage, id: e.target.value.toLowerCase().replace(/\s+/g, '-') })} 
              placeholder="id-de-la-pagina"
            />
          </div>
          <div>
            <Label>Título de la página</Label>
            <Input 
              value={newPage.title} 
              onChange={(e: any) => setNewPage({ ...newPage, title: e.target.value })} 
              placeholder="Ej: Mis Servicios"
            />
          </div>
          <div>
            <Label>Slug (Ruta relativa)</Label>
            <Input 
              value={newPage.slug} 
              onChange={(e: any) => setNewPage({ ...newPage, slug: e.target.value })} 
              placeholder="Ej: /servicios"
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>Cancelar</Button>
            <Button onClick={handleCreate}>Crear Página</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
