// Native tree graphics and their catalog widths. The plan describes the
// root, not the overhanging canopy. The lower tip of both partners is at y=0.
function plant(id, native, alternate) {
  return {
    id,
    plate: { native, alternate },
    center: [0, 0],
    scale: 1,
    corners: [
      [0, 1],
      [-9, -2],
      [0, -6],
      [9, -2],
    ],
  };
}
export const fir = plant("tanne", "tanne_01", "tanne_schnee_01");
export const spruce = plant("fichte", "tanne_03", "tanne_schnee_03");
export const young = plant("jung", "tanne_05", "tanne_schnee_05");
export const oak = plant("eiche", "eiche1", {
  winter: "wintereiche",
  base: "eiche1",
  sha256: "1169b5c67bb74feb031e28b553a484e0a1f6ea4b40bb4856ad6b4cdf05e91e3b",
});
export const shrub = plant("busch", "bush_05", "snowy_bush_05");
