import { describe, it, expect } from 'vitest';
import { estimer, juger, arrondi, mentionsManquantes, INTERVENTIONS, publies, etapesSeuil, deplacement, supplementSoir, nbGuides } from './prix';
import { P } from './params';

describe('estimer : médiane des prix publiés, de jour, en province', () => {
  it('fuite : 100/150/100 → 100 ; 300/450/300 → 300 ; refus 450 + 10 % = 495', () => {
    const e = estimer('fuite');
    expect([e.bas, e.haut, e.alerte, e.nbSources]).toEqual([100, 300, 495, 3]);
  });
  it('WC bouchés : 100 → 200, refus 220', () => {
    const e = estimer('wc');
    expect([e.bas, e.haut, e.alerte]).toEqual([100, 200, 220]);
  });
  it('canalisation : 100 → 215 (médiane de 250 et 180), refus 275', () => {
    const e = estimer('canalisation');
    expect([e.bas, e.haut, e.alerte]).toEqual([100, 215, 275]);
  });
  it('plus d’eau chaude : 125 → 325, refus 385', () => {
    const e = estimer('eau_chaude');
    expect([e.bas, e.haut, e.alerte]).toEqual([125, 325, 385]);
  });
  it('recherche de fuite : 285 → 470, refus 595', () => {
    const e = estimer('recherche_fuite');
    expect([e.bas, e.haut, e.alerte]).toEqual([285, 470, 595]);
  });
  it('une seule source (groupe de sécurité) : sa fourchette, nbSources 1', () => {
    const e = estimer('groupe_securite');
    expect([e.bas, e.haut, e.alerte, e.nbSources]).toEqual([170, 250, 275, 1]);
  });
});

describe('heure et zone', () => {
  it('soir, nuit, week-end : courant ET refus +50 %', () => {
    const e = estimer('wc', 'hors');
    expect([e.bas, e.haut, e.alerte]).toEqual([150, 300, 330]);
  });
  it('Île-de-France : × 1,07', () => {
    const e = estimer('wc', 'jour', 'idf');
    expect([e.bas, e.haut]).toEqual([arrondi(100 * 1.07), arrondi(200 * 1.07)]);
    expect([e.bas, e.haut, e.alerte]).toEqual([105, 215, 240]);
  });
  it('toute intervention : bas ≤ haut < refus, multiples de 5, et le soir coûte plus', () => {
    for (const id of INTERVENTIONS) for (const z of ['idf', 'province'] as const) {
      const j = estimer(id, 'jour', z), h = estimer(id, 'hors', z);
      expect(j.bas).toBeLessThanOrEqual(j.haut);
      expect(j.haut).toBeLessThan(j.alerte);
      expect(h.haut).toBeLessThan(h.alerte);
      for (const v of [j.bas, j.haut, j.alerte, h.bas, h.haut, h.alerte]) expect(v % P.arrondi_eur).toBe(0);
      expect(h.haut).toBeGreaterThan(j.haut);
      expect(h.alerte).toBeGreaterThan(j.alerte);
      expect(estimer(id, 'jour', 'idf').haut).toBeGreaterThanOrEqual(estimer(id, 'jour', 'province').haut);
    }
  });
  it('chaque prix publié cite une source déclarée', () => {
    for (const id of INTERVENTIONS) for (const p of publies(id)) {
      expect(P.sources).toHaveProperty(p.src);
      expect(p.min).toBeLessThanOrEqual(p.max);
    }
  });
  it('intervention inconnue : erreur', () => {
    expect(() => estimer('porte' as never)).toThrow();
  });
});

describe('déplacement : une part du total, jamais ajoutée', () => {
  it('province 20–40 €, Île-de-France 30–50 €', () => {
    expect(deplacement('province')).toEqual({ min: 20, max: 40 });
    expect(deplacement('idf')).toEqual({ min: 30, max: 50 });
  });
  it('le déplacement maximal reste sous le bas de chaque fourchette (il en est une part)', () => {
    for (const id of INTERVENTIONS) for (const z of ['idf', 'province'] as const) expect(deplacement(z).max).toBeLessThan(estimer(id, 'jour', z).bas);
  });
});

describe('seuil étape par étape (page méthode) = seuil de l’outil', () => {
  it('pour chaque cas', () => {
    for (const id of INTERVENTIONS) for (const h of ['jour', 'hors'] as const) for (const z of ['idf', 'province'] as const) {
      expect(etapesSeuil(id, h, z).seuil, `${id} ${h} ${z}`).toBe(estimer(id, h, z).alerte);
    }
  });
  it('supplément du soir pour une fuite : (150+450)/2 − (100+300)/2 = 100 €', () => {
    expect(supplementSoir('fuite')).toBe(100);
  });
  it('sites de prix distincts : 3 (MesDépanneurs compté une fois)', () => {
    expect(nbGuides()).toBe(3);
  });
});

describe('juger : verdict aux bornes', () => {
  const e = estimer('wc');
  it.each([
    [99, 'bas'], [100, 'juste'], [200, 'juste'], [201, 'eleve'], [220, 'eleve'], [221, 'anormal'],
  ] as const)('%i € → %s', (prix, v) => expect(juger(prix, e)).toBe(v));
});

describe('devis', () => {
  it('rien de coché : toutes les mentions manquent ; tout coché : aucune', () => {
    expect(mentionsManquantes([])).toHaveLength(P.devis.mentions.length);
    expect(mentionsManquantes(P.devis.mentions.map((m) => m.id))).toEqual([]);
  });
});
