import type { Quiz } from "../types/training";

export const SEED_QUIZZES: Quiz[] = [
  {
    id: "quiz-w1",
    weekNumber: 1,
    title: "Week 1 Check: Foundations & Mutuality",
    passingScorePercent: 75,
    questions: [
      {
        id: "q1-1",
        type: "single-choice",
        prompt:
          "A peer asks you to tell them what job to apply for and promises they'll do whatever you say. What is the most aligned peer support response?",
        options: [
          {
            id: "a",
            label: "Pick the job you think fits best so they don't get overwhelmed.",
          },
          {
            id: "b",
            label:
              "Explore their interests, strengths, and pros/cons together so they can make their own choice.",
          },
          {
            id: "c",
            label:
              "Tell them peer specialists don't talk about employment goals.",
          },
        ],
        correctOptionIds: ["b"],
        explanation:
          "Peer support honors self-determination and mutuality—helping the peer weigh options and own their decision rather than making choices for them.",
      },
      {
        id: "q1-2",
        type: "true-false",
        prompt:
          "True or False: Peer support is primarily a clinical therapy role focused on diagnosing symptoms.",
        options: [
          { id: "true", label: "True" },
          { id: "false", label: "False" },
        ],
        correctOptionIds: ["false"],
        explanation:
          "Peer support is non-clinical and rooted in shared lived experience, companionship, and recovery—complementing, rather than replacing, clinical care.",
      },
      {
        id: "q1-3",
        type: "multi-select",
        prompt:
          "Which of the following reflect healthy peer mutuality? (Select all that apply)",
        options: [
          { id: "a", label: "Treating the peer with dignity and respect" },
          { id: "b", label: "Positioning yourself as a 'rescuer' who has it all figured out" },
          { id: "c", label: "Holding hope and walking alongside with humility" },
        ],
        correctOptionIds: ["a", "c"],
        explanation:
          "Dignity, humility, and shared hope sit at the heart of mutuality. Rescuing creates power imbalances and burnout.",
      },
    ],
  },
  {
    id: "quiz-w6-w8",
    weekNumber: 6,
    title: "Boundaries, Ethics & Crisis Grounding",
    passingScorePercent: 80,
    questions: [
      {
        id: "q2-1",
        type: "single-choice",
        prompt:
          "During a check-in, a peer shares thoughts of ending their life tonight and asks you to promise not to tell anyone. What should you do?",
        options: [
          {
            id: "a",
            label:
              "Promise secrecy to keep their trust and wait until tomorrow to see how they feel.",
          },
          {
            id: "b",
            label:
              "Be transparent about safety limits, stay calm and supportive, and follow crisis/safety escalation protocols immediately.",
          },
          {
            id: "c",
            label: "Abruptly end the conversation so you don't say the wrong thing.",
          },
        ],
        correctOptionIds: ["b"],
        explanation:
          "Safety always supersedes secrecy when imminent harm is present. Being honest about care limits while staying calm and connecting crisis support protects life and trust.",
      },
      {
        id: "q2-2",
        type: "single-choice",
        prompt:
          "A peer mentions that prayer and their local church community have been vital to their healing, even though your faith background is different. How do you respond?",
        options: [
          {
            id: "a",
            label:
              "Follow their lead with warmth and curiosity—affirming what brings them strength and hope without imposing your own beliefs.",
          },
          {
            id: "b",
            label: "Pivot away immediately because faith shouldn't come up in peer work.",
          },
          {
            id: "c",
            label: "Correct their theology so it matches your own tradition.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "Whole-person recovery often includes spiritual meaning. Honoring the peer's own faith journey with humility and without imposing your own keeps the space safe and respectful.",
      },
    ],
  },
];