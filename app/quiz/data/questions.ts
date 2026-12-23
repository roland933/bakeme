import type { QuizQuestion } from "../types/quiz";

export const questions: QuizQuestion[] = [
  {
    id: "q1",
    question:
      "Épp indulnál otthonról, amikor rájössz, hogy valami nincs rendben. Mi történik?",
    answers: [
      {
        id: "a",
        text: "Visszamegyek még egyszer ellenőrizni mindent. Aztán még egyszer.",
        scores: {
          croissant: 1,
          almas_retes: 2,
          makos_retes: 1,
        },
      },
      {
        id: "b",
        text: "Már elkéstem, úgyhogy ez a jövőbeli énem problémája.",
        scores: {
          kakaos_csiga: 1,
          sajtos_stangli: 2,
          lekvaros_bukta: 1,
        },
      },
    ],
  },
];