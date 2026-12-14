/**
 * I pezzi di codice mostrati nelle pagine progetto, copiati dai repository veri.
 * Solo file scritti da me; i tagli sono segnati con "// …".
 */

export const OHIMA_PIZZA = `export function drawPizza(description: string, seed: number, variant: 'menu' | 'logo' = 'menu'): PizzaDrawing {
  const rnd = rng(seed * 9301 + 49297);
  const text = norm(description);
  const items = text.split(',').map((s) => s.trim()).filter(Boolean);

  // …
  // la mozzarella va sotto a tutto il resto
  const hasMozza = items.some((s) => /mozz|fior di latte|bufala/.test(s));
  if (hasMozza) {
    const n = whiteBase ? 6 : 8;
    for (let k = 0; k < n; k++) {
      const [x, y] = place(taken, rnd, 62);
      push('cheese', [{ d: blob(x, y, whiteBase ? 8 : 10 + rnd() * 4, rnd, 0.4, 7), fill: whiteBase ? '#f2d8a2' : '#fff7e8' }]);
    }
  }

  const toppings: Topping[] = [];
  for (const item of items) {
    for (const t of TOPPINGS) {
      if (t.test.test(item) && !toppings.includes(t)) toppings.push(t);
    }
  }
  const nTop = toppings.filter((t) => t.layer === 'top' && !t.count).length || 1;

  const order: PizzaLayer[] = ['cheese', 'top', 'herb'];
  for (const layer of order) {
    for (const t of toppings.filter((x) => x.layer === layer)) {
      const n = t.count ?? Math.max(4, Math.min(8, Math.round(16 / nTop)));
      const local: Pt[] = layer === 'herb' ? [] : taken;
      for (let k = 0; k < n; k++) {
        const [x, y] = place(local, rnd, t.spread ?? R_TOP);
        push(layer, t.make(x, y, rnd));
      }
    }
  }

  return { base, baseFill, baseStroke, crust: '#eaae5f', char, pieces, count: i };
}`;

export const WAVELY_EQ = `public void impostaBanda(int i, double guadagno) {
    if (i < 0 || i >= eq.length) return;
    eq[i] = Math.max(-12, Math.min(12, guadagno));
    applicaEq();
}

private void applicaEq() {
    if (mp == null) return;
    AudioEqualizer ae = mp.getAudioEqualizer();
    if (ae == null) return;
    ae.setEnabled(true);
    List<EqualizerBand> bande = ae.getBands();
    for (int i = 0; i < Math.min(bande.size(), eq.length); i++) bande.get(i).setGain(eq[i]);
}`;

export const BULLONE_STRATEGY = `public interface ValuationStrategy {
    double calcolaValore(Articolo articolo);
}

public class DiscountedValuation implements ValuationStrategy {

    private static final double SCONTO_ANNUO = 0.10; // 10% di svalutazione all'anno
    private static final double MAX_SVALUTAZIONE = 0.70; // Non svalutare oltre il 70%

    @Override
    public double calcolaValore(Articolo articolo) {
        if (articolo == null) return 0.0;

        double valoreBase = articolo.getPrezzoTotale() * articolo.getQuantitaDisponibile();

        LocalDate dataInserimento = articolo.getDataInserimento();
        LocalDate oggi = LocalDate.now();

        int anniTrascorsi = Period.between(dataInserimento, oggi).getYears();

        if (anniTrascorsi > 0) {
            double percentualeSconto = anniTrascorsi * SCONTO_ANNUO;

            if (percentualeSconto > MAX_SVALUTAZIONE) {
                percentualeSconto = MAX_SVALUTAZIONE;
            }

            return valoreBase * (1.0 - percentualeSconto);
        }

        return valoreBase;
    }
}`;

export const MONEYMIND_CACHE = `@Component
public class NewsCacheScheduler {

  // Svuota la cache ogni 30 minuti (1.800.000 ms)
  @CacheEvict(value = "market-news", allEntries = true)
  @Scheduled(fixedRate = 1800000)
  public void clearNewsCache() {
    System.out.println("Cache notizie svuotata. Al prossimo refresh verranno scaricate nuove news.");
  }
}`;

