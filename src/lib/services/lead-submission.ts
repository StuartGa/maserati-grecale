import type { LeadSubmissionResult, QuoteFormData } from '../../types/content';
import { validateQuoteForm } from '../validators/quote-form';

export interface ILeadSubmissionService {
  submit(data: QuoteFormData): Promise<LeadSubmissionResult>;
}

class ApiLeadSubmissionService implements ILeadSubmissionService {
  async submit(data: QuoteFormData): Promise<LeadSubmissionResult> {
    const errors = validateQuoteForm(data);
    if (errors.length > 0) {
      return {
        success: false,
        message: errors[0].message,
      };
    }

    const response = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as LeadSubmissionResult | null;
      return {
        success: false,
        message: payload?.message ?? 'No pudimos enviar tu solicitud. Intenta de nuevo.',
      };
    }

    return response.json() as Promise<LeadSubmissionResult>;
  }
}

export const leadSubmissionService: ILeadSubmissionService = new ApiLeadSubmissionService();
