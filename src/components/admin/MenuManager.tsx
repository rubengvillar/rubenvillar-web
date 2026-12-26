import { useState } from 'react';
import type { Navigation, NavItem } from '@/libs/schemas/navigation/nav.schema';
import { ReactButton as Button } from '@rubenvillar/design-system-astro';

interface Props {
  initialNavigation: Navigation;
  onSave: (nav: Navigation) => Promise<void>;
}

export default function MenuManager({ initialNavigation, onSave }: Props) {
  const [items, setItems] = useState<NavItem[]>(initialNavigation.items);
  const [newItem, setNewItem] = useState({ label: '', href: '' });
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

  const handleAddItem = () => {
    if (!newItem.label || !newItem.href) {
        alert('Etiqueta y Enlace son obligatorios');
        return;
    }
    
    const isValidHref = newItem.href.startsWith('/') || newItem.href.startsWith('http');
    if (!isValidHref) {
        alert('El enlace debe ser relativo (ej: /inicio) o absoluto (ej: https://...)');
        return;
    }

    const item: NavItem = {
      id: Date.now().toString(),
      label: newItem.label,
      href: newItem.href,
      isExternal: newItem.href.startsWith('http')
    };
    setItems([...items, item]);
    setNewItem({ label: '', href: '' });
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newItems = [...items];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newItems.length) return;
    
    [newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];
    setItems(newItems);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight">Estructura del Menú</h2>
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? 'Guardando...' : 'Guardar Navegación'}
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.length === 0 ? (
            <div className="rounded-xl border border-dashed bg-card text-card-foreground shadow">
              <div className="p-6 py-8 text-center text-muted-foreground italic">
                No hay ítems en el menú. Añade uno para comenzar.
              </div>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item, index) => (
                <li key={item.id}>
                  <div className="rounded-xl border border-border bg-card text-card-foreground shadow">
                    <div className="p-4 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-semibold truncate">{item.label}</p>
                        <p className="text-sm text-muted-foreground truncate">{item.href}</p>
                        <span className="inline-flex mt-1 items-center rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                          Rol: {item.requiredRole || 'Público'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="flex flex-col gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => moveItem(index, 'up')}
                            disabled={index === 0}
                            aria-label="Subir"
                          >
                            ↑
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => moveItem(index, 'down')}
                            disabled={index === items.length - 1}
                            aria-label="Bajar"
                          >
                            ↓
                          </Button>
                        </div>
                        <select
                          value={item.requiredRole || ''}
                          onChange={(e) => {
                            const newItems = [...items];
                            newItems[index] = { ...item, requiredRole: e.target.value as 'admin' | 'client' | undefined || undefined };
                            setItems(newItems);
                          }}
                          className="h-9 rounded-md border border-input bg-background px-2 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                          <option value="">Público</option>
                          <option value="admin">Admin</option>
                          <option value="client">Cliente</option>
                        </select>
                        <Button 
                          variant="destructive" 
                          size="sm" 
                          onClick={() => handleDeleteItem(item.id)}
                        >
                          Borrar
                        </Button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <div className="rounded-xl border border-border bg-card text-card-foreground shadow">
            <div className="p-6 pb-3">
              <h3 className="font-semibold leading-none tracking-tight text-lg">Añadir enlace</h3>
            </div>
            <div className="p-6 pt-0 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Etiqueta</label>
                <input 
                  type="text"
                  placeholder="Ej: Inicio, Servicios..."
                  value={newItem.label}
                  onChange={(e) => setNewItem({...newItem, label: e.target.value})}
                  className="flex h-10 w-full rounded-[var(--radius)] border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Enlace</label>
                <input 
                  type="text"
                  placeholder="Ej: /inicio, https://..."
                  value={newItem.href}
                  onChange={(e) => setNewItem({...newItem, href: e.target.value})}
                  className="flex h-10 w-full rounded-[var(--radius)] border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </div>
              <Button 
                variant="secondary"
                onClick={handleAddItem}
                className="w-full"
              >
                Añadir al menú
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
