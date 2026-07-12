import { BLACK, WHITE } from "./constants";
import {
  CACTUS_SILHOUETTE,
  CACTUS_OUTLINE,
  CACTUS_SCALE,
  PLAYER_W,
  PLAYER_H,
  TREX_SILHOUETTE,
  TREX_OUTLINE,
  TREX_SCALE,
  TREX_W,
  TREX_H,
} from "./sprites";

export function drawVectorSprite(ctx, silhouette, outline, x, y, scale) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);
  ctx.fillStyle = BLACK;
  ctx.fill(silhouette, "evenodd");
  ctx.fillStyle = WHITE;
  ctx.fill(outline, "nonzero");
  ctx.fillStyle = BLACK;
  ctx.fill(silhouette, "evenodd");
  ctx.restore();
}

export function drawCactus(ctx, x, y, pose) {
  ctx.save();
  if (pose === 2) {
    ctx.translate(Math.round(x + PLAYER_W / 2), Math.round(y + PLAYER_H));
    ctx.rotate(-0.06);
    ctx.translate(-Math.round(x + PLAYER_W / 2), -Math.round(y + PLAYER_H));
  }
  drawVectorSprite(ctx, CACTUS_SILHOUETTE, CACTUS_OUTLINE, x, y, CACTUS_SCALE);
  ctx.restore();
}

export function drawZzz(ctx, x, y) {
  ctx.fillStyle = BLACK;
  ctx.fillRect(x, y, 4, 4);
  ctx.fillRect(x + 7, y - 8, 5, 5);
  ctx.fillRect(x + 15, y - 18, 6, 6);
}

export function drawUmbrella(ctx, x, y) {
  ctx.fillStyle = BLACK;
  ctx.fillRect(x, y - 34, 3, 34); // pole
  ctx.fillRect(x - 16, y - 44, 35, 6); // canopy
  ctx.fillRect(x - 10, y - 38, 23, 4); // canopy underside taper
}

export function drawDrink(ctx, x, y) {
  ctx.fillStyle = BLACK;
  ctx.fillRect(x - 2, y - 26, 3, 16); // straw
  ctx.fillRect(x - 8, y - 10, 4, 4); // umbrella garnish
  ctx.fillRect(x - 9, y - 12, 20, 4); // cup rim
  ctx.fillRect(x - 7, y - 8, 16, 10); // cup body
}

export const TREX_TYPES = [
  { accessory: (ctx, x, y) => drawZzz(ctx, x + TREX_W - 12, y - 4) },
  { accessory: (ctx, x, y) => drawUmbrella(ctx, x + TREX_W + 10, y + TREX_H) },
  { accessory: (ctx, x, y) => drawDrink(ctx, x + TREX_W + 12, y + TREX_H) },
];

export function drawTrexObstacle(ctx, x, y, typeIndex) {
  drawVectorSprite(ctx, TREX_SILHOUETTE, TREX_OUTLINE, x, y, TREX_SCALE);
  TREX_TYPES[typeIndex].accessory(ctx, x, y);
}
