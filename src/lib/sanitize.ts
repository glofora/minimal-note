import DOMPurify from 'dompurify';

/**
 * Utility functions for Rich Text handling, sanitization, and backward compatibility
 */

/**
 * Checks whether a string contains HTML markup
 */
export function isHtml(str: string): boolean {
  if (!str) return false;
  return /<[a-z][\s\S]*>/i.test(str);
}

/**
 * Ensures a note description string is in valid HTML format.
 * If given plain text (from legacy notes), converts newlines to HTML paragraphs/breaks.
 */
export function formatDescriptionToHtml(description: string): string {
  if (!description) return '';
  if (isHtml(description)) {
    return sanitizeHtml(description);
  }
  return plainTextToHtml(description);
}

export function plainTextToHtml(description: string): string {
  description = description.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // Convert double newlines to paragraphs, single newlines to <br/>
  const paragraphs = description.split(/\n\s*\n/);
  return paragraphs
    .map((p) => `<p>${p.replace(/\n/g, '<br/>')}</p>`)
    .join('');
}

/**
 * Converts rich HTML content to clean, human-readable plain text
 * (Used for clipboard copy, OS share sheet, and search indexing)
 */
export function htmlToPlainText(html: string): string {
  if (!html) return '';
  if (!isHtml(html)) return html;

  // In browser environment, use DOM parser
  if (typeof document !== 'undefined') {
    const temp = document.createElement('div');
    temp.innerHTML = sanitizeHtml(html);
    return (temp.innerText || temp.textContent || '').trim();
  }

  // Fallback regex for non-DOM environments
  return html
    .replace(/<br\s*[\/]?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<\/li>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .trim();
}

export function isWebUrl(value: string): boolean {
  try {
    return /^https?:\/\//i.test(value) && Boolean(new URL(value).hostname);
  } catch {
    return false;
  }
}

export function sanitizeHtml(rawHtml: string): string {
  const fragment = DOMPurify.sanitize(rawHtml, {
    ALLOWED_TAGS: ['p', 'br', 'div', 'span', 'b', 'strong', 'i', 'em', 'u', 'strike', 's', 'ol', 'ul', 'li', 'a'],
    ALLOWED_ATTR: ['href'],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
    RETURN_DOM_FRAGMENT: true,
  });
  if (!fragment) return '';
  fragment.querySelectorAll('a').forEach((link) => {
    if (!isWebUrl(link.getAttribute('href') || '')) link.removeAttribute('href');
    else {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
  });
  const container = document.createElement('div');
  container.append(fragment);
  return container.innerHTML;
}