export const OTTONE_GEOMETRY = `export function jointsFrom(geo: FrameGeometry): FrameJoints {
  const bottomBracket: Point2 = { x: 0, y: 0 };

  // Il mozzo posteriore sta sopra il movimento centrale di bbDrop, e
  // indietro di quanto resta del carro una volta tolto quel dislivello.
  const rearHorizontal = Math.sqrt(
    Math.max(geo.chainstay ** 2 - geo.bbDrop ** 2, 1),
  );
  const rearAxle: Point2 = { x: -rearHorizontal, y: geo.bbDrop };

  const seatTubeTop: Point2 = {
    x: -geo.seatTube * Math.cos(deg(geo.seatAngle)),
    y: geo.seatTube * Math.sin(deg(geo.seatAngle)),
  };

  // Stack e reach sono definiti proprio come la posizione della sommità
  // del tubo sterzo rispetto al movimento centrale.
  const headTubeTop: Point2 = { x: geo.reach, y: geo.stack };
  const headTubeBottom: Point2 = {
    x: headTubeTop.x + geo.headTube * Math.cos(deg(geo.headAngle)),
    y: headTubeTop.y - geo.headTube * Math.sin(deg(geo.headAngle)),
  };

  // La forcella scende lungo l'asse di sterzo e poi si sposta in avanti
  // dell'avancorsa, perpendicolarmente all'asse.
  const frontAxle: Point2 = {
  // …
}`;

export const PICCANTOMANE_GAUGE = `const MAX_LOG = Math.log10(2_200_000); // poco sopra il Carolina Reaper puro
const MIN_LOG = Math.log10(1_000); // sotto la Diamante '68

export class HeatGauge {
  readonly shu = input.required<number>();

  private readonly fraction = computed(() => {
    const log = Math.log10(Math.max(this.shu(), 1000));
    return Math.min(1, Math.max(0, (log - MIN_LOG) / (MAX_LOG - MIN_LOG)));
  });

  /** L'ago copre un semicerchio, da 180° (sinistra) a 0° (destra). */
  readonly needleAngle = computed(() => 180 - this.fraction() * 180);
  // …
}`;

export const SIDERO_SEO = `apply(seo: PageSeo): void {
  const locale: Locale = this.locales.locale();

  this.locales.page.set({ id: seo.page, param: seo.param });

  const title = seo.title[locale];
  const description = seo.description[locale];
  const canonical = SITE_URL + pathFor(seo.page, locale, seo.param);

  this.title.setTitle(title);
  this.meta.updateTag({ name: 'description', content: description });
  this.doc.documentElement.lang = locale;

  this.meta.updateTag({ property: 'og:title', content: title });
  this.meta.updateTag({ property: 'og:description', content: description });
  this.meta.updateTag({ property: 'og:url', content: canonical });
  this.meta.updateTag({ property: 'og:locale', content: locale === 'it' ? 'it_IT' : 'en_GB' });

  this.link('canonical', canonical);
  for (const alt of LOCALES) {
    this.link('alternate', SITE_URL + pathFor(seo.page, alt, seo.param), alt);
  }
  this.link('alternate', SITE_URL + pathFor(seo.page, 'it', seo.param), 'x-default');
}`;

export const PELAGGI_PREFILL = `// I bottoni "Ordina" e "Prenota" del sito arrivano qui con la richiesta già scelta
inject(ActivatedRoute).queryParamMap.pipe(takeUntilDestroyed()).subscribe((q) => {
  const richiesta = q.get('richiesta');
  const formato = q.get('formato');
  if (this.richieste.some((x) => x.id === richiesta)) this.form.controls.richiesta.setValue(richiesta as Richiesta);
  if (this.formati.some((f) => f.id === formato)) this.form.controls.formato.setValue(formato!);
});`;

export const TREDICI_FILTER = `selected = signal<Sheet>('tutti');

isHidden(item: FlashItem): boolean {
  const sheet = this.selected();
  return sheet !== 'tutti' && item.sheet !== sheet;
}`;

export const NOTTE_COUNTDOWN = `constructor() {
  // Calcolo immediato: gira anche in SSR (solo Date, niente DOM), così
  // il markup renderizzato dal server mostra già i numeri veri invece
  // di "00:00:00:00" per la frazione di secondo prima dell'idratazione.
  this.tick();
  // L'intervallo che tiene il countdown vivo parte solo nel browser.
  afterNextRender(() => this.start());
}

private tick(): void {
  const target = new Date(this.targetDate()).getTime();
  const pad = (n: number) => String(n).padStart(2, '0');
  const diff = target - Date.now();

  if (diff <= 0) {
    this.isOver.set(true);
    return;
  }
  this.days.set(pad(Math.floor(diff / 86400000)));
  this.hours.set(pad(Math.floor((diff % 86400000) / 3600000)));
  this.minutes.set(pad(Math.floor((diff % 3600000) / 60000)));
  this.seconds.set(pad(Math.floor((diff % 60000) / 1000)));
}`;

export const PORTFOLIO_SKILLS = `function projectsFor(skill: SkillNames): Project[] {
    const names = [norm(SKILLS[skill].label), ...(ALIASES[skill] ?? [])];
    const extra = new Set(EXTRA[skill] ?? []);
    return SORTED_PROJECTS.filter((p) => {
        if (extra.has(p.id)) return true;
        if ((skill === SkillNames.GITHUB || skill === SkillNames.GIT) && p.github) return true;
        return [...p.skills.frontend, ...p.skills.backend].some((s) => names.includes(norm(s)));
    });
}`;
