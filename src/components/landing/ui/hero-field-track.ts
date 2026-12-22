/**
 * Where one real field sits in the hero video, every 0.4 s, in the video's own
 * 1280x720 pixels. Made by tracking hero-bg-v3-10s.mp4, so a new video needs a
 * new track. Each row is five field corners, then the sensor point: x, y, x, y...
 */
export const FIELD_TRACK_STEP_SECONDS = 0.4;

export const FIELD_TRACK: readonly (readonly number[])[] = [
  [1160, 685, 1461, 738, 1687, 992, 1321, 1421, 1206, 1357, 1381, 1023],
  [1144, 650, 1437, 702, 1650, 939, 1288, 1328, 1178, 1270, 1352, 966],
  [1127, 615, 1411, 664, 1612, 885, 1254, 1235, 1150, 1182, 1323, 908],
  [1111, 582, 1387, 629, 1576, 835, 1223, 1153, 1126, 1104, 1296, 855],
  [1095, 549, 1362, 594, 1541, 787, 1195, 1076, 1102, 1032, 1270, 804],
  [1081, 518, 1340, 562, 1509, 743, 1168, 1005, 1080, 964, 1246, 757],
  [1066, 489, 1319, 532, 1479, 702, 1145, 942, 1060, 904, 1223, 713],
  [1053, 462, 1298, 503, 1450, 663, 1122, 884, 1042, 848, 1202, 673],
  [1040, 436, 1278, 475, 1423, 626, 1102, 830, 1025, 797, 1182, 634],
  [1027, 411, 1259, 449, 1397, 591, 1083, 780, 1009, 748, 1163, 598],
  [1016, 387, 1242, 424, 1373, 559, 1065, 733, 994, 703, 1145, 564],
  [1005, 364, 1224, 400, 1350, 528, 1048, 690, 980, 662, 1128, 532],
  [994, 342, 1208, 377, 1328, 498, 1033, 648, 967, 622, 1112, 501],
  [984, 321, 1192, 354, 1306, 468, 1018, 610, 955, 585, 1097, 471],
  [974, 301, 1176, 333, 1286, 442, 1004, 574, 943, 551, 1082, 444],
  [964, 282, 1161, 312, 1267, 416, 991, 540, 932, 519, 1068, 418],
  [955, 264, 1147, 293, 1249, 392, 979, 509, 922, 488, 1055, 393],
  [946, 247, 1134, 275, 1232, 370, 968, 480, 912, 460, 1043, 371],
  [938, 231, 1122, 258, 1216, 347, 957, 452, 903, 434, 1032, 348],
  [930, 215, 1109, 241, 1200, 327, 947, 426, 895, 408, 1020, 327],
  [923, 200, 1097, 225, 1185, 307, 937, 401, 887, 384, 1010, 308],
  [915, 185, 1086, 210, 1170, 288, 928, 378, 879, 362, 999, 289],
  [908, 172, 1075, 195, 1157, 271, 919, 356, 872, 340, 990, 271],
  [902, 158, 1065, 181, 1144, 254, 911, 335, 865, 320, 980, 253],
  [895, 146, 1055, 168, 1131, 237, 903, 315, 858, 301, 972, 237],
];

/** The field's points at a moment in the video, blended between the two nearest rows. */
export function fieldAt(seconds: number): number[] {
  const position = Math.min(
    Math.max(seconds / FIELD_TRACK_STEP_SECONDS, 0),
    FIELD_TRACK.length - 1
  );
  const from = FIELD_TRACK[Math.floor(position)]!;
  const to = FIELD_TRACK[Math.ceil(position)]!;
  const blend = position % 1;
  return from.map((value, index) => value + (to[index]! - value) * blend);
}

/** Where a reading sits inside the field: at the tracked middle point, or up by the far corner. */
export function spotAt(points: readonly number[], place: "middle" | "north"): [number, number] {
  const middle: [number, number] = [points[10]!, points[11]!];
  if (place === "middle") return middle;
  return [(points[0]! + middle[0]) / 2, (points[1]! + middle[1]) / 2];
}

/** Looping video never fires "ended", so a loop shows up as the clock jumping back. */
export function hasLooped(previousSeconds: number, seconds: number): boolean {
  return seconds < previousSeconds - 1;
}

/** The last video pixel in view on the right, when the 1280x720 video covers a box and is centred. */
export function visibleRightEdge(boxWidth: number, boxHeight: number): number {
  const scale = Math.max(boxWidth / 1280, boxHeight / 720);
  return 640 + boxWidth / 2 / scale;
}
