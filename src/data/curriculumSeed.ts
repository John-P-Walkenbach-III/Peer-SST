import type { Lesson } from "../types/training";

export interface WeekMeta {
  weekNumber: number;
  title: string;
  theme: string;
  scriptureOrWisdomAnchor: string;
}

export const WEEKS_META: WeekMeta[] = [
  {
    weekNumber: 1,
    title: "Foundations of Peer Support",
    theme: "Mutuality, Lived Experience & Sacred Presence",
    scriptureOrWisdomAnchor: "Bearing one another’s burdens with humility and grace.",
  },
  {
    weekNumber: 2,
    title: "The Art of Compassionate Listening",
    theme: "Deep Presence Without Fixing",
    scriptureOrWisdomAnchor: "Be quick to listen, slow to speak, and gentle in spirit.",
  },
  {
    weekNumber: 3,
    title: "Sharing Your Story Safely",
    theme: "Purposeful Vulnerability & Hope",
    scriptureOrWisdomAnchor: "Our stories of redemption become lanterns for another’s path.",
  },
  {
    weekNumber: 4,
    title: "Recovery-Oriented & Whole-Person Care",
    theme: "Body, Mind & Spirit in Healing",
    scriptureOrWisdomAnchor: "Renewal happens across every dimension of a human life.",
  },
  {
    weekNumber: 5,
    title: "Trauma-Informed Peer Practice",
    theme: "Safety, Trustworthiness & Choice",
    scriptureOrWisdomAnchor: "A bruised reed is never broken; gentleness restores trust.",
  },
  {
    weekNumber: 6,
    title: "Healthy Boundaries & Ethics",
    theme: "Clarity, Confidentiality & Role Integrity",
    scriptureOrWisdomAnchor: "Wisdom guards the heart and honors the dignity of both peers.",
  },
  {
    weekNumber: 7,
    title: "Motivational & Strengths-Based Dialogue",
    theme: "Evoking Inner Agency & Purpose",
    scriptureOrWisdomAnchor: "Calling forth the gifts already planted within another person.",
  },
  {
    weekNumber: 8,
    title: "Navigating Crisis & De-Escalation",
    theme: "Calm Anchoring in Storms",
    scriptureOrWisdomAnchor: "Being a steady harbor when waves feel overwhelming.",
  },
  {
    weekNumber: 9,
    title: "Cultural Humility & Faith Sensitivity",
    theme: "Honoring Diverse Backgrounds & Beliefs",
    scriptureOrWisdomAnchor: "Hospitality welcomes every neighbor without judgment.",
  },
  {
    weekNumber: 10,
    title: "Community Systems & Resource Navigation",
    theme: "Walking Alongside Through Practical Barriers",
    scriptureOrWisdomAnchor: "Faith and compassion take shape in practical solidarity.",
  },
  {
    weekNumber: 11,
    title: "Documentation, Supervision & Interdisciplinary Teams",
    theme: "Communicating Peer Value Professionally",
    scriptureOrWisdomAnchor: "Stewardship and integrity in every record and collaboration.",
  },
  {
    weekNumber: 12,
    title: "Compassion Resilience & Sustaining the Calling",
    theme: "Rest, Sabbath Rhythms & Long-Term Stewardship",
    scriptureOrWisdomAnchor: "You cannot pour from an empty vessel; rest is part of the work.",
  },
];

