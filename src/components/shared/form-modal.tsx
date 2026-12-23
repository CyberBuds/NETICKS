"use client";

import React, { useEffect, useState } from "react";
import { Modal } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export interface FormFieldConfig {
  name: string;
  label: string;
  type: "text" | "email" | "number" | "date" | "select" | "textarea";
  options?: string[];
  required?: boolean;
  placeholder?: string;
  defaultValue?: string | number;
  fullWidth?: boolean;
}

export function FormModal({
  open,
  onClose,
  title,
  subtitle,
  fields,
  submitLabel = "Save Record",
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  fields: FormFieldConfig[];
  submitLabel?: string;
  onSubmit: (values: Record<string, string | number>) => void;
}) {
  const buildDefaults = () => {
    const obj: Record<string, string> = {};
    fields.forEach((f) => {
      if (f.defaultValue !== undefined) {
        obj[f.name] = String(f.defaultValue);
      } else if (f.type === "select" && f.options?.length) {
        obj[f.name] = f.options[0];
      } else {
        obj[f.name] = "";
      }
    });
    return obj;
  };

  const [values, setValues] = useState<Record<string, string>>(buildDefaults);

  useEffect(() => {
    if (open) setValues(buildDefaults());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, title]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const out: Record<string, string | number> = {};
    fields.forEach((f) => {
      const raw = values[f.name] ?? "";
      out[f.name] = f.type === "number" ? Number(raw || 0) : raw;
    });
    onSubmit(out);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      subtitle={subtitle}
      size="lg"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button size="sm" type="submit" form="erp-dynamic-form">
            {submitLabel}
          </Button>
        </>
      }
    >
      <form
        id="erp-dynamic-form"
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {fields.map((field) => (
          <div
            key={field.name}
            className={field.fullWidth || field.type === "textarea" ? "sm:col-span-2" : ""}
          >
            <Label htmlFor={`field-${field.name}`}>
              {field.label}
              {field.required && <span className="ml-0.5 text-rose-500">*</span>}
            </Label>
            {field.type === "select" ? (
              <Select
                id={`field-${field.name}`}
                required={field.required}
                value={values[field.name] ?? ""}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                }
              >
                {(field.options ?? []).map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </Select>
            ) : field.type === "textarea" ? (
              <Textarea
                id={`field-${field.name}`}
                rows={3}
                required={field.required}
                placeholder={field.placeholder}
                value={values[field.name] ?? ""}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                }
              />
            ) : (
              <Input
                id={`field-${field.name}`}
                type={field.type}
                required={field.required}
                placeholder={field.placeholder}
                step={field.type === "number" ? "any" : undefined}
                value={values[field.name] ?? ""}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                }
              />
            )}
          </div>
        ))}
      </form>
    </Modal>
  );
}
