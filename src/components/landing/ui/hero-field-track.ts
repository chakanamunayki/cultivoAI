/**
 * Where two real plots sit in the hero video, every 0.4 s, in the video's own
 * 1280x720 pixels. Made by tracking hero-bg-v3-10s.mp4, so a new video needs
 * new tracks.
 */
export const TRACK_STEP_SECONDS = 0.4;

/** When a plot starts to fade in, and when it has fully faded out. */
export interface ShownBetween {
  from: number;
  until: number;
}

const FADE_SECONDS = 0.6;
/** A label has little time to be read, so it arrives faster than its outline. */
export const LABEL_FADE_SECONDS = 0.3;
/** The planted rows are in view from the first frame and reach the menu bar just after 4 s. */
export const ROWS_SHOWN: ShownBetween = { from: 0.3, until: 4 };
/**
 * The rows' label sits below them, so it waits until it has risen clear of the chat card.
 * It leaves with the outline, so it has no end of its own.
 */
export const ROWS_LABEL_SHOWN: ShownBetween = { from: 1.1, until: Infinity };
/** The green field comes into view as the rows leave, and fades before the clip loops. */
export const FIELD_SHOWN: ShownBetween = { from: 4.6, until: 9.9 };
/** The dot waits until it has risen clear of the chat card, on every screen size. */
export const SPOT_SHOWN: ShownBetween = { from: 5.6, until: Infinity };

/**
 * The small-screen strip has no card or menu over it, so each plot gets more time there.
 * The rows are already outlined on the first frame, which also covers phones that block autoplay.
 */
export const STRIP_ROWS_SHOWN: ShownBetween = { from: -FADE_SECONDS, until: 4.2 };
export const STRIP_FIELD_SHOWN: ShownBetween = { from: 4.6, until: 9.9 };
export const STRIP_SPOT_SHOWN: ShownBetween = { from: 4.8, until: Infinity };
/** While neither plot is outlined, the strip glides from the rows down to the field. */
const STRIP_GLIDE = { from: 3.9, until: 4.9 };
/** How much of the video the strip shows across, and the room it leaves above a plot. */
const STRIP_WIDTH = 440;
const STRIP_HEADROOM = 36;

/** How solid something drawn on the video is at a moment, from 0 to 1. */
export function opacityAt(
  seconds: number,
  { from, until }: ShownBetween,
  fadeSeconds = FADE_SECONDS
): number {
  const fade = Math.min(seconds - from, until - seconds) / fadeSeconds;
  return Math.min(Math.max(fade, 0), 1);
}

/** The planted rows: top left, top right, bottom right, bottom left. Ends once they are hidden. */
export const ROWS_TRACK: readonly (readonly number[])[] = [
  [812.7, 206.2, 1006, 213, 1043.6, 390.5, 858, 397],
  [808, 193, 998, 200, 1034, 372, 852, 378],
  [803.2, 179.1, 989.7, 186.3, 1024.1, 352.7, 845.7, 358.2],
  [798.5, 165.3, 981.6, 172.7, 1014.6, 333.6, 839.7, 338.7],
  [793.8, 151.8, 973.5, 159.4, 1005.1, 315, 833.6, 319.7],
  [789.2, 138.8, 965.7, 146.7, 995.9, 297.1, 827.7, 301.3],
  [785, 126.4, 958.1, 134.4, 987.1, 279.6, 822.1, 283.4],
  [780.6, 114.6, 950.7, 122.6, 978.4, 262.9, 816.5, 266.3],
  [776.4, 103.1, 943.5, 111.3, 970.1, 246.6, 811, 249.6],
  [772.4, 92.1, 936.6, 100.3, 962.1, 230.9, 805.8, 233.5],
  [768.4, 81.4, 929.9, 89.7, 954.3, 215.7, 800.8, 218],
  [764.6, 71.3, 923.5, 79.6, 946.8, 201.3, 795.9, 203.2],
];

/** The green field: five corners, then the sensor point. */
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

/** The planted rows' corners at a moment in the video. */
export function rowsAt(seconds: number): number[] {
  return pointsAt(ROWS_TRACK, seconds);
}

/** The green field's points at a moment in the video. */
export function fieldAt(seconds: number): number[] {
  return pointsAt(FIELD_TRACK, seconds);
}

/** Blends between the two nearest entries of a track. */
function pointsAt(track: readonly (readonly number[])[], seconds: number): number[] {
  const position = Math.min(Math.max(seconds / TRACK_STEP_SECONDS, 0), track.length - 1);
  const from = track[Math.floor(position)]!;
  const to = track[Math.ceil(position)]!;
  const blend = position % 1;
  return from.map((value, index) => value + (to[index]! - value) * blend);
}

/** Where a reading was taken: halfway from the field's north corner to its tracked middle point. */
export function spotAt(points: readonly number[]): [number, number] {
  return [(points[0]! + points[10]!) / 2, (points[1]! + points[11]!) / 2];
}

export interface VideoWindow {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** The part of the video the small-screen strip shows, following whichever plot is outlined. */
export function stripViewAt(seconds: number, aspect: number): VideoWindow {
  const width = STRIP_WIDTH;
  const height = width / aspect;
  const rows = windowOver(rowsAt(seconds), width, height);
  const field = windowOver(fieldAt(seconds).slice(0, 10), width, height);
  const linear = (seconds - STRIP_GLIDE.from) / (STRIP_GLIDE.until - STRIP_GLIDE.from);
  const progress = Math.min(Math.max(linear, 0), 1);
  const eased = progress * progress * (3 - 2 * progress);
  return {
    x: rows.x + (field.x - rows.x) * eased,
    y: rows.y + (field.y - rows.y) * eased,
    width,
    height,
  };
}

/** Centres a plot across the window, with its top edge near the top, without leaving the video. */
function windowOver(corners: readonly number[], width: number, height: number) {
  const xs = corners.filter((_, index) => index % 2 === 0);
  const ys = corners.filter((_, index) => index % 2 === 1);
  const middle = (Math.min(...xs) + Math.max(...xs)) / 2;
  return {
    x: Math.min(Math.max(middle - width / 2, 0), 1280 - width),
    y: Math.min(Math.max(Math.min(...ys) - STRIP_HEADROOM, 0), 720 - height),
  };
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