export const SEED_LESSONS: Lesson[] = [
  {
    id: "w1-l1",
    weekNumber: 1,
    order: 1,
    title: "What Makes Peer Support Distinct",
    subtitle: "Moving from 'fixing' to walking beside another human being",
    estimatedMinutes: 12,
    summary:
      "Explore how peer support differs from clinical treatment, sponsorship, and casual friendship through mutuality and shared lived experience.",
    sections: [
      {
        heading: "Presence Over Prescription",
        body: "Unlike clinical roles that diagnose or prescribe, a Peer Support Specialist offers grounded companionship rooted in lived recovery and resilience. Power is shared rather than hierarchical—we sit side-by-side rather than across a desk.",
        reflectionPrompt:
          "Think of a moment someone simply sat with you in a hard season without trying to fix you. What changed inside you because of their presence?",
      },
      {
        heading: "Spiritual & Relational Grounding",
        body: "Across faith traditions, true accompaniment is viewed as sacred hospitality: honoring the inherent dignity of every person, holding hope when they feel depleted, and trusting their capacity for growth.",
      },
    ],
    keyTakeaways: [
      "Peer support is non-clinical, voluntary, and grounded in mutuality.",
      "Hope is modeled through authentic presence, not lectures or advice-giving.",
      "Honoring a person’s dignity comes before any goal or checklist.",
    ],
    themeTags: ["Foundations", "Mutuality", "Faith & Hope"],
  },
  {
    id: "w1-l2",
    weekNumber: 1,
    order: 2,
    title: "The Five Pillars of Peer Mutuality",
    subtitle: "Reciprocity, authenticity, empowerment, hope, and respect",
    estimatedMinutes: 10,
    summary:
      "A practical breakdown of the relational pillars that keep peer partnerships balanced, life-giving, and accountable.",
    sections: [
      {
        heading: "Why Mutuality Matters",
        body: "When one person always rescues and the other always receives, dependency quietly forms. Mutuality recognizes that both people bring wisdom, humanity, and lessons to the table—even while the specialist maintains clear professional boundaries.",
        reflectionPrompt:
          "Where are you most tempted to slip into 'rescuer' mode, and what helps bring you back to mutual partnership?",
      },
    ],
    keyTakeaways: [
      "Mutuality protects both the peer and the specialist from burnout and dependency.",
      "Empowerment means supporting choices rather than making decisions for someone.",
    ],
    themeTags: ["Mutuality", "Core Values"],
  },
  {
    id: "w2-l1",
    weekNumber: 2,
    order: 1,
    title: "Reflective & Sacred Listening",
    subtitle: "Listening to understand rather than to reply",
    estimatedMinutes: 14,
    summary:
      "Master open-ended reflections, validating emotions, and comfortable silence so peers feel genuinely heard.",
    sections: [
      {
        heading: "Holding Space in Silence",
        body: "Silence is not an empty gap to rush past—it is often where clarity and courage take root. By slowing down our internal urge to offer quick answers, we create room for a peer to hear their own truth.",
        reflectionPrompt:
          "Notice your own comfort level with 10 seconds of quiet in conversation. What emotions arise when you pause before responding?",
      },
    ],
    keyTakeaways: [
      "Reflect feelings and values beneath the surface facts.",
      "Unrushed silence communicates safety and patience.",
    ],
    themeTags: ["Listening", "Presence"],
  },
  {
    id: "w3-l1",
    weekNumber: 3,
    order: 1,
    title: "Strategic & Healing Story-Sharing",
    subtitle: "Sharing scars rather than open wounds",
    estimatedMinutes: 15,
    summary:
      "Learn how to share parts of your lived experience briefly, purposefully, and strictly in service of the peer's hope.",
    sections: [
      {
        heading: "The 90-Second Story Rule",
        body: "Effective peer story-sharing is concise, relatable, and bridges back to the peer. Always ask yourself: 'Am I sharing this for their encouragement, or for my own validation?'",
        reflectionPrompt:
          "Draft a 3-sentence summary of a turning point in your own journey that highlights resilience without graphic detail.",
      },
    ],
    keyTakeaways: [
      "Keep personal shares brief and always return focus to the peer.",
      "Never share unresolved trauma that requires the peer to comfort you.",
    ],
    themeTags: ["Storytelling", "Boundaries"],
  },
  {
    id: "w4-l1",
    weekNumber: 4,
    order: 1,
    title: "Whole-Person Recovery & Spiritual Wellness",
    subtitle: "Integrating emotional, physical, social, and spiritual dimensions",
    estimatedMinutes: 13,
    summary:
      "Understand how purpose, community, faith practices, and daily routines reinforce sustainable recovery.",
    sections: [
      {
        heading: "Purpose as an Anchor",
        body: "Many peers describe recovery not merely as symptom reduction, but as rediscovering meaning, forgiveness, and connection to something greater than themselves.",
        reflectionPrompt:
          "What practices or spiritual rhythms have sustained your own sense of grounding during uncertain chapters?",
      },
    ],
    keyTakeaways: [
      "Recovery encompasses mind, body, community, and spirit.",
      "Support peers in exploring the sources of meaning that matter to them.",
    ],
    themeTags: ["Whole-Person", "Faith & Hope"],
  },
  {
    id: "w5-l1",
    weekNumber: 5,
    order: 1,
    title: "Trauma-Informed Peer Support",
    subtitle: "Shifting from 'What is wrong with you?' to 'What happened to you?'",
    estimatedMinutes: 16,
    summary:
      "Apply safety, transparency, choice, and collaboration in every interaction with survivors of trauma.",
    sections: [
      {
        heading: "Predictability Builds Safety",
        body: "Trauma thrives on helplessness and unpredictability. Simple habits—explaining what to expect, asking permission before sensitive topics, and honoring 'no'—restore agency immediately.",
        reflectionPrompt:
          "What small habits in your tone, posture, or communication help others feel unhurried and safe?",
      },
    ],
    keyTakeaways: [
      "Choice and collaboration counter the helplessness of past trauma.",
      "Consistency and transparency build durable trust.",
    ],
    themeTags: ["Trauma-Informed", "Safety"],
  },
  {
    id: "w6-l1",
    weekNumber: 6,
    order: 1,
    title: "Clear Boundaries & Ethical Integrity",
    subtitle: "Protecting trust, confidentiality, and dual relationships",
    estimatedMinutes: 15,
    summary:
      "Navigate gifts, social media, personal disclosures, confidentiality limits, and faith-community overlaps with grace.",
    sections: [
      {
        heading: "Boundaries as Acts of Care",
        body: "Clear boundaries are not walls of coldness; they are the trellises that allow healthy support to grow safely. Knowing where your role ends protects both you and the peer.",
        reflectionPrompt:
          "What boundary feels hardest for you to state kindly, and how can you phrase it with warmth and clarity?",
      },
    ],
    keyTakeaways: [
      "State confidentiality and its safety exceptions clearly from day one.",
      "Consult a supervisor early whenever dual relationships or gray areas arise.",
    ],
    themeTags: ["Ethics", "Boundaries"],
  },
  {
    id: "w7-l1",
    weekNumber: 7,
    order: 1,
    title: "Strengths-Based & Motivational Conversations",
    subtitle: "Affirming agency and exploring ambivalence without pressure",
    estimatedMinutes: 14,
    summary:
      "Use OARS skills (Open questions, Affirmations, Reflections, Summaries) to help peers clarify their own next steps.",
    sections: [
      {
        heading: "Evoking Rather Than Persuading",
        body: "People are far more committed to plans they author themselves. Reflective questions help a peer hear their own values and take ownership of small, realistic steps.",
        reflectionPrompt:
          "Rewrite a piece of advice you often want to give into an open-ended, curious question.",
      },
    ],
    keyTakeaways: [
      "Affirm character strengths and effort, not just outcomes.",
      "Ambivalence is normal; explore both sides without judgment.",
    ],
    themeTags: ["Motivational", "Strengths"],
  },
  {
    id: "w8-l1",
    weekNumber: 8,
    order: 1,
    title: "Crisis Response & Grounded De-Escalation",
    subtitle: "Staying calm, assessing safety, and connecting warm handoffs",
    estimatedMinutes: 18,
    summary:
      "Recognize warning signs, regulate your own nervous system first, and follow clear escalation protocols when safety is at risk.",
    sections: [
      {
        heading: "Co-Regulation in High Distress",
        body: "A regulated nervous system helps calm an overwhelmed one. Lower your vocal pace, reduce environmental stimulation, validate the pain, and follow safety/crisis protocols transparently.",
        reflectionPrompt:
          "What physical cues tell you your own stress is rising, and what 30-second grounding reset works best for you?",
      },
    ],
    keyTakeaways: [
      "Your calm presence is your primary de-escalation tool.",
      "Never promise secrecy around imminent self-harm or harm to others.",
    ],
    themeTags: ["Crisis", "Safety"],
  },
  {
    id: "w9-l1",
    weekNumber: 9,
    order: 1,
    title: "Cultural Humility & Respecting Spiritual Journeys",
    subtitle: "Meeting peers where they stand without imposing beliefs",
    estimatedMinutes: 13,
    summary:
      "Practice lifelong curiosity across cultural backgrounds, traditions, and spiritual expressions while honoring peer self-determination.",
    sections: [
      {
        heading: "Curiosity Over Assumption",
        body: "Cultural humility begins with admitting we do not know someone’s story until they tell us. When faith or spirituality is important to a peer, let them lead how it enters the conversation.",
        reflectionPrompt:
          "How can you express genuine respect for a peer whose worldview or faith background differs from your own?",
      },
    ],
    keyTakeaways: [
      "Follow the peer's lead on spiritual language, prayer, or faith resources.",
      "Humility turns cultural differences into bridges of learning.",
    ],
    themeTags: ["Cultural Humility", "Faith & Hope"],
  },
  {
    id: "w10-l1",
    weekNumber: 10,
    order: 1,
    title: "Community Navigation & Warm Connections",
    subtitle: "Turning referrals into supported bridges",
    estimatedMinutes: 12,
    summary:
      "Help peers overcome practical barriers to housing, healthcare, recovery groups, and supportive faith or community networks.",
    sections: [
      {
        heading: "Doing With, Not Doing For",
        body: "Handing over a phone number rarely overcomes anxiety or bureaucracy. Sitting beside someone while they make the first call builds lasting confidence.",
        reflectionPrompt:
          "What local or community resources do you wish someone had walked you through earlier in your own journey?",
      },
    ],
    keyTakeaways: [
      "Warm handoffs dramatically increase follow-through.",
      "Build self-advocacy skills alongside resource access.",
    ],
    themeTags: ["Community", "Advocacy"],
  },
  {
    id: "w11-l1",
    weekNumber: 11,
    order: 1,
    title: "Person-Centered Documentation & Team Voice",
    subtitle: "Writing objective, strengths-based notes that honor the peer",
    estimatedMinutes: 12,
    summary:
      "Document peer encounters clearly, concisely, and respectfully while advocating for peer perspective in multidisciplinary teams.",
    sections: [
      {
        heading: "Write As If the Peer Is Reading Beside You",
        body: "Person-first, objective documentation avoids labels and highlights strengths, goals, and collaborative next steps.",
        reflectionPrompt:
          "Compare 'Client was non-compliant' with 'Peer shared concerns about medication side effects and explored questions for next visit.' Notice the shift in dignity.",
      },
    ],
    keyTakeaways: [
      "Use objective, person-first, strengths-based language in all notes.",
      "Protect peer voice when collaborating with clinical or community teams.",
    ],
    themeTags: ["Documentation", "Professionalism"],
  },
  {
    id: "w12-l1",
    weekNumber: 12,
    order: 1,
    title: "Sustaining the Calling: Compassion Resilience",
    subtitle: "Sabbath rhythms, supervision, and preventing burnout",
    estimatedMinutes: 14,
    summary:
      "Build a sustainable personal rhythm of rest, peer supervision, and spiritual renewal so you can serve for years to come.",
    sections: [
      {
        heading: "Stewarding Your Own Soul",
        body: "Walking closely with people in pain requires intentional rhythms of release and renewal. Rest is not a reward after the work is finished—it is what keeps the work compassionate and grounded.",
        reflectionPrompt:
          "Name three non-negotiable practices (rest, prayer/reflection, supervision, movement) that will anchor your weekly rhythm.",
      },
    ],
    keyTakeaways: [
      "Secondary stress is real; address it early through supervision and community.",
      "Sustainable peer specialists model healthy self-stewardship.",
    ],
    themeTags: ["Resilience", "Faith & Hope"],
  },
];