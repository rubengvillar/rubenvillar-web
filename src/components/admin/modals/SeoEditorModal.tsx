import { Modal } from './Modal';
import { ReactButton as Button } from '@rubenvillar/design-system-astro';
import { useState } from 'react';

// Mocks para componentes de formulario que fallan al importar desde Astro
const Input = (props: any) => <input {...props} className="w-full p-2 border rounded" />;
const Label = ({ children }: any) => <label className="block text-sm font-medium">{children}</label>;
const Textarea = (props: any) => <textarea {...props} className="w-full p-2 border rounded" />;

interface SeoData {
  title?: string;
  description?: string;
  socialTitle?: string;
  socialDescription?: string;
  socialImage?: string;
}

interface SeoEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: SeoData;
  onSave: (data: SeoData) => void;
}

export function SeoEditorModal({ isOpen, onClose, initialData, onSave }: SeoEditorModalProps) {
  const [data, setData] = useState<SeoData>(initialData);

  const handleSave = () => {
    onSave(data);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Configuración SEO y Social">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Título de la página</Label>
          <Input 
            value={data.title || ''} 
            onChange={(e: any) => setData({ ...data, title: e.target.value })} 
            placeholder="Título para buscadores"
          />
        </div>
        <div className="space-y-2">
          <Label>Descripción Meta</Label>
          <Textarea 
            value={data.description || ''} 
            onChange={(e: any) => setData({ ...data, description: e.target.value })} 
            placeholder="Breve descripción para buscadores"
          />
        </div>
        <div className="pt-4 border-t border-border">
          <h3 className="text-sm font-semibold mb-4">Redes Sociales (Open Graph)</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Título Social</Label>
              <Input 
                value={data.socialTitle || ''} 
                onChange={(e: any) => setData({ ...data, socialTitle: e.target.value })} 
              />
            </div>
            <div className="space-y-2">
              <Label>Descripción Social</Label>
              <Textarea 
                value={data.socialDescription || ''} 
                onChange={(e: any) => setData({ ...data, socialDescription: e.target.value })} 
              />
            </div>
            <div className="space-y-2">
              <Label>Imagen Social (URL)</Label>
              <Input 
                value={data.socialImage || ''} 
                onChange={(e: any) => setData({ ...data, socialImage: e.target.value })} 
              />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-6">
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button onClick={handleSave}>Confirmar Cambios SEO</Button>
        </div>
      </div>
    </Modal>
  );
}
