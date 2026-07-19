import type { Locale } from "@/lib/i18n";

import type { JourneyChapter } from "./types";

type JourneyCopy = Pick<JourneyChapter, "title" | "subtitle">;

const arabicChapterCopy: Record<string, JourneyCopy> = {
  "private-transfer": {
    title: "تصل السيارة، ويبدأ مساركم في المطار",
    subtitle: "خلفكم الطريق، وأمامكم من ينتظركم عند المدخل.",
  },
  "meet-and-greet": {
    title: "هناك من ينتظركم",
    subtitle: "إشارة ترحيب بسيطة تكفي لتعرفوا أنكم لن تعبروا المطار لوحدكم.",
  },
  "baggage-assistance": {
    title: "تخفّ الأمتعة، ويخفّ معها الانشغال",
    subtitle: "تنتقل الحقيبة إلى يد المرافقة، وتتابعون الطريق بخطوة أهدأ.",
  },
  "personal-escort": {
    title: "اتبعوا السجادة الحمراء",
    subtitle: "يبتعد ضجيج الصالة تدريجيًا، ويفتح الممر طريقًا أكثر هدوءًا.",
  },
  "document-assistance": {
    title: "وقفة قصيرة، وكل شيء جاهز",
    subtitle: "يُراجع جواز السفر بهدوء، ثم يعود إلى أيديكم قبل متابعة الطريق.",
  },
  "fast-track": {
    title: "من إجراء إلى آخر، دون حيرة",
    subtitle: "الجواز، الحقيبة، جهاز التفتيش، ثم الباب التالي؛ والمرافق معكم في كل خطوة.",
  },
  "lounge-access": {
    title: "خلف هذا الباب، يتغيّر الإيقاع",
    subtitle: "تُفتح الصالة، يهدأ المكان، ويصبح لديكم وقت للجلوس.",
  },
  "lounge-comfort": {
    title: "الآن، لا داعي للعجلة",
    subtitle: "الطائرات تتحرك خلف الزجاج، أما هذا الوقت فهو لكم.",
  },
  "hospitality-and-monitoring": {
    title: "قهوة وضيافة خفيفة أمام المدرج",
    subtitle: "على الطاولة لحظة هادئة، وخلف الزجاج طائرة تلامس أرض المطار.",
  },
  "boarding-escort": {
    title: "حين يحين الموعد، نعود إليكم",
    subtitle: "تغادرون الصالة عندما يصبح الطريق إلى الطائرة جاهزًا.",
  },
  boarding: {
    title: "بضع خطوات أخيرة",
    subtitle: "تعبرون باب الطائرة، وتنتهي رحلتكم داخل المطار.",
  },
};

