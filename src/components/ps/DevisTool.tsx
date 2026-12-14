/**
 * Contrôle d'un devis de plombier : les mentions qu'exige l'arrêté du 24 janvier 2017 (fiche DGCCRF, INC),
 * cochées par le lecteur → mentions manquantes, et ce que dit le texte sur le paiement immédiat.
 */
import { useEffect, useState } from 'react';
import { Shell, Head, Rows, Note } from '../calc/kit';
import Toggle from '../ui/Toggle';
import { mentionsManquantes, MENTIONS } from '../../lib/engine/prix';
import { P } from '../../lib/engine/params';
import { readParams, updateURL } from '../../lib/url-state';

type L = 'fr' | 'en';
const T = <A,>(l: L, fr: A, en: A) => (l === 'en' ? en : fr);

export default function DevisTool({ lang: l, id = 'devis', methodHref }: { lang: L; id?: string; methodHref?: string }) {
  const [coches, setCoches] = useState<string[]>([]);
  const [ecrit, setEcrit] = useState<boolean | null>(null);
  useEffect(() => {
    const sp = readParams(window.location.search);
    const m = sp.get('m'); if (m !== null) setCoches(m.split('.').filter((x) => (MENTIONS as string[]).includes(x)));
    const e = sp.get('e'); if (e === '0' || e === '1') setEcrit(e === '1');
  }, []);
  useEffect(() => { updateURL({ m: coches.join('.'), e: ecrit === null ? undefined : ecrit ? 1 : 0 }); }, [coches, ecrit]);
  const manque = mentionsManquantes(coches);
  const COMPTEES = MENTIONS.length;
  const bascule = (m: string) => setCoches((c) => (c.includes(m) ? c.filter((x) => x !== m) : [...c, m]));
  const lab = (m: string) => P.devis.mentions.find((x) => x.id === m)![l];

  const form = (
    <>
      <Toggle id={`${id}-e`} label={T(l, 'Il vous a donné un devis écrit ?', 'Did they give you a written quote?')} value={ecrit === null ? '' : ecrit ? '1' : '0'} onChange={(v) => setEcrit(v === '1')}
        options={[{ value: '1', label: T(l, 'Oui', 'Yes') }, { value: '0', label: T(l, 'Non', 'No') }]} className="mb-4" />
      {ecrit !== false && <fieldset>
        <legend className="mb-2 block text-sm font-medium text-navy-700">{T(l, 'Quand il vous tend le devis, avant qu’il commence : cochez ce que vous voyez écrit.', 'When they hand you the quote, before work starts: tick what you see written.')}</legend>
        <div className="space-y-2">
          {MENTIONS.map((m) => (
            <label key={m} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-navy-300 bg-white px-3 py-2 text-sm text-navy-900">
              <input type="checkbox" checked={coches.includes(m)} onChange={() => bascule(m)} className="h-5 w-5 shrink-0 accent-accent-600" disabled={ecrit === false} />
              <span>{lab(m)}</span>
            </label>
          ))}
        </div>
        <p className="mt-3 text-base font-semibold text-navy-900">{T(l, 'Il manque le prix total ? Ne signez pas.', 'Total price missing? Do not sign.')}</p>
      </fieldset>}
    </>
  );
  const n = COMPTEES - manque.length;
  const ok = ecrit !== false && manque.length === 0;
  const head = ecrit === false
    ? T(l, 'Pas de devis écrit ? Ne le laissez pas commencer.', 'No written quote? Do not let them start.')
    : ok ? T(l, 'Devis complet : vous pouvez le laisser commencer.', 'Complete quote: you can let them start.')
      : T(l, `${n} sur ${COMPTEES} vérifié${n > 1 ? 's' : ''}`, `${n} of ${COMPTEES} checked`);
  // La liste des manques n'apparaît qu'après la première case cochée : à l'ouverture, « Manque » ×7 effrayait.
  const rows: Array<[string, string]> = ecrit !== false && n > 0 ? manque.map((m) => [T(l, 'Manque', 'Missing'), lab(m)]) : [];
  const result = (
    <>
      <Head label={T(l, 'Votre devis', 'Your quote')} value={head} sub={ecrit !== false && n === 0 ? T(l, 'Cochez au fur et à mesure.', 'Tick as you go.') : undefined} />
      {ecrit === false && <p className="mt-2 text-base text-navy-900" data-devis-non>{T(l, 'Dites-lui : « Écrivez-moi le prix total sur un devis avant de commencer. » Il refuse ? Ne le laissez pas commencer et appelez quelqu’un d’autre.', 'Tell them: “Write me the total price on a quote before you start.” They refuse? Do not let them start and call someone else.')}</p>}
      <Rows rows={rows} />
      <Note>{T(l,
        `Depuis le 1er avril 2017, le devis est dû avant tout dépannage de plomberie, quel que soit le montant. En urgence, vous payez à la fin, le jour même : c’est normal, mais seulement ce qui était écrit sur le devis. Par carte ou chèque, jamais en liquide.`,
        `Since 1 April 2017 a quote is due before any plumbing call-out in France, whatever the amount. In an emergency, you pay at the end, the same day: that is normal, but only what was written on the quote. By card or cheque, never in cash.`)}</Note>
      {methodHref && <p className="mt-3 text-sm"><a href={methodHref} className="font-medium text-accent-700 underline">{T(l, 'Les textes appliqués', 'The rules applied')}</a></p>}
    </>
  );
  return <Shell id={id} form={form} result={result} rappel={false} />;
}
