import { describe, it, expect } from 'vitest';
import { creneau, maintenant } from './creneau';

// 2026-11-23 est un lundi.
const d = (jour: number, h: number, m = 0) => new Date(2026, 10, 23 + jour, h, m);
describe('créneau depuis l’horloge du visiteur', () => {
  it('lundi 8 h : journée', () => expect(creneau(d(0, 8))).toBe('jour'));
  it('vendredi 18 h 59 : journée', () => expect(creneau(d(4, 18, 59))).toBe('jour'));
  it('vendredi 19 h : soir', () => expect(creneau(d(4, 19))).toBe('hors'));
  it('mardi 7 h 59 : nuit', () => expect(creneau(d(1, 7, 59))).toBe('hors'));
  it('samedi 11 h : week-end', () => expect(creneau(d(5, 11))).toBe('hors'));
  it('dimanche 22 h : week-end, et libellé', () => { expect(creneau(d(-1, 22))).toBe('hors'); expect(maintenant(d(-1, 22), 'fr')).toBe('dimanche 22 h'); });
});
