type EmailTemplate = {
  title: string;
  intro: string[];
  ctaLabel: string;
  ctaUrl: string;
  footnote: string[];
};

// One layout for every transactional email (reset, verification, welcome...).
export function renderActionEmail({ title, intro, ctaLabel, ctaUrl, footnote }: EmailTemplate) {
  const html = `
    <div style="max-width:560px;margin:0 auto;padding:32px 24px;font-family:Arial,sans-serif;color:#1a1a1a;">
      <h1 style="color:#124734;">${title}</h1>
      ${intro.map((line) => `<p>${line}</p>`).join("")}
      <a href="${ctaUrl}" style="display:inline-block;padding:14px 24px;background:#124734;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:600;">${ctaLabel}</a>
      ${footnote.map((line) => `<p style="margin-top:24px;">${line}</p>`).join("")}
      <p style="margin-top:32px;">The Wikendia Team</p>
    </div>`;

  const text = [title, ...intro, `${ctaLabel}: ${ctaUrl}`, ...footnote].join("\n\n");

  return { html, text };
}