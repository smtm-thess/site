// Ένα κείμενο της ενότητας «Η δουλειά μας, τα κέρδη τους» στην κορυφή της
// αρχικής, ως και τη μέρα "until" (ώρα Θεσσαλονίκης). Μετά η αρχική γυρίζει
// μόνη της σε ό,τι έδειχνε πριν (src/lib/hero.ts). Για να μη φαίνεται τίποτα
// από εδώ: koryfi = null.
//
// titleLines: ο τίτλος σε γραμμές, η τελευταία με άλλο χρώμα. countTo: η μέρα
// της αντίστροφης μέτρησης. buttons: το πρώτο είναι το κύριο κουμπί.
export const koryfi: {
  until: string;
  countTo?: string;
  kicker: string;
  title: string;
  titleLines: string[];
  dateLine: string;
  dateRed?: string;
  facts: { label: string; text: string }[];
  buttons: { label: string; href: string }[];
} | null = {
  until: '2026-12-21',
  countTo: '2026-12-21',
  kicker: 'Η δουλειά μας, τα κέρδη τους',
  title: 'ΤΟ ΔΩΡΟ ΔΕΝ ΕΙΝΑΙ ΔΩΡΟ, ΕΙΝΑΙ ΜΙΣΘΟΣ',
  titleLines: ['ΤΟ ΔΩΡΟ', 'ΔΕΝ ΕΙΝΑΙ ΔΩΡΟ,', 'ΕΙΝΑΙ ΜΙΣΘΟΣ'],
  dateLine: 'ΠΛΗΡΩΝΕΤΑΙ ΩΣ ΤΗ ΔΕΥΤΕΡΑ',
  dateRed: '21/12',
  facts: [
    { label: 'Πόσο', text: 'Ένας μισθός και 4,17% ακόμη για όποιον δουλεύει από τον Μάη. Για λιγότερο διάστημα, αναλογικά.' },
    { label: 'Πώς', text: 'Σε χρήμα, ολόκληρο, χωριστά από τον μισθό του μήνα.' },
    { label: 'Αν δεν πληρωθεί', text: 'Οργανωνόμαστε με το Σωματείο στον χώρο μας και το διεκδικούμε όλοι μαζί.' },
  ],
  buttons: [
    { label: 'Υπολόγισε το δώρο σου', href: '/douleia/doro/#dk-calc' },
    { label: 'Διάβασε όλο το κείμενο', href: '/douleia/doro/' },
  ],
};
