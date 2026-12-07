import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Κάθε κείμενο του Σωματείου είναι ένα αρχείο .md στο src/content/anakoinoseis/,
// με όνομα ΕΕΕΕ-ΜΜ-ΗΗ-λέξεις-με-παύλες.md. Το όνομα γίνεται και η διεύθυνση.
const anakoinoseis = defineCollection({
  loader: glob({ base: './src/content/anakoinoseis', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    sub: z.array(z.string()).default([]),
    date: z.coerce.date(),
    kind: z.string().default('Ανακοίνωση'),
    cat: z.enum(['anak', 'apof', 'dt', 'drasi']).default('anak'),
    summary: z.string().optional(),
    pdf: z.string().optional(),
    event: z
      .object({ label: z.string(), when: z.string(), where: z.string() })
      .optional(),
    // Βίντεο του κειμένου: αρχεία στο public/video/
    video: z
      .object({ src: z.string(), poster: z.string(), length: z.string().optional() })
      .optional(),
    og: z.object({ title: z.string().optional(), line: z.string().optional() }).optional(),
    // Φωτογραφίες (π.χ. ρεπορτάζ από απεργία): αρχεία στο foto/<όνομα κειμένου>/,
    // περασμένα πρώτα από το tools/foto.py. Η πρώτη μπαίνει και στην αρχική.
    photos: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    // Ποια φωτογραφία μπαίνει στην κορυφή της αρχικής (από 0). Χρήσιμο όταν η πρώτη
    // είναι γραφικό με γράμματα (εξώφυλλο), που κόβεται άσχημα στο πλαίσιο της αρχικής.
    homePhoto: z.number().int().min(0).default(0),
    // Εικόνα για όταν μοιράζεται ο σύνδεσμος (Viber, Facebook), 1200×630. Αν λείπει,
    // κόβεται η πρώτη φωτογραφία.
    share: image().optional(),
    // Παλιά κείμενα που μένουν στο παλιό site: η λίστα δείχνει εκεί
    external: z.string().url().optional(),
    // false: το κείμενο φεύγει από την κορυφή της αρχικής πριν περάσουν οι 30 μέρες
    // (μένει κανονικά στις ανακοινώσεις) και η αρχική γυρίζει στο μπλοκ της Σύμβασης
    hero: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

// Η ενότητα για τη δουλειά μας (src/content/douleia/): πρώτα ο μηχανισμός της
// εκμετάλλευσης, η «νόμιμη κλοπή», και μετά όσα κάνει η εργοδοσία πέρα από αυτόν.
// Κάθε κείμενο έχει έναν αριθμό που φαίνεται μεγάλος στην κορυφή του.
const douleia = defineCollection({
  loader: glob({ base: './src/content/douleia', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    // σύντομος τίτλος για τις κάρτες και τη λίστα της ενότητας
    short: z.string(),
    // το ζήτημα του οδηγού με τα λόγια του συναδέλφου (π.χ. «Μισθός και δώρα»)
    issue: z.string().optional(),
    // σειρά μέσα στην ενότητα: 0 = ο μηχανισμός, μετά τα υπόλοιπα
    order: z.number(),
    sub: z.array(z.string()).default([]),
    // ο μεγάλος αριθμός και τι σημαίνει, σε μία πρόταση
    number: z.object({ value: z.string(), label: z.string() }),
    summary: z.string(),
    // πότε ελέγχθηκαν τελευταία τα στοιχεία
    updated: z.coerce.date(),
    sources: z.array(z.object({ label: z.string(), url: z.string().url().optional() })).default([]),
    // η εικόνα κοινοποίησης: τίτλος (με | για αλλαγή γραμμής) και η γραμμή από κάτω
    og: z.object({ title: z.string().optional(), line: z.string().optional() }).optional(),
    // κείμενα του Σωματείου που πατάνε σε αυτό (π.χ. η ανακοίνωση για μια απόλυση):
    // μπαίνουν σε κάρτα αμέσως μετά το κείμενο
    related: z
      .array(z.object({ href: z.string(), kicker: z.string(), title: z.string(), line: z.string().optional() }))
      .default([]),
    // true: φαίνεται στην ενότητα ως «έρχεται», χωρίς δική του σελίδα
    soon: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { anakoinoseis, douleia };
