import { z } from 'zod';

// Mocks para evitar errores de importación directa de astro-components en React
const Input = (props: any) => <input {...props} className="w-full p-2 border rounded" />;
const Label = ({ children, className }: any) => <label className={`block text-sm font-medium ${className}`}>{children}</label>;

interface PropertyEditorProps {
  schema: z.ZodObject<any>;
  props: Record<string, any>;
  onChange: (newProps: Record<string, any>) => void;
}

export function PropertyEditor({ schema, props, onChange }: PropertyEditorProps) {
  const shape = schema.shape;

  const handleChange = (key: string, value: any) => {
    onChange({ ...props, [key]: value });
  };

  return (
    <div className="space-y-4">
      {Object.entries(shape).map(([key, field]) => {
        const type = (field as any)._def.typeName;
        const value = props[key] ?? '';

        return (
          <div key={key} className="space-y-2">
            <Label className="capitalize">{key}</Label>
            {type === 'ZodString' ? (
              <Input
                type="text"
                value={value}
                onChange={(e: any) => handleChange(key, e.target.value)}
              />
            ) : type === 'ZodEnum' ? (
              <select
                value={value}
                onChange={(e) => handleChange(key, e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {(field as any)._def.values.map((v: any) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            ) : (
              <p className="text-sm font-medium text-destructive">
                Tipo no soportado: {type}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
