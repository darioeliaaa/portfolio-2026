import * as THREE from "three";

/** Colori e materiali del MacBook. Unità: 1 = 10 cm. */
export const COLORS = {
    midnight: "#2f3744", // MacBook Air M4, finitura Midnight
    keys: "#0c0d10",
};

export const std = (color: string, roughness = 0.6, metalness = 0, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });

/** Mesh che proietta e riceve ombre. */
export function mesh(geometry: THREE.BufferGeometry, material: THREE.Material | THREE.Material[], cast = true, receive = true) {
    const m = new THREE.Mesh(geometry, material);
    m.castShadow = cast;
    m.receiveShadow = receive;
    return m;
}

/** Texture disegnata su un canvas 2D. */
export function canvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d")!;
    draw(ctx, w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
}

/** Ombra morbida a disco sotto il MacBook. */
export function blobShadowTexture() {
    return canvasTexture(256, 256, (ctx, w, h) => {
        const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
        g.addColorStop(0, "rgba(0,0,0,0.42)");
        g.addColorStop(0.55, "rgba(0,0,0,0.16)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
    });
}
