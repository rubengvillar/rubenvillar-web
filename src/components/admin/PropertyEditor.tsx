import { z } from 'zod';

// Mocks para evitar errores de importación directa de astro-components en React
const Input = (props: any) => <input {...props} className="w-full p-2 border rounded" />;
const Label = ({ children, className }: any) => <label className={`block text-sm font-medium ${className}`}>{children}</label>;

interface PropertyEditorProps {
  schema: z.ZodObject<any>;
  props: Record<string, any>;
  onChange: (newProps: Record<string, any>) => void;
}

const unwrapField = (field: any): any => {
  const def = field?.def || field?._def;
  if (!def) return field;
  if (def.type === 'optional' || def.type === 'default' || def.type === 'nullable') {
    return unwrapField(def.innerType);
  }
  return field;
};

const getFieldType = (field: any): string => {
  const unwrapped = unwrapField(field);
  return unwrapped?.def?.type || unwrapped?.type || 'unknown';
};

export function PropertyEditor({ schema, props, onChange }: PropertyEditorProps) {
  const shape = schema.shape;

  const handleChange = (key: string, value: any) => {
    onChange({ ...props, [key]: value });
  };

  return (
    <div className="space-y-4">
      {Object.entries(shape).map(([key, field]) => {
        const unwrapped = unwrapField(field);
        const type = getFieldType(field);
        const value = props[key];

        return (
          <div key={key} className="space-y-2">
            <Label className="capitalize">{key}</Label>
            {type === 'string' ? (
              <Input
                type="text"
                value={value ?? ''}
                onChange={(e: any) => handleChange(key, e.target.value)}
              />
            ) : type === 'number' ? (
              <Input
                type="number"
                value={value ?? ''}
                onChange={(e: any) => handleChange(key, e.target.value === '' ? undefined : Number(e.target.value))}
              />
            ) : type === 'boolean' ? (
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={Boolean(value)}
                  onChange={(e) => handleChange(key, e.target.checked)}
                  className="w-4 h-4 accent-primary"
                />
                <span className="text-sm text-muted-foreground">Activado</span>
              </div>
            ) : type === 'enum' ? (
              <select
                value={value ?? ''}
                onChange={(e) => handleChange(key, e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Seleccionar...</option>
                {(unwrapped?.options || Object.values(unwrapped?.def?.entries || {})).map((v: any) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            ) : type === 'object' ? (
              <div className="pl-4 border-l-2 border-border space-y-3 py-1">
                <PropertyEditor
                  schema={unwrapped}
                  props={value || {}}
                  onChange={(nestedProps) => handleChange(key, nestedProps)}
                />
              </div>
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
