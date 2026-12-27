import type { NoteItem } from '../types/note';
import { NOTE_COLORS } from '../types/note.ts';
import { isWebUrl } from './sanitize.ts';

const image = (value: unknown) =>
  typeof value === 'string' && /^data:image\/(jpeg|png|webp|gif);base64,[a-z0-9+/]+=*$/i.test(value);
const date = (value: unknown) => typeof value === 'string' && Number.isFinite(Date.parse(value));

export function validateBackup(notes: NoteItem[]) {
  const ids = new Set<string>();
  for (const n of notes) {
    if (!n || typeof n.id !== 'string' || !n.id || ids.has(n.id) ||
        typeof n.title !== 'string' || typeof n.description !== 'string' ||
        typeof n.color !== 'string' || !Object.prototype.hasOwnProperty.call(NOTE_COLORS, n.color) ||
        !date(n.createdAt) || !date(n.updatedAt) || (n.reminderAt != null && !date(n.reminderAt)) ||
        (n.noteType != null && !['text', 'checklist'].includes(n.noteType)) ||
        (n.images != null && (!Array.isArray(n.images) || !n.images.every(image))) ||
        (n.imageDataUrl != null && !image(n.imageDataUrl)) ||
        (n.links != null && (!Array.isArray(n.links) || !n.links.every(url => typeof url === 'string' && isWebUrl(url)))) ||
        (n.checklist != null && (!Array.isArray(n.checklist) || !n.checklist.every(item =>
          item && typeof item.id === 'string' && typeof item.text === 'string' && typeof item.isCompleted === 'boolean')))) {
      throw new Error('Invalid backup note');
    }
    ids.add(n.id);
  }
}
