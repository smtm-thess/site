import type { APIRoute } from 'astro';
import { ogPng } from '../../../lib/og';

// Εικόνα κοινοποίησης του ψηφίσματος (/psifisma/geomeletitiki/)
export const GET: APIRoute = async () => {
  const png = await ogPng({
    kicker: 'ΚΟΙΝΟ ΨΗΦΙΣΜΑ ΣΩΜΑΤΕΙΩΝ',
    title: 'ΝΑ ΠΑΡΘΕΙ ΠΙΣΩ Η ΕΚΔΙΚΗΤΙΚΗ|ΑΠΟΛΥΣΗ ΑΠΕΡΓΟΥ|ΣΤΗ ΓΕΩΜΕΛΕΤΗΤΙΚΗ!',
    line: 'ΥΠΟΓΡΑΨΤΕ ΤΟ ΨΗΦΙΣΜΑ ΣΤΟ SMTM.GR',
  });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
