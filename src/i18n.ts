// Two languages. English lives at the root, Greek under /el/.
export type Lang = 'en' | 'el';
export const langs: Lang[] = ['en', 'el'];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
// A link to a page in the given language.
export const link = (lang: Lang, path = '/') => base + (lang === 'el' ? '/el' : '') + path;

// The same page in the other language, from the current address.
export const otherLang = (lang: Lang): Lang => (lang === 'el' ? 'en' : 'el');
export function samePage(pathname: string, to: Lang) {
  let rest = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  rest = rest.replace(/^\/el(?=\/|$)/, '') || '/';
  if (/^\/404(\/|\.html)?$/.test(rest)) rest = '/';
  return link(to, rest);
}

const months = ['Ιανουαρίου', 'Φεβρουαρίου', 'Μαρτίου', 'Απριλίου', 'Μαΐου', 'Ιουνίου', 'Ιουλίου', 'Αυγούστου', 'Σεπτεμβρίου', 'Οκτωβρίου', 'Νοεμβρίου', 'Δεκεμβρίου'];
const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const formatDate = (d: Date, lang: Lang = 'en') =>
  lang === 'el'
    ? `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`
    : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
// "21 December 2026" written in the data files, shown in Greek.
export const dateText = (text: string, lang: Lang) =>
  lang === 'el' ? monthsEn.reduce((s, m, i) => s.replace(m, months[i]), text) : text;

export const ui = {
  en: {
    description: 'A security portfolio: help for when something goes wrong, a certification roadmap, and notes from lab machines.',
    tagline: 'security portfolio',
    skip: 'Skip to content',
    nav: 'Main',
    certs: 'Certs',
    about: 'About',
    switchTo: 'Ελληνικά',
    switchLabel: 'Διαβάστε τη σελίδα στα ελληνικά',
    footer: 'Defend by day. Break it, legally, by night.',
    scene: 'The window. It changes between day and night by itself; click to change it now',
    sections: {
      guides: { title: 'Guides', blurb: 'Step-by-step help for real incidents, from a locked account to a suspicious login.' },
      learn: { title: 'Learn', blurb: 'Plain-language foundations for people starting from zero.' },
      labs: { title: 'Labs', blurb: 'Write-ups of retired lab machines: how the attack works, and what would have stopped it.' },
      blog: { title: 'Blog', blurb: 'Notes, opinions and things learned along the way.' },
      work: { title: 'Work', blurb: 'Projects, tools and research of my own.' },
    },
    eyebrowDay: 'Day · blue team',
    eyebrowNight: 'Night · red team',
    side: { day: 'day', night: 'night' },
    level: { beginner: 'beginner', intermediate: 'intermediate', advanced: 'advanced' },
    empty: 'Nothing here yet. Soon.',
    open: 'Open',
    labsNotice: "For learning, in environments built for it. Everything here was done on a retired lab machine. Never try these techniques on systems you don't own or have written permission to test.",
    lockedOut: 'Locked out of an account? Start here →',
    mitm: 'Man in the middle, explained in seven steps →',
    phish: 'Phish or real? Ten messages to practise on →',
  },
  el: {
    description: 'Πορτφόλιο ασφάλειας: βοήθεια όταν κάτι πάει στραβά, οδικός χάρτης πιστοποιήσεων και σημειώσεις από labs.',
    tagline: 'πορτφόλιο ασφάλειας',
    skip: 'Μετάβαση στο περιεχόμενο',
    nav: 'Κύριο μενού',
    certs: 'Πιστοποιήσεις',
    about: 'Σχετικά',
    switchTo: 'English',
    switchLabel: 'Read this page in English',
    footer: 'Άμυνα τη μέρα. Επίθεση, νόμιμα, τη νύχτα.',
    scene: 'Το παράθυρο. Αλλάζει μόνο του από μέρα σε νύχτα· πατήστε για να αλλάξει τώρα',
    sections: {
      guides: { title: 'Οδηγοί', blurb: 'Βοήθεια βήμα προς βήμα για πραγματικά περιστατικά, από έναν κλειδωμένο λογαριασμό μέχρι μια ύποπτη σύνδεση.' },
      learn: { title: 'Μάθηση', blurb: 'Οι βάσεις σε απλή γλώσσα, για όσους ξεκινούν από το μηδέν.' },
      labs: { title: 'Labs', blurb: 'Write-ups αποσυρμένων μηχανημάτων: πώς λειτουργεί η επίθεση και τι θα την είχε σταματήσει.' },
      blog: { title: 'Blog', blurb: 'Σημειώσεις, απόψεις και όσα μαθαίνω στην πορεία.' },
      work: { title: 'Δουλειά', blurb: 'Δικά μου έργα, εργαλεία και έρευνα.' },
    },
    eyebrowDay: 'Ημέρα · blue team',
    eyebrowNight: 'Νύχτα · red team',
    side: { day: 'ημέρα', night: 'νύχτα' },
    level: { beginner: 'αρχάριοι', intermediate: 'μεσαίο επίπεδο', advanced: 'προχωρημένοι' },
    empty: 'Τίποτα εδώ ακόμη. Σύντομα.',
    open: 'Άνοιγμα',
    labsNotice: 'Για εκμάθηση, σε περιβάλλοντα φτιαγμένα γι’ αυτό. Όλα εδώ έγιναν σε αποσυρμένο μηχάνημα lab. Μη δοκιμάζετε ποτέ αυτές τις τεχνικές σε συστήματα που δεν είναι δικά σας ή για τα οποία δεν έχετε γραπτή άδεια.',
    lockedOut: 'Κλειδωθήκατε έξω από λογαριασμό; Ξεκινήστε εδώ →',
    mitm: 'Man in the middle, εξήγηση σε επτά βήματα →',
    phish: 'Phishing ή αληθινό; Δέκα μηνύματα για εξάσκηση →',
  },
};