export function createJourneyTimeline(
  finalFrame: number,
  locale: Locale = "en",
): JourneyChapter[] {
  const finalChapterStart = Math.min(813, Math.max(1, finalFrame - 33));
  const emblemStart = Math.max(finalChapterStart + 18, finalFrame - 8);

  const chapters: JourneyChapter[] = [
    {
      id: "private-transfer",
      startFrame: 1,
      endFrame: 57,
      title: "It begins at the terminal doors",
      subtitle: "The city falls behind. Ahead, the airport—and someone already waiting for you.",
      alignment: "left",
      textPosition: "upper-left",
      scrimDirection: "left",
      accentStyle: "line",
      timing: { enterStart: 6, enterEnd: 14, exitStart: 44, exitEnd: 56 },
    },
    {
      id: "meet-and-greet",
      startFrame: 58,
      endFrame: 105,
      title: "Someone is already waiting",
      subtitle: "One welcoming gesture, and the airport no longer feels unfamiliar.",
      alignment: "left",
      textPosition: "lower-left",
      scrimDirection: "left",
      accentStyle: "line",
      timing: { enterStart: 61, enterEnd: 70, exitStart: 93, exitEnd: 104 },
    },
    {
      id: "baggage-assistance",
      startFrame: 106,
      endFrame: 179,
      title: "The weight leaves your hands",
      subtitle: "From this moment, there is less to carry—and less to think about.",
      alignment: "left",
      textPosition: "upper-left",
      scrimDirection: "left",
      accentStyle: "line",
      timing: { enterStart: 108, enterEnd: 117, exitStart: 162, exitEnd: 178 },
    },
    {
      id: "personal-escort",
      startFrame: 198,
      endFrame: 258,
      title: "Follow the red carpet",
      subtitle: "The noise softens as the terminal gives way to a calmer route.",
      alignment: "left",
      textPosition: "upper-left",
      scrimDirection: "left",
      accentStyle: "carpet",
      timing: { enterStart: 202, enterEnd: 214, exitStart: 243, exitEnd: 257 },
    },
    {
      id: "document-assistance",
      startFrame: 276,
      endFrame: 402,
      title: "A brief pause. Everything in order.",
      subtitle:
        "Your passport changes hands, is checked with care, and returns before the journey continues.",
      alignment: "left",
      textPosition: "lower-left",
      scrimDirection: "left",
      accentStyle: "passport",
      timing: { enterStart: 282, enterEnd: 295, exitStart: 378, exitEnd: 400 },
    },
    {
      id: "fast-track",
      startFrame: 403,
      endFrame: 491,
      title: "From one checkpoint to the next",
      subtitle:
        "Passport, bag, scanner, door. Your concierge stays beside you through each one.",
      alignment: "left",
      textPosition: "upper-left",
      scrimDirection: "left",
      accentStyle: "line",
      timing: { enterStart: 406, enterEnd: 417, exitStart: 473, exitEnd: 490 },
    },
    {
      id: "lounge-access",
      startFrame: 492,
      endFrame: 552,
      title: "Beyond the door, the pace changes",
      subtitle: "The lounge opens. The terminal quiets. There is time to sit.",
      alignment: "left",
      textPosition: "upper-left",
      scrimDirection: "left",
      accentStyle: "line",
      timing: { enterStart: 495, enterEnd: 505, exitStart: 539, exitEnd: 551 },
    },
    {
      id: "lounge-comfort",
      startFrame: 553,
      endFrame: 599,
      title: "For a while, there is nowhere to rush",
      subtitle:
        "Outside, aircraft keep moving. Inside, the time is yours.",
      alignment: "left",
      textPosition: "upper-left",
      scrimDirection: "left",
      accentStyle: "line",
      timing: { enterStart: 556, enterEnd: 565, exitStart: 585, exitEnd: 598 },
    },
    {
      id: "hospitality-and-monitoring",
      startFrame: 600,
      endFrame: 696,
      title: "Coffee, pastry, runway",
      subtitle:
        "A quiet table in the foreground. A landing aircraft beyond the glass.",
      alignment: "left",
      textPosition: "upper-left",
      scrimDirection: "left",
      accentStyle: "line",
      timing: { enterStart: 603, enterEnd: 614, exitStart: 678, exitEnd: 695 },
    },
    {
      id: "boarding-escort",
      startFrame: 697,
      endFrame: 812,
      title: "When it is time, we return",
      subtitle:
        "You leave the lounge only when the way to the aircraft is ready.",
      alignment: "left",
      textPosition: "upper-left",
      scrimDirection: "left",
      accentStyle: "carpet",
      timing: { enterStart: 701, enterEnd: 713, exitStart: 790, exitEnd: 811 },
    },
    {
      id: "boarding",
      startFrame: finalChapterStart,
      endFrame: finalFrame,
      title: "The last few steps are yours",
      subtitle: "Across the threshold, the airport journey is complete.",
      alignment: "center",
      textPosition: "center",
      scrimDirection: "center",
      accentStyle: "line",
      timing: {
        enterStart: finalChapterStart,
        enterEnd: Math.min(finalChapterStart + 9, finalFrame),
        exitStart: Math.max(finalChapterStart + 10, emblemStart - 6),
        exitEnd: Math.max(finalChapterStart + 11, emblemStart + 1),
      },
      finalChapter: true,
      emblemReveal: {
        startFrame: emblemStart,
        endFrame: finalFrame,
      },
    },
  ];

  if (locale === "en") return chapters;

  return chapters.map((chapter) => ({
    ...chapter,
    ...arabicChapterCopy[chapter.id],
    alignment: chapter.alignment === "center" ? "center" : "right",
    scrimDirection:
      chapter.scrimDirection === "left"
        ? "right"
        : chapter.scrimDirection === "right"
          ? "left"
          : chapter.scrimDirection,
  }));
}
