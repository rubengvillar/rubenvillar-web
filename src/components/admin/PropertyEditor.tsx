import React from 'react';
import { z } from 'zod';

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
    <div className="p-4 bg-muted/50 rounded-lg space-y-4">
      {Object.entries(shape).map(([key, field]) => {
        const type = field._def.typeName;
        const value = props[key] ?? '';

        return (
          <div key={key} className="flex flex-col gap-1">
            <label className="text-sm font-medium capitalize">{key}</label>
            {type === 'ZodString' ? (
              <input
                type="text"
                value={value}
                onChange={(e) => handleChange(key, e.target.value)}
                className="border p-2 rounded"
              />
            ) : type === 'ZodEnum' ? (
              <select
                value={value}
                onChange={(e) => handleChange(key, e.target.value)}
                className="border p-2 rounded"
              >
                {(field._def.values as string[]).map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            ) : (
              <span className="text-xs text-muted-foreground">Tipo no soportado: {type}</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
