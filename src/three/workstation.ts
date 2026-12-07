import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { COLORS, blobShadowTexture, mesh, std } from "./materials";
import { ScreenTexture, type Fonts } from "./screen";

/**
 * Il MacBook della prima schermata (Air 13" M4, Midnight) che scrive "ciao".
 *
 *   intro 0 → 1 : primo piano sullo schermo, poi la camera si allontana
 *                 fino a mettere il portatile nel riquadro libero della pagina
 *
 * Dopo l'intro la scena è ferma: si ridisegna solo se cambia qualcosa
 * (dimensioni della finestra, tema) o per il Konami code.
 * Unità: 1 = 10 cm. Il MacBook appoggia su y = 0.
 */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const remap = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type Pose = { pos: THREE.Vector3; target: THREE.Vector3; shift: number };
const pose = (px: number, py: number, pz: number, tx: number, ty: number, tz: number, shift: number): Pose => ({
    pos: new THREE.Vector3(px, py, pz),
    target: new THREE.Vector3(tx, ty, tz),
    shift,
});

export type WorkstationOptions = { fonts: Fonts; theme: "light" | "dark"; mobile: boolean };

export class Workstation {
    private renderer: THREE.WebGLRenderer;
    private scene = new THREE.Scene();
    private camera = new THREE.PerspectiveCamera(30, 1, 0.5, 90);
    private screen: ScreenTexture;
    private lid = new THREE.Group();
    private macbook = new THREE.Group();
    private blob: THREE.Mesh;
    private screenGlow: THREE.PointLight;
    private hemi: THREE.HemisphereLight;
    private sun: THREE.DirectionalLight;
    private hero = { cx: 0.5, cy: 0.66, w: 0.26, h: 0.4 };
    private envTex: THREE.Texture;

    private intro = 0;
    private width = 1;
    private height = 1;
    private raf = 0;
    private running = false;
    private t0 = performance.now();
    private elapsed = () => (performance.now() - this.t0) / 1000;
    private quackT = -10;
    private quackDur = 1;

    private readonly poses = {
        intro: pose(0, 2.55, 3.35, 0, 1.08, -1.39, 0),
        hero: pose(0, 3.6, 10.6, 0, 0.75, -0.3, 0.17),
    };

