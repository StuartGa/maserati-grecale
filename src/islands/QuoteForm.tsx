import { useState, type FormEvent } from 'react';
import type { CarModel, QuoteFormData } from '../types/content';
import { validateQuoteForm } from '../lib/validators/quote-form';
import { leadSubmissionService } from '../lib/services/lead-submission';

interface Props {
  models: CarModel[];
  securityNote: string;
}

const initialState: QuoteFormData = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  model: '',
};

const fieldClass =
  'w-full border-b border-outline-variant bg-transparent py-3 focus:outline-none focus:border-primary transition-colors text-body-md placeholder:text-outline';

export default function QuoteForm({ models, securityNote }: Props) {
  const [form, setForm] = useState<QuoteFormData>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormData, string>>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  function updateField(field: keyof QuoteFormData, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateQuoteForm(form);
    if (validationErrors.length > 0) {
      const nextErrors = Object.fromEntries(
        validationErrors.map((error) => [error.field, error.message]),
      ) as Partial<Record<keyof QuoteFormData, string>>;
      setErrors(nextErrors);
      return;
    }

    setStatus('loading');
    const result = await leadSubmissionService.submit(form);

    if (result.success) {
      setStatus('success');
      setMessage(result.message);
      setForm(initialState);
      return;
    }

    setStatus('error');
    setMessage(result.message);
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit} noValidate>
      <div>
        <input
          className={fieldClass}
          placeholder="Nombre completo*"
          type="text"
          value={form.fullName}
          onChange={(event) => updateField('fullName', event.target.value)}
          aria-invalid={Boolean(errors.fullName)}
        />
        {errors.fullName && <p className="text-error text-sm mt-1">{errors.fullName}</p>}
      </div>

      <div>
        <input
          className={fieldClass}
          placeholder="Correo electrónico*"
          type="email"
          value={form.email}
          onChange={(event) => updateField('email', event.target.value)}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && <p className="text-error text-sm mt-1">{errors.email}</p>}
      </div>

      <div>
        <input
          className={fieldClass}
          placeholder="Teléfono / WhatsApp*"
          type="tel"
          value={form.phone}
          onChange={(event) => updateField('phone', event.target.value)}
          aria-invalid={Boolean(errors.phone)}
        />
        {errors.phone && <p className="text-error text-sm mt-1">{errors.phone}</p>}
      </div>

      <div>
        <input
          className={fieldClass}
          placeholder="Empresa (opcional)"
          type="text"
          value={form.company}
          onChange={(event) => updateField('company', event.target.value)}
        />
      </div>

      <div className="relative">
        <select
          className={`${fieldClass} appearance-none text-on-surface-variant`}
          value={form.model}
          onChange={(event) => updateField('model', event.target.value)}
          aria-invalid={Boolean(errors.model)}
        >
          <option disabled value="">
            Modelo de interés*
          </option>
          {models.map((model) => (
            <option key={model.id} value={model.id}>
              {model.name}
            </option>
          ))}
        </select>
        <span className="material-symbols-outlined absolute right-2 top-4 text-outline pointer-events-none">
          expand_more
        </span>
        {errors.model && <p className="text-error text-sm mt-1">{errors.model}</p>}
      </div>

      <button
        className="w-full bg-primary text-on-primary py-4 rounded-full text-label-sm tracking-[0.1em] uppercase hover:bg-primary-container transition-colors mt-8 disabled:opacity-60"
        type="submit"
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'ENVIANDO...' : 'ENVIAR SOLICITUD'}
      </button>

      {status === 'success' && (
        <p className="text-primary text-sm text-center" role="status">
          {message}
        </p>
      )}
      {status === 'error' && (
        <p className="text-error text-sm text-center" role="alert">
          {message}
        </p>
      )}

      <div className="flex items-center justify-center gap-2 mt-6 text-outline">
        <span className="material-symbols-outlined text-sm">lock</span>
        <p className="text-xs text-body-md text-center">{securityNote}</p>
      </div>
    </form>
  );
}
