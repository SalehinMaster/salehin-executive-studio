export const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() || "";

export const hasCalendlyConfig = Boolean(calendlyUrl);
