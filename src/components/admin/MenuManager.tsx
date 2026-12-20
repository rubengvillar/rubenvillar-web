import { useState } from 'react';
import type { Navigation, NavItem } from '@/libs/schemas/navigation/nav.schema';

interface Props {
  initialNavigation: Navigation;
  onSave: (nav: Navigation) => Promise<void>;
}

export default function MenuManager({ initialNavigation, onSave }: Props) {
  const [items, setItems] = useState<NavItem[]>(initialNavigation.items);
  const [newItem, setNewItem] = useState({ label: '', href: '' });

  const handleSave = async () => {
    await onSave({ items });
    alert('Navegación guardada');
  };

  const handleAddItem = () => {
    if (!newItem.label || !newItem.href) {
        alert('Etiqueta y Enlace son obligatorios');
        return;
    }
    
    // Validación simple de formato de enlace (debe empezar por / o http)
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
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Ítems de Menú</h2>
      
      {/* List */}
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={item.id} className="border p-3 rounded flex justify-between items-center bg-card">
            <div>
              <p className="font-medium">{item.label}</p>
              <p className="text-sm text-muted-foreground">{item.href}</p>
              <p className="text-xs text-muted-foreground">Rol: {item.requiredRole || 'Todos'}</p>
            </div>
            <div className="flex gap-2">
              <select
                value={item.requiredRole || ''}
                onChange={(e) => {
                  const newItems = [...items];
                  newItems[index] = { ...item, requiredRole: e.target.value as 'admin' | 'client' | undefined || undefined };
                  setItems(newItems);
                }}
                className="p-1 border rounded text-sm"
              >
                <option value="">Todos</option>
                <option value="admin">Admin</option>
                <option value="client">Client</option>
              </select>
              <button 
                onClick={() => moveItem(index, 'up')}
                className="text-muted-foreground hover:text-foreground"
              >
                ↑
              </button>
              <button 
                onClick={() => moveItem(index, 'down')}
                className="text-muted-foreground hover:text-foreground"
              >
                ↓
              </button>
              <button 
                onClick={() => handleDeleteItem(item.id)}
                className="text-destructive hover:text-destructive/80"
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Add Form */}
      <div className="border p-4 rounded bg-muted/50 space-y-2">
        <h3 className="font-medium">Añadir nuevo ítem</h3>
        <input 
          placeholder="Etiqueta"
          value={newItem.label}
          onChange={(e) => setNewItem({...newItem, label: e.target.value})}
          className="w-full p-2 border rounded"
        />
        <input 
          placeholder="Enlace (ej: /servicios)"
          value={newItem.href}
          onChange={(e) => setNewItem({...newItem, href: e.target.value})}
          className="w-full p-2 border rounded"
        />
        <button 
          onClick={handleAddItem}
          className="w-full bg-secondary text-secondary-foreground px-4 py-2 rounded"
        >
          Añadir a la lista
        </button>
      </div>

      <button 
        onClick={handleSave}
        className="w-full bg-primary text-primary-foreground px-4 py-2 rounded font-bold"
      >
        Guardar cambios en Firestore
      </button>
    </div>
  );
}
