import * as THREE from "three";

export type Fonts = { serif: string; mono: string; sans: string };

/** Lo schermo del MacBook: sfondo, barra dei menu e "ciao" scritto a mano. */
export class ScreenTexture {
    readonly texture: THREE.CanvasTexture;
    private readonly ctx: CanvasRenderingContext2D;
    private readonly w = 1600;
    private readonly h = 1040;
    private last = "";

    constructor(private fonts: Fonts) {
        const c = document.createElement("canvas");
        c.width = this.w;
        c.height = this.h;
        this.ctx = c.getContext("2d")!;
        this.texture = new THREE.CanvasTexture(c);
        this.texture.colorSpace = THREE.SRGBColorSpace;
        this.texture.anisotropy = 8;
        this.draw(0);
    }

    /** Ridisegna solo se qualcosa è cambiato. */
    draw(reveal: number) {
        const key = reveal.toFixed(3);
        if (key === this.last) return;
        this.last = key;
        const { ctx, w } = this;
        this.wallpaper();
        this.ciao(reveal);
        this.menuBar();
        // notch della fotocamera
        ctx.fillStyle = "#000";
        roundRect(ctx, w / 2 - 92, -20, 184, 56, 16);
        ctx.fill();
        this.texture.needsUpdate = true;
    }

    private wallpaper() {
        const { ctx, w, h } = this;
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, "#1b2433");
        g.addColorStop(0.55, "#2d3a52");
        g.addColorStop(1, "#4b5a74");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // onde morbide sullo sfondo
        ctx.globalAlpha = 0.18;
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(0, h * (0.55 + i * 0.1));
            ctx.bezierCurveTo(w * 0.3, h * (0.35 + i * 0.12), w * 0.65, h * (0.85 + i * 0.05), w, h * (0.5 + i * 0.1));
            ctx.lineTo(w, h);
            ctx.lineTo(0, h);
            ctx.closePath();
            ctx.fillStyle = i % 2 ? "#8fa3c4" : "#c4d0e3";
            ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    private menuBar() {
        const { ctx, w } = this;
        ctx.fillStyle = "rgba(10, 14, 22, 0.55)";
        ctx.fillRect(0, 0, w, 40);
        ctx.fillStyle = "rgba(255,255,255,0.9)";
        ctx.font = `600 22px ${this.fonts.sans}`;
        ctx.textBaseline = "middle";
        ctx.fillText("Code", 40, 21);
        ctx.font = `400 22px ${this.fonts.sans}`;
        ["File", "Modifica", "Vista", "Terminale"].forEach((t, i) => ctx.fillText(t, 120 + i * 110, 21));
        ctx.textAlign = "right";
        ctx.fillText("Calabria · 09:41", w - 40, 21);
        ctx.textAlign = "left";
    }

    /** "ciao" scritto a mano, che compare da sinistra a destra. */
    private ciao(reveal: number) {
        const { ctx, w, h } = this;
        ctx.save();
        ctx.fillStyle = "#f4f1ea";
        roundRect(ctx, w * 0.17, h * 0.2, w * 0.66, h * 0.62, 26);
        ctx.fill();
        ctx.beginPath();
        ctx.rect(w * 0.17, h * 0.2, w * 0.66 * Math.min(1, Math.max(0, reveal)), h * 0.62);
        ctx.clip();
        ctx.fillStyle = "#141414";
        ctx.font = `italic 400 300px ${this.fonts.serif}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("ciao", w / 2, h * 0.5);
        ctx.restore();
        // piccolo segno di firma sotto
        ctx.fillStyle = "rgba(20,20,20,0.45)";
        ctx.font = `400 26px ${this.fonts.mono}`;
        ctx.textAlign = "center";
        if (reveal > 0.98) ctx.fillText("— dario.elia", w / 2, h * 0.74);
        ctx.textAlign = "left";
    }
}

export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}
