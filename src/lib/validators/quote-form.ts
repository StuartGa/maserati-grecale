import type { QuoteFormData, ValidationError } from '../../types/content';

export interface FieldValidator {
  field: keyof QuoteFormData;
  validate(value: string): string | null;
}

const required =
  (message: string): FieldValidator['validate'] =>
  (value) =>
    value.trim() ? null : message;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[\d\s+()-]{8,}$/;

export const quoteFormValidators: FieldValidator[] = [
  {
    field: 'fullName',
    validate: required('El nombre completo es obligatorio.'),
  },
  {
    field: 'email',
    validate: (value) => {
      if (!value.trim()) return 'El correo electrónico es obligatorio.';
      if (!emailPattern.test(value.trim())) return 'Ingresa un correo electrónico válido.';
      return null;
    },
  },
  {
    field: 'phone',
    validate: (value) => {
      if (!value.trim()) return 'El teléfono es obligatorio.';
      if (!phonePattern.test(value.trim())) return 'Ingresa un teléfono válido.';
      return null;
    },
  },
  {
    field: 'model',
    validate: required('Selecciona un modelo de interés.'),
  },
];

export function validateQuoteForm(data: QuoteFormData): ValidationError[] {
  return quoteFormValidators.flatMap((validator) => {
    const value = String(data[validator.field] ?? '');
    const message = validator.validate(value);
    return message ? [{ field: validator.field, message }] : [];
  });
}
