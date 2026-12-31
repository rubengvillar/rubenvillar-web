import { useState } from 'react';
import type { Navigation, NavItem } from '@/libs/schemas/navigation/nav.schema';
import { ReactButton as Button } from '@rubenvillar/design-system-astro';

interface Props {
  initialNavigation: Navigation;
  onSave: (nav: Navigation) => Promise<void>;
}

export default function MenuManager({ initialNavigation, onSave }: Props) {
  const [items, setItems] = useState<NavItem[]>(initialNavigation.items);
  const [newItem, setNewItem] = useState({ label: '', href: '', variant: 'link' as NavItem['variant'] });
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSave({ items });
      alert('Navegación guardada correctamente');
    } finally {
      setIsSaving(false);
    }
  };

  const createItem = (label: string, href: string, variant: NavItem['variant'] = 'link'): NavItem => ({
    id: Math.random().toString(36).substring(2, 9),
    label,
    href,
    variant,
    isExternal: href.startsWith('http'),
    children: []
  });

  const handleAddItem = () => {
    if (!newItem.label || !newItem.href) {
        alert('Etiqueta y Enlace son obligatorios');
        return;
    }
    
    const isValidHref = newItem.href.startsWith('/') || newItem.href.startsWith('http') || newItem.href.startsWith('#');
    if (!isValidHref) {
        alert('El enlace debe ser relativo (ej: /inicio), ancla (ej: #contacto) o absoluto (ej: https://...)');
        return;
    }

    setItems([...items, createItem(newItem.label, newItem.href, newItem.variant)]);
    setNewItem({ label: '', href: '', variant: 'link' });
  };

  const updateItem = (id: string, updates: Partial<NavItem>, currentItems: NavItem[]): NavItem[] => {
    return currentItems.map(item => {
      if (item.id === id) return { ...item, ...updates };
      if (item.children) return { ...item, children: updateItem(id, updates, item.children) };
      return item;
    });
  };

  const deleteItem = (id: string, currentItems: NavItem[]): NavItem[] => {
    return currentItems.filter(item => {
      if (item.id === id) return false;
      if (item.children) item.children = deleteItem(id, item.children);
      return true;
    });
  };

  const moveItem = (index: number, direction: 'up' | 'down', currentItems: NavItem[]): NavItem[] => {
    const newItems = [...currentItems];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newItems.length) return currentItems;
    
    [newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];
    return newItems;
  };

  const addChild = (parentId: string, currentItems: NavItem[]): NavItem[] => {
    return currentItems.map(item => {
      if (item.id === parentId) {
        const children = item.children || [];
        return { 
          ...item, 
          children: [...children, createItem('Nuevo Submenú', '#')] 
        };
      }
      if (item.children) return { ...item, children: addChild(parentId, item.children) };
      return item;
    });
  };

  const renderItems = (currentItems: NavItem[], level = 0) => {
    return (
      <ul className={`space-y-3 ${level > 0 ? 'ml-8 mt-3 border-l-2 border-border/50 pl-4' : ''}`}>
        {currentItems.map((item, index) => (
          <li key={item.id}>
            <div className="rounded-xl border border-border bg-card text-card-foreground shadow">
              <div className="p-4 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <input 
                      type="text"
                      value={item.label}
                      onChange={(e) => setItems(updateItem(item.id, { label: e.target.value }, items))}
                      className="font-semibold bg-transparent border-none p-0 focus:ring-0 w-full mb-1"
                    />
                    <input 
                      type="text"
                      value={item.href}
                      onChange={(e) => setItems(updateItem(item.id, { href: e.target.value, isExternal: e.target.value.startsWith('http') }, items))}
                      className="text-sm text-muted-foreground bg-transparent border-none p-0 focus:ring-0 w-full"
                    />
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={item.variant || 'link'}
                      onChange={(e) => setItems(updateItem(item.id, { variant: e.target.value as NavItem['variant'] }, items))}
                      className="h-8 rounded-md border border-input bg-background px-2 text-xs"
                    >
                      <option value="link">Link</option>
                      <option value="primary">Primario</option>
                      <option value="secondary">Secundario</option>
                      <option value="outline">Outline</option>
                      <option value="ghost">Ghost</option>
                    </select>

                    <select
                      value={item.requiredRole || ''}
                      onChange={(e) => setItems(updateItem(item.id, { requiredRole: e.target.value as any || undefined }, items))}
                      className="h-8 rounded-md border border-input bg-background px-2 text-xs"
                    >
                      <option value="">Público</option>
                      <option value="admin">Admin</option>
                      <option value="client">Cliente</option>
                    </select>

                    <div className="flex gap-1">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => {
                          if (level === 0) setItems(moveItem(index, 'up', items));
                        }}
                        disabled={index === 0 || level > 0}
                        className="h-8 w-8 p-0"
                      >
                        ↑
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => {
                          if (level === 0) setItems(moveItem(index, 'down', items));
                        }}
                        disabled={index === currentItems.length - 1 || level > 0}
                        className="h-8 w-8 p-0"
                      >
                        ↓
                      </Button>
                    </div>

                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setItems(addChild(item.id, items))}
                      className="h-8 text-xs"
                    >
                      + Sub
                    </Button>

                    <Button 
                      variant="destructive" 
                      size="sm" 
                      onClick={() => setItems(deleteItem(item.id, items))}
                      className="h-8 w-8 p-0"
                    >
                      ×
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            {item.children && item.children.length > 0 && renderItems(item.children, level + 1)}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-foreground">Estructura del Menú</h2>
          <p className="text-sm text-muted-foreground">Configura los enlaces, estilos y submenús del sitio.</p>
        </div>
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? 'Guardando...' : 'Guardar Navegación'}
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-4">
          {items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card text-card-foreground shadow p-12 text-center">
              <p className="text-muted-foreground italic">No hay ítems en el menú. Añade uno para comenzar.</p>
            </div>
          ) : (
            renderItems(items)
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card text-card-foreground shadow sticky top-24">
            <div className="p-6 pb-3">
              <h3 className="font-semibold leading-none tracking-tight text-lg">Añadir ítem raíz</h3>
            </div>
            <div className="p-6 pt-0 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Etiqueta</label>
                <input 
                  type="text"
                  placeholder="Ej: Inicio, Servicios..."
                  value={newItem.label}
                  onChange={(e) => setNewItem({...newItem, label: e.target.value})}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Enlace</label>
                <input 
                  type="text"
                  placeholder="Ej: /inicio, #contacto..."
                  value={newItem.href}
                  onChange={(e) => setNewItem({...newItem, href: e.target.value})}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Estilo (Variante)</label>
                <select
                  value={newItem.variant}
                  onChange={(e) => setNewItem({...newItem, variant: e.target.value as NavItem['variant']})}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="link">Enlace simple (Link)</option>
                  <option value="primary">Botón Primario</option>
                  <option value="secondary">Botón Secundario</option>
                  <option value="outline">Botón Outline</option>
                  <option value="ghost">Botón Ghost</option>
                </select>
              </div>
              <Button 
                variant="secondary"
                onClick={handleAddItem}
                className="w-full"
              >
                Añadir al menú principal
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