    constructor(canvas: HTMLCanvasElement, private opts: WorkstationOptions) {
        this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.mobile ? 1.6 : 2));
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.02;
        this.renderer.setClearColor(0x000000, 0);

        const pmrem = new THREE.PMREMGenerator(this.renderer);
        this.envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        pmrem.dispose();
        this.scene.environment = this.envTex;
        this.scene.environmentIntensity = 0.55;

        // luci: niente ombre vere, sotto il portatile basta quella morbida disegnata
        this.hemi = new THREE.HemisphereLight(0xffffff, 0xcfcfcf, 0.9);
        this.scene.add(this.hemi);
        this.sun = new THREE.DirectionalLight(0xffffff, 2.1);
        this.sun.position.set(-6, 14, 8);
        this.scene.add(this.sun);

        this.screen = new ScreenTexture(opts.fonts);
        this.screenGlow = new THREE.PointLight(0x9fb8ff, 0.6, 6, 2);
        this.screenGlow.position.set(0, 1.2, -0.4);
        this.scene.add(this.screenGlow);

        this.buildMacBook();
        this.blob = new THREE.Mesh(
            new THREE.PlaneGeometry(4.6, 3.4),
            new THREE.MeshBasicMaterial({ map: blobShadowTexture(), transparent: true, depthWrite: false }),
        );
        this.blob.rotation.x = -Math.PI / 2;
        this.blob.position.set(0, 0.002, 0.05);
        this.scene.add(this.blob);

        this.setTheme(opts.theme);
        this.apply();
    }

    // ------------------------------------------------------------------
    // MacBook Air 13" M4 — 30,4 × 21,5 × 1,13 cm
    // ------------------------------------------------------------------
    private buildMacBook() {
        const W = 3.04;
        const D = 2.15;
        const midnight = std(COLORS.midnight, 0.36, 0.82);
        const midnightMatte = std(COLORS.midnight, 0.48, 0.75);
        const keyMat = std(COLORS.keys, 0.62, 0.05);

        const base = mesh(new RoundedBoxGeometry(W, 0.07, D, 4, 0.03), midnight);
        base.position.y = 0.035;
        this.macbook.add(base);

        // tastiera: le righe come su quella vera (unità = 1 tasto)
        const u = 0.185;
        const rows: { z: number; depth: number; keys: number[] }[] = [
            { z: -0.79, depth: 0.085, keys: Array(13).fill(1.0).concat([1.0]) },
            { z: -0.62, depth: 0.155, keys: Array(13).fill(1).concat([1.5]) },
            { z: -0.435, depth: 0.155, keys: [1.5].concat(Array(13).fill(1)) },
            { z: -0.25, depth: 0.155, keys: [1.8].concat(Array(11).fill(1), [1.7]) },
            { z: -0.065, depth: 0.155, keys: [2.3].concat(Array(10).fill(1), [2.2]) },
            { z: 0.12, depth: 0.155, keys: [1, 1, 1, 1.25, 5, 1.25, 1, 1, 1, 1] },
        ];
        const keyGeo = new RoundedBoxGeometry(1, 1, 1, 2, 0.18);
        const total = rows.reduce((n, r) => n + r.keys.length, 0);
        const keys = new THREE.InstancedMesh(keyGeo, keyMat, total);
        keys.castShadow = false;
        keys.receiveShadow = true;
        const m = new THREE.Matrix4();
        let i = 0;
        for (const r of rows) {
            const rowW = r.keys.reduce((a, b) => a + b, 0) * u;
            let x = -rowW / 2;
            for (const k of r.keys) {
                const kw = k * u - 0.03;
                m.compose(new THREE.Vector3(x + (k * u) / 2, 0.076, r.z), new THREE.Quaternion(), new THREE.Vector3(kw, 0.014, r.depth));
                keys.setMatrixAt(i++, m);
                x += k * u;
            }
        }
        this.macbook.add(keys);

        // trackpad
        const pad = mesh(new RoundedBoxGeometry(1.24, 0.004, 0.76, 2, 0.002), std("#38414f", 0.3, 0.7), false, true);
        pad.position.set(0, 0.071, 0.63);
        this.macbook.add(pad);

        // cerniera
        const hinge = mesh(new THREE.CylinderGeometry(0.032, 0.032, 2.5, 20), std("#1b1f26", 0.4, 0.6));
        hinge.rotation.z = Math.PI / 2;
        hinge.position.set(0, 0.06, -1.06);
        this.macbook.add(hinge);

        // coperchio: ruota attorno al bordo posteriore della base
        const LH = 2.12;
        this.lid.position.set(0, 0.07, -1.075);
        const shell = mesh(new RoundedBoxGeometry(W, LH, 0.042, 4, 0.02), midnightMatte);
        shell.position.set(0, LH / 2, -0.021);
        this.lid.add(shell);
        const bezel = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.06, LH - 0.06), std("#050505", 0.25, 0.2));
        bezel.position.set(0, LH / 2, 0.0025);
        this.lid.add(bezel);
        const display = new THREE.Mesh(
            new THREE.PlaneGeometry(2.86, 1.86),
            new THREE.MeshBasicMaterial({ map: this.screen.texture, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
        );
        display.position.set(0, LH / 2 + 0.04, 0.007);
        this.lid.add(display);
        this.lid.rotation.x = -0.3; // un po' oltre la verticale
        this.macbook.add(this.lid);

        this.scene.add(this.macbook);
    }

    // ------------------------------------------------------------------
    // Aggiornamento
    // ------------------------------------------------------------------
    setSize(w: number, h: number) {
        this.width = Math.max(1, w);
        this.height = Math.max(1, h);
        this.renderer.setSize(this.width, this.height, false);
        this.camera.aspect = this.width / this.height;
        this.apply();
    }

    setIntro(t: number) {
        this.intro = clamp01(t);
        this.apply();
    }

    /** Riquadro del MacBook sullo schermo, in pixel CSS (serve ai controlli automatici). */
    macbookScreenBox() {
        const box = new THREE.Box3().setFromObject(this.macbook);
        const pts = [box.min.x, box.max.x].flatMap((x) =>
            [box.min.y, box.max.y].flatMap((y) => [box.min.z, box.max.z].map((z) => new THREE.Vector3(x, y, z).project(this.camera))),
        );
        const xs = pts.map((v) => ((v.x + 1) / 2) * this.width);
        const ys = pts.map((v) => ((1 - v.y) / 2) * this.height);
        return { left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) };
    }

    /** Il riquadro della pagina in cui deve stare il MacBook (frazioni della finestra). */
    setHeroFrame(frame: { cx: number; cy: number; w: number; h: number }) {
        this.hero = frame;
        this.apply();
    }

    /** Konami code: il MacBook fa un giro su se stesso. Chi chiama tiene acceso il disegno per la stessa durata. */
    quack(seconds: number) {
        this.quackT = this.elapsed();
        this.quackDur = seconds;
    }

    setTheme(theme: "light" | "dark") {
        const dark = theme === "dark";
        this.hemi.intensity = dark ? 0.45 : 0.9;
        this.hemi.groundColor.set(dark ? 0x1a1a1a : 0xcfcfcf);
        this.sun.intensity = dark ? 1.4 : 2.1;
        this.scene.environmentIntensity = dark ? 0.32 : 0.55;
        (this.blob.material as THREE.MeshBasicMaterial).opacity = dark ? 0.9 : 1;
        this.render();
    }

    /** Quanto allontanare la camera perché il MacBook stia bene in questa finestra. */
    private fit() {
        const aspect = this.width / this.height;
        const tanH = Math.tan(THREE.MathUtils.degToRad(15)); // metà del campo visivo verticale (30°)
        const dist = (p: Pose) => p.pos.distanceTo(p.target);
        // intro: lo schermo (2,86 di larghezza) riempie quasi tutta la finestra
        const dIntro = Math.max(dist(this.poses.intro), 2.86 / (0.92 * 2 * tanH * aspect), 1.86 / (0.82 * 2 * tanH));
        // hero: il MacBook sta dentro il riquadro libero lasciato dai testi (misurato nella pagina)
        const fw = Math.max(0.12, this.hero.w * 0.88);
        const fh = Math.max(0.12, this.hero.h * 0.86);
        const dHero = Math.max(3.04 / (fw * 2 * tanH * aspect), 2.45 / (fh * 2 * tanH));
        return { intro: dIntro / dist(this.poses.intro), hero: dHero / dist(this.poses.hero) };
    }

    private apply() {
        const { intro, hero } = this.poses;
        const k = this.fit();
        const t = easeInOut(remap(this.intro, 0.42, 1));
        const kk = k.intro + (k.hero - k.intro) * t;
        const target = intro.target.clone().lerp(hero.target, t);
        const dir = intro.pos.clone().lerp(hero.pos, t).sub(target).multiplyScalar(kk);
        this.camera.position.copy(target).add(dir);
        this.camera.lookAt(target);
        // spostamento dell'inquadratura: in primo piano al centro, poi verso il riquadro libero
        const shiftX = (this.hero.cx - 0.5) * t;
        const shiftY = intro.shift + (this.hero.cy - 0.5 - intro.shift) * t;
        this.camera.setViewOffset(this.width, this.height, -shiftX * this.width, -shiftY * this.height, this.width, this.height);
        this.camera.updateProjectionMatrix();

        this.screen.draw(remap(this.intro, 0.08, 0.4));
        if (!this.running) this.render();
    }

    private render() {
        this.renderer.render(this.scene, this.camera);
    }

    private tick = () => {
        if (!this.running) return;
        const q = this.elapsed() - this.quackT;
        this.macbook.rotation.y = q >= 0 && q < this.quackDur ? easeOutCubic(q / this.quackDur) * Math.PI * 2 : 0;
        this.render();
        this.raf = requestAnimationFrame(this.tick);
    };

    start() {
        if (this.running) return;
        this.running = true;
        this.raf = requestAnimationFrame(this.tick);
    }

    stop() {
        this.running = false;
        cancelAnimationFrame(this.raf);
        this.macbook.rotation.y = 0;
        this.render();
    }

    dispose() {
        this.running = false;
        cancelAnimationFrame(this.raf);
        this.scene.traverse((o) => {
            const m = o as THREE.Mesh;
            if (m.geometry) m.geometry.dispose();
            const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
            for (const mat of mats) {
                for (const v of Object.values(mat)) if (v instanceof THREE.Texture) v.dispose();
                mat.dispose();
            }
        });
        this.envTex.dispose();
        this.renderer.dispose();
    }
}
