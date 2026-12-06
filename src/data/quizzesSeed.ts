import type { Quiz } from "../types/training";

export const SEED_QUIZZES: Quiz[] = [
  {
    id: "quiz-w1",
    weekNumber: 1,
    title: "Week 1: Foundations & Christlike Mutuality",
    passingScorePercent: 75,
    questions: [
      {
        id: "q1-1",
        type: "single-choice",
        prompt:
          "A peer asks you to tell them what job to apply for and says they'll do whatever you say. What is the most aligned peer support response?",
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
            label: "Tell them peer specialists don't talk about employment goals.",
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
          "Which of the following reflect healthy peer mutuality and Christlike humility? (Select all that apply)",
        options: [
          { id: "a", label: "Treating the peer with dignity and respect" },
          {
            id: "b",
            label: "Positioning yourself as a 'rescuer' who has it all figured out",
          },
          {
            id: "c",
            label: "Walking alongside with humility and bearing burdens together",
          },
        ],
        correctOptionIds: ["a", "c"],
        explanation:
          "Dignity, humility, and shared hope sit at the heart of mutuality and servant companionship. Rescuing creates power imbalances and burnout.",
      },
      {
        id: "q1-4",
        type: "single-choice",
        prompt:
          "Why is 'sitting side-by-side rather than across a desk' a core image of peer support?",
        options: [
          {
            id: "a",
            label:
              "It reflects shared power, mutual humanity, and walking together as equals.",
          },
          {
            id: "b",
            label: "It means peer specialists never keep professional boundaries.",
          },
          {
            id: "c",
            label: "It avoids having to listen to hard stories.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "Side-by-side companionship replaces top-down authority with shared hope, respect, and authentic lived connection.",
      },
    ],
  },
  {
    id: "quiz-w2",
    weekNumber: 2,
    title: "Week 2: Compassionate & Still Listening",
    passingScorePercent: 75,
    questions: [
      {
        id: "q2-1",
        type: "single-choice",
        prompt:
          "A peer pauses mid-sentence with tears in their eyes and a quiet room settles in. How do you respond?",
        options: [
          {
            id: "a",
            label:
              "Jump in right away with a Bible verse or quick fix so the silence doesn't feel awkward.",
          },
          {
            id: "b",
            label:
              "Stay calm, offer gentle eye contact and quiet space, and let them share at their own pace.",
          },
          {
            id: "c",
            label: "Change the subject to something lighter.",
          },
        ],
        correctOptionIds: ["b"],
        explanation:
          "Stillness and unhurried presence create room for honest emotion and clarity. Rushing to fix or talk over silence often cuts the peer off.",
      },
      {
        id: "q2-2",
        type: "single-choice",
        prompt: "What does reflective listening focus on first?",
        options: [
          {
            id: "a",
            label: "Planning your rebuttal or advice while the peer is speaking.",
          },
          {
            id: "b",
            label:
              "Hearing the feelings, values, and meaning beneath the peer's words and reflecting them back accurately.",
          },
          {
            id: "c",
            label: "Interrogating them with rapid-fire fact questions.",
          },
        ],
        correctOptionIds: ["b"],
        explanation:
          "Listening to understand—rather than to reply or fix—helps peers feel truly heard and helps them hear their own inner truth.",
      },
      {
        id: "q2-3",
        type: "true-false",
        prompt:
          "True or False: Being quick to listen and slow to speak requires quieting our own urge to fix someone right away.",
        options: [
          { id: "true", label: "True" },
          { id: "false", label: "False" },
        ],
        correctOptionIds: ["true"],
        explanation:
          "When we slow down our inner hurry to solve, we communicate genuine respect and patience for the peer's voice.",
      },
      {
        id: "q2-4",
        type: "single-choice",
        prompt:
          "A peer says, 'I feel like everyone at home thinks I'm going to mess up again.' Which reply best reflects their feeling?",
        options: [
          {
            id: "a",
            label: "You shouldn't care what they think—just prove them wrong.",
          },
          {
            id: "b",
            label:
              "It sounds exhausting carrying the weight of feeling doubted when you're trying so hard to move forward.",
          },
          {
            id: "c",
            label: "Have you tried apologizing to them again?",
          },
        ],
        correctOptionIds: ["b"],
        explanation:
          "Naming the emotion and effort behind their words validates their experience without judging or rushing into advice.",
      },
    ],
  },
  {
    id: "quiz-w3",
    weekNumber: 3,
    title: "Week 3: Sharing Your Story Safely",
    passingScorePercent: 75,
    questions: [
      {
        id: "q3-1",
        type: "single-choice",
        prompt:
          "When sharing part of your own recovery or faith story with a peer, what is the best guide?",
        options: [
          {
            id: "a",
            label:
              "Share detailed, raw trauma so they know you have suffered too.",
          },
          {
            id: "b",
            label:
              "Keep it brief, purposeful, and focused on hope—then bring attention back to the peer.",
          },
          {
            id: "c",
            label:
              "Spend most of the session talking about your own victories.",
          },
        ],
        correctOptionIds: ["b"],
        explanation:
          "Effective peer story-sharing offers hope and connection concisely without shifting the session onto your own needs or overwhelming the peer.",
      },
      {
        id: "q3-2",
        type: "true-false",
        prompt:
          "True or False: Sharing scars of redemption means using a peer session to work through your own unresolved hurt.",
        options: [
          { id: "true", label: "True" },
          { id: "false", label: "False" },
        ],
        correctOptionIds: ["false"],
        explanation:
          "Unresolved personal wounds belong in your own support, supervision, or counseling—not placed on a peer to comfort you.",
      },
      {
        id: "q3-3",
        type: "single-choice",
        prompt:
          "What question should you silently ask yourself before sharing a personal experience?",
        options: [
          {
            id: "a",
            label: "Will this impress the peer with how much I've overcome?",
          },
          {
            id: "b",
            label:
              "Am I sharing this for the peer's encouragement and hope, or for my own validation?",
          },
          {
            id: "c",
            label: "How can I make my story longer so we fill the hour?",
          },
        ],
        correctOptionIds: ["b"],
        explanation:
          "Purposeful self-disclosure always serves the peer's hope and bridges directly back to their journey.",
      },
      {
        id: "q3-4",
        type: "multi-select",
        prompt:
          "Which elements make a peer testimony healthy and effective? (Select all that apply)",
        options: [
          { id: "a", label: "Brief and relatable without graphic detail" },
          { id: "b", label: "Highlights resilience, grace, and turning points" },
          {
            id: "c",
            label: "Ends by returning the conversation focus to the peer",
          },
        ],
        correctOptionIds: ["a", "b", "c"],
        explanation:
          "Concise, hope-filled stories that respect emotional safety and return focus to the peer are the hallmark of strong peer storytelling.",
      },
    ],
  },
  {
    id: "quiz-w4",
    weekNumber: 4,
    title: "Week 4: Whole-Person Recovery & Renewal",
    passingScorePercent: 75,
    questions: [
      {
        id: "q4-1",
        type: "multi-select",
        prompt:
          "Whole-person recovery looks across which dimensions of life? (Select all that apply)",
        options: [
          { id: "a", label: "Emotional and mental well-being" },
          { id: "b", label: "Physical health and daily routines" },
          {
            id: "c",
            label: "Community connection, purpose, and faith/spirituality",
          },
        ],
        correctOptionIds: ["a", "b", "c"],
        explanation:
          "Whole-person renewal recognizes that mind, body, relationships, purpose, and spiritual life are interconnected in lasting recovery.",
      },
      {
        id: "q4-2",
        type: "single-choice",
        prompt:
          "A peer says they feel stuck even though they show up to meetings. How can you explore whole-person support?",
        options: [
          {
            id: "a",
            label:
              "Ask gently about sleep, daily structure, supportive community, and what gives their life meaning right now.",
          },
          {
            id: "b",
            label: "Tell them meetings alone should fix everything.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "Sustainable growth is supported by everyday rhythms, supportive community, and sources of meaning and hope.",
      },
      {
        id: "q4-3",
        type: "true-false",
        prompt:
          "True or False: Recovery is only about eliminating symptoms, not rediscovering purpose or healthy community.",
        options: [
          { id: "true", label: "True" },
          { id: "false", label: "False" },
        ],
        correctOptionIds: ["false"],
        explanation:
          "True renewal encompasses meaning, hope, relationships, and healthy daily habits alongside symptom management.",
      },
      {
        id: "q4-4",
        type: "single-choice",
        prompt:
          "How can a peer specialist support a peer's daily spiritual and personal renewal?",
        options: [
          {
            id: "a",
            label:
              "Encourage small, realistic daily rhythms—like rest, gratitude, prayer/reflection, and supportive connection—chosen by the peer.",
          },
          {
            id: "b",
            label: "Assign a strict hourly schedule the peer must follow.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "Self-chosen, steady daily rhythms help anchor hope and build sustainable momentum one step at a time.",
      },
    ],
  },
  {
    id: "quiz-w5",
    weekNumber: 5,
    title: "Week 5: Trauma-Informed Care & Gentle Safety",
    passingScorePercent: 75,
    questions: [
      {
        id: "q5-1",
        type: "single-choice",
        prompt:
          "Which shift captures a trauma-informed mindset in peer support?",
        options: [
          {
            id: "a",
            label: "From 'What is wrong with you?' to 'What happened to you?'",
          },
          {
            id: "b",
            label:
              "Pushing someone to relive painful memories early so they 'get it out.'",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "Trauma-informed care replaces blame and pressure with safety, predictability, choice, and respect for the peer's pace.",
      },
      {
        id: "q5-2",
        type: "single-choice",
        prompt:
          "A peer hesitates to answer a personal question. What honors trauma-informed safety?",
        options: [
          {
            id: "a",
            label:
              "Say 'You don't have to answer that—you're always in control of what you share here.'",
          },
          {
            id: "b",
            label: "Insist they answer so you can help them.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "Because trauma often involves loss of control, honoring 'no' or 'not right now' immediately builds trust and safety.",
      },
      {
        id: "q5-3",
        type: "multi-select",
        prompt:
          "Which everyday habits build predictability and emotional safety for trauma survivors? (Select all that apply)",
        options: [
          {
            id: "a",
            label: "Explaining what to expect before starting a new topic or step",
          },
          {
            id: "b",
            label: "Keeping appointments consistent and communicating changes early",
          },
          {
            id: "c",
            label: "Surprising the peer with unannounced guests or sudden changes",
          },
        ],
        correctOptionIds: ["a", "b"],
        explanation:
          "Transparency, consistency, and shared choice counter the unpredictability and helplessness caused by trauma.",
      },
      {
        id: "q5-4",
        type: "true-false",
        prompt:
          "True or False: Gentleness and patience are signs of weakness when supporting someone who is overwhelmed.",
        options: [
          { id: "true", label: "True" },
          { id: "false", label: "False" },
        ],
        correctOptionIds: ["false"],
        explanation:
          "Gentle, steady presence protects fragile trust and models the compassionate care that helps bruised hearts heal.",
      },
    ],
  },
  {
    id: "quiz-w6",
    weekNumber: 6,
    title: "Week 6: Boundaries, Truth & Ethics",
    passingScorePercent: 75,
    questions: [
      {
        id: "q6-1",
        type: "single-choice",
        prompt:
          "Why are clear boundaries essential in peer support and Christlike care?",
        options: [
          {
            id: "a",
            label:
              "They protect trust, role clarity, and sustainable care for both the peer and the specialist.",
          },
          {
            id: "b",
            label: "They exist to make peers feel distant or unwelcome.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "Healthy boundaries are acts of care and faithful stewardship—combining warmth and truth with clear role expectations.",
      },
      {
        id: "q6-2",
        type: "single-choice",
        prompt:
          "You notice a dual relationship or boundary gray area involving a friend or church contact. What should you do?",
        options: [
          {
            id: "a",
            label: "Hide it and hope no issues come up.",
          },
          {
            id: "b",
            label:
              "Bring it early to your supervisor or team lead to talk through clear boundaries and next steps.",
          },
        ],
        correctOptionIds: ["b"],
        explanation:
          "Early supervision and transparency prevent ethical blind spots and protect both the peer's well-being and your integrity.",
      },
      {
        id: "q6-3",
        type: "single-choice",
        prompt:
          "A peer offers to give you cash or an expensive personal gift to thank you for your help. What is the ethical response?",
        options: [
          {
            id: "a",
            label: "Accept it quietly so you don't hurt their feelings.",
          },
          {
            id: "b",
            label:
              "Thank them warmly for their kindness, explain your role boundary around gifts, and keep the focus on their growth.",
          },
        ],
        correctOptionIds: ["b"],
        explanation:
          "Declining personal money or gifts kindly and transparently preserves mutuality and prevents blurred expectations.",
      },
      {
        id: "q6-4",
        type: "true-false",
        prompt:
          "True or False: Confidentiality and its safety exceptions should be explained clearly at the beginning of a peer relationship.",
        options: [
          { id: "true", label: "True" },
          { id: "false", label: "False" },
        ],
        correctOptionIds: ["true"],
        explanation:
          "Clear upfront communication about privacy and mandatory safety reporting builds honest trust from day one.",
      },
    ],
  },
  {
    id: "quiz-w7",
    weekNumber: 7,
    title: "Week 7: Strengths & Motivational Dialogue",
    passingScorePercent: 75,
    questions: [
      {
        id: "q7-1",
        type: "single-choice",
        prompt:
          "A peer says, 'Part of me wants to stay sober and rebuild my family, and part of me is scared I'll fail again.' How do you respond?",
        options: [
          {
            id: "a",
            label:
              "Validate that mixed feelings are normal, affirm their courage in caring about their family, and ask what small step feels realistic this week.",
          },
          {
            id: "b",
            label: "Tell them they shouldn't feel scared if they really mean it.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "Affirming strengths and exploring ambivalence without judgment helps peers build internal motivation and ownership.",
      },
      {
        id: "q7-2",
        type: "true-false",
        prompt:
          "True or False: Open-ended, curious questions usually evoke stronger ownership than lecturing someone on what to do.",
        options: [
          { id: "true", label: "True" },
          { id: "false", label: "False" },
        ],
        correctOptionIds: ["true"],
        explanation:
          "People invest more deeply in goals and steps they articulate for themselves rather than having lectured at them.",
      },
      {
        id: "q7-3",
        type: "single-choice",
        prompt: "What does the 'A' in OARS motivational communication stand for?",
        options: [
          {
            id: "a",
            label:
              "Affirmations—recognizing genuine character strengths, values, and effort.",
          },
          {
            id: "b",
            label: "Arguing—convincing the peer why they must change today.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "OARS stands for Open questions, Affirmations, Reflections, and Summaries—calling forth the strengths already inside the peer.",
      },
      {
        id: "q7-4",
        type: "single-choice",
        prompt:
          "Which question best evokes a peer's own motivation and inner values?",
        options: [
          {
            id: "a",
            label: "Why haven't you fixed this problem yet?",
          },
          {
            id: "b",
            label:
              "What would feel most meaningful to you if this next step goes well?",
          },
        ],
        correctOptionIds: ["b"],
        explanation:
          "Future-focused, open-ended questions help peers connect daily steps to hope and purpose rather than shame.",
      },
    ],
  },
  {
    id: "quiz-w8",
    weekNumber: 8,
    title: "Week 8: Crisis Response & Peace in the Storm",
    passingScorePercent: 75,
    questions: [
      {
        id: "q8-1",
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
        id: "q8-2",
        type: "single-choice",
        prompt:
          "What is your first internal step when a peer is in acute distress?",
        options: [
          {
            id: "a",
            label:
              "Ground yourself and stay calm so your steady presence can help de-escalate the moment.",
          },
          {
            id: "b",
            label: "Match their panic and raise your voice to get their attention.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "A calm, grounded presence helps lower tension and makes clear, safe communication possible during high distress.",
      },
      {
        id: "q8-3",
        type: "multi-select",
        prompt:
          "Which actions support safe de-escalation during high emotional distress? (Select all that apply)",
        options: [
          { id: "a", label: "Lowering your vocal pace and speaking clearly" },
          {
            id: "b",
            label: "Validating the peer's pain without arguing or lecturing",
          },
          {
            id: "c",
            label: "Involving crisis resources or supervisory support transparently",
          },
        ],
        correctOptionIds: ["a", "b", "c"],
        explanation:
          "Co-regulation, compassionate validation, and clear crisis escalation keep both the peer and specialist safe.",
      },
      {
        id: "q8-4",
        type: "true-false",
        prompt:
          "True or False: After supporting a peer through a crisis, debriefing with your supervisor is an important part of healthy care.",
        options: [
          { id: "true", label: "True" },
          { id: "false", label: "False" },
        ],
        correctOptionIds: ["true"],
        explanation:
          "Supervision after a crisis ensures proper follow-through and helps you process secondary stress rather than carrying it alone.",
      },
    ],
  },
  {
    id: "quiz-w9",
    weekNumber: 9,
    title: "Week 9: Cultural Humility & Loving Well",
    passingScorePercent: 75,
    questions: [
      {
        id: "q9-1",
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
      {
        id: "q9-2",
        type: "single-choice",
        prompt: "What does cultural humility mean in daily peer practice?",
        options: [
          {
            id: "a",
            label:
              "Approaching every peer with ongoing curiosity, respect, and openness to learn rather than assuming you know their experience.",
          },
          {
            id: "b",
            label: "Pretending differences in background or culture do not exist.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "Cultural humility is a lifelong posture of learning, listening, and treating every neighbor with dignity.",
      },
      {
        id: "q9-3",
        type: "true-false",
        prompt:
          "True or False: In Christlike peer support, we honor a peer's pace and freedom rather than forcing spiritual conversations.",
        options: [
          { id: "true", label: "True" },
          { id: "false", label: "False" },
        ],
        correctOptionIds: ["true"],
        explanation:
          "Genuine love respects human dignity and invites trust without pressure, pride, or coercion.",
      },
      {
        id: "q9-4",
        type: "single-choice",
        prompt:
          "When you don't understand a cultural tradition or family expectation a peer describes, what is the best approach?",
        options: [
          {
            id: "a",
            label:
              "Ask respectfully, 'Help me understand what that means to you and your family.'",
          },
          {
            id: "b",
            label: "Assume it works the same way as your own upbringing.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "Humble, open curiosity invites the peer to be the expert on their own lived culture and story.",
      },
    ],
  },
  {
    id: "quiz-w10",
    weekNumber: 10,
    title: "Week 10: Community Navigation & Practical Care",
    passingScorePercent: 75,
    questions: [
      {
        id: "q10-1",
        type: "single-choice",
        prompt:
          "A peer needs housing or healthcare help and feels overwhelmed by phone calls and forms. What is a 'warm handoff'?",
        options: [
          {
            id: "a",
            label:
              "Walking alongside them—such as sitting together while they make the call or connecting them directly with a trusted contact.",
          },
          {
            id: "b",
            label: "Handing them a list of numbers and telling them to figure it out.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "Practical love often looks like walking beside someone through intimidating steps so they aren't left alone with barriers.",
      },
      {
        id: "q10-2",
        type: "true-false",
        prompt:
          "True or False: Practical resource navigation works best when it builds the peer's confidence and self-advocacy alongside connecting help.",
        options: [
          { id: "true", label: "True" },
          { id: "false", label: "False" },
        ],
        correctOptionIds: ["true"],
        explanation:
          "Supporting peers 'with' them rather than doing everything 'for' them builds lasting capability and independence.",
      },
      {
        id: "q10-3",
        type: "single-choice",
        prompt: "Which phrase captures the heart of peer community navigation?",
        options: [
          {
            id: "a",
            label: "Doing with, not doing for.",
          },
          {
            id: "b",
            label: "Taking over all paperwork so the peer never has to try.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "Walking alongside builds both immediate support and long-term self-advocacy.",
      },
      {
        id: "q10-4",
        type: "multi-select",
        prompt:
          "Which community connections can strengthen a peer's recovery network? (Select all that apply)",
        options: [
          { id: "a", label: "Peer recovery groups and community centers" },
          {
            id: "b",
            label: "Supportive faith communities or volunteer fellowships chosen by the peer",
          },
          { id: "c", label: "Healthcare, housing, and employment services" },
        ],
        correctOptionIds: ["a", "b", "c"],
        explanation:
          "A rich network of practical, social, and spiritual support helps sustain recovery beyond individual sessions.",
      },
    ],
  },
  {
    id: "quiz-w11",
    weekNumber: 11,
    title: "Week 11: Documentation & Faithful Stewardship",
    passingScorePercent: 75,
    questions: [
      {
        id: "q11-1",
        type: "single-choice",
        prompt:
          "Which note best reflects person-centered, strengths-based documentation?",
        options: [
          {
            id: "a",
            label: "Peer was uncooperative and resistant all session.",
          },
          {
            id: "b",
            label:
              "Peer shared feeling overwhelmed by appointments and identified two small steps to discuss with their care team.",
          },
        ],
        correctOptionIds: ["b"],
        explanation:
          "Objective, person-first notes describe behaviors and strengths clearly without labels or judgment.",
      },
      {
        id: "q11-2",
        type: "single-choice",
        prompt:
          "When participating in a care or support team meeting, what is a key role of a peer specialist?",
        options: [
          {
            id: "a",
            label:
              "Representing the peer's voice, strengths, and lived perspective respectfully and accurately.",
          },
          {
            id: "b",
            label: "Sharing private details that aren't needed for care coordination.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "Faithful stewardship means honoring both confidentiality and the peer's voice when collaborating with a team.",
      },
      {
        id: "q11-3",
        type: "true-false",
        prompt:
          "True or False: A helpful rule of thumb is to write every progress note as if the peer were reading it right beside you.",
        options: [
          { id: "true", label: "True" },
          { id: "false", label: "False" },
        ],
        correctOptionIds: ["true"],
        explanation:
          "Writing with dignity, clarity, and objectivity ensures records respect the peer's humanity and strengths.",
      },
      {
        id: "q11-4",
        type: "multi-select",
        prompt:
          "What belongs in clean, professional peer documentation? (Select all that apply)",
        options: [
          { id: "a", label: "Objective observations and peer-stated goals" },
          { id: "b", label: "Strengths and collaborative next steps" },
          { id: "c", label: "Personal speculation or diagnostic labels" },
        ],
        correctOptionIds: ["a", "b"],
        explanation:
          "Peer specialists document observable support, strengths, and agreed next steps—never clinical diagnoses or assumptions.",
      },
    ],
  },
  {
    id: "quiz-w12",
    weekNumber: 12,
    title: "Week 12: Compassion Resilience & Abiding in Rest",
    passingScorePercent: 75,
    questions: [
      {
        id: "q12-1",
        type: "single-choice",
        prompt:
          "Why are Sabbath rest, prayer/abiding in Jesus, and peer supervision vital in Week 12 and beyond?",
        options: [
          {
            id: "a",
            label:
              "They renew your spirit and prevent burnout so you can serve sustainably with grace and clarity.",
          },
          {
            id: "b",
            label: "Rest is only needed if you feel completely broken down.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "You cannot pour from an empty vessel; intentional rest and abiding in Christ keep compassion alive for the long haul.",
      },
      {
        id: "q12-2",
        type: "multi-select",
        prompt:
          "Which habits help sustain long-term compassion resilience? (Select all that apply)",
        options: [
          { id: "a", label: "Protected rest and Sabbath rhythms" },
          { id: "b", label: "Regular supervision and honest check-ins" },
          { id: "c", label: "Ignoring exhaustion until resentment sets in" },
        ],
        correctOptionIds: ["a", "b"],
        explanation:
          "Rest and supervision protect your heart and calling; ignoring fatigue leads to burnout and compassion fatigue.",
      },
      {
        id: "q12-3",
        type: "true-false",
        prompt:
          "True or False: Secondary stress from walking with people in pain is normal and best addressed early through rest, prayer, and community.",
        options: [
          { id: "true", label: "True" },
          { id: "false", label: "False" },
        ],
        correctOptionIds: ["true"],
        explanation:
          "Caring deeply carries emotional weight; stewarding your own soul allows you to keep showing up with patience and joy.",
      },
      {
        id: "q12-4",
        type: "single-choice",
        prompt:
          "What does healthy self-stewardship model for the peers you walk alongside?",
        options: [
          {
            id: "a",
            label:
              "That boundaries, rest, and leaning on God and community are vital parts of a healthy, sustainable life.",
          },
          {
            id: "b",
            label: "That helping others means neglecting your own health and family.",
          },
        ],
        correctOptionIds: ["a"],
        explanation:
          "Modeling balanced rhythms of service and rest shows peers that sustainable recovery honors limits and renewal.",
      },
    ],
  },
];