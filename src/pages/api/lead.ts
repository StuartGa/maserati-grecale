import type { APIRoute } from 'astro';
import type { LeadSubmissionResult, QuoteFormData } from '../../types/content';
import { validateQuoteForm } from '../../lib/validators/quote-form';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  let payload: QuoteFormData;

  try {
    payload = (await request.json()) as QuoteFormData;
  } catch {
    return json({ success: false, message: 'Solicitud inválida.' }, 400);
  }

  const errors = validateQuoteForm(payload);
  if (errors.length > 0) {
    return json({ success: false, message: errors[0].message }, 422);
  }

  // Adapter point: connect CRM, email service, or webhook here.
  console.info('[lead]', {
    fullName: payload.fullName,
    email: payload.email,
    phone: payload.phone,
    company: payload.company ?? '',
    model: payload.model,
    receivedAt: new Date().toISOString(),
  });

  return json(
    {
      success: true,
      message: '¡Gracias! Un asesor Maserati se pondrá en contacto contigo pronto.',
    },
    201,
  );
};

function json(body: LeadSubmissionResult, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
