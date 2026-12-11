const BRAND = "#124734";

type CodeEmail = {
  title: string;
  intro: string[];
  code: string;
  footnote: string[];
};

const paragraphs = (lines: string[]) => lines.map((line) => `<p>${line}</p>`).join("");

// One layout for transactional emails. Add more render functions here later.
export function renderCodeEmail({ title, intro, code, footnote }: CodeEmail) {
  const html = `
    <div style="max-width:560px;margin:0 auto;padding:32px 24px;font-family:Arial,sans-serif;color:#1a1a1a;">
      <h1 style="color:${BRAND};">${title}</h1>
      ${paragraphs(intro)}
      <p style="margin:24px 0;padding:16px 24px;background:#f3f6f4;border-radius:8px;font-size:32px;font-weight:700;letter-spacing:8px;text-align:center;color:${BRAND};">${code}</p>
      ${paragraphs(footnote)}
      <p style="margin-top:32px;">The Wikendia Team</p>
    </div>`;

  const text = [title, ...intro, `Your code: ${code}`, ...footnote].join("\n\n");
  return { html, text };
}