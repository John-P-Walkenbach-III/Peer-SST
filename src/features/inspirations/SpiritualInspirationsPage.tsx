import { useMemo, useState } from "react";
import {
  Sparkles,
  Shuffle,
  BookmarkPlus,
  CheckCircle2,
  HeartHandshake,
  BookOpen,
} from "lucide-react";
import { useStudentProgress } from "../curriculum/useStudentProgress";

interface InspirationCard {
  id: string;
  category: "Grace & Presence" | "Stillness & Prayer" | "Strength & Hope" | "Rest & Renewal";
  title: string;
  scriptureRef: string;
  reflection: string;
  prayerToJesus: string;
  peerTakeaway: string;
}

const INSPIRATIONS: InspirationCard[] = [
  {
    id: "insp-1",
    category: "Grace & Presence",
    title: "Side by Side, Never Above",
    scriptureRef: "Galatians 6:2 & Philippians 2:5–7",
    reflection:
      "Jesus met people where they were without pride or rushing past their pain. In peer support, sitting beside someone with humility and grace honors the image of God in them.",
    prayerToJesus:
      "Lord Jesus, keep my heart humble and gentle. Help me walk beside peers as a fellow traveler carrying your grace, never as someone trying to play savior.",
    peerTakeaway:
      "Let mutuality and respect lead the conversation rather than trying to fix everything.",
  },
  {
    id: "insp-2",
    category: "Stillness & Prayer",
    title: "Quiet in the Room, Steady in Spirit",
    scriptureRef: "Psalm 46:10 & James 1:19",
    reflection:
      "You do not have to fill every quiet second with words or advice. Stillness in Jesus creates breathing room for honest emotion and clarity.",
    prayerToJesus:
      "Jesus, quiet my inner hurry and calm my thoughts so I can listen with patience and love when a peer is trying to find their words.",
    peerTakeaway:
      "Give space before speaking so the peer feels truly heard rather than rushed.",
  },
  {
    id: "insp-3",
    category: "Strength & Hope",
    title: "Redeeming Scars Into Lanterns of Hope",
    scriptureRef: "2 Corinthians 1:3–4",
    reflection:
      "The comfort and healing Jesus has given you are meant to encourage others—briefly, wisely, and always pointing back to hope and their own next step.",
    prayerToJesus:
      "Lord Jesus, thank you for walking with me through my own hard chapters. Let what you have healed in me bring quiet hope to someone else today.",
    peerTakeaway:
      "Share hope concisely and keep the spotlight on the peer's strengths and choices.",
  },
  {
    id: "insp-4",
    category: "Rest & Renewal",
    title: "Abiding Before Pouring Out",
    scriptureRef: "John 15:5 & Mark 6:31",
    reflection:
      "Apart from Jesus we cannot sustain real spiritual strength, and even the disciples were called aside to rest. Healthy boundaries and rest protect your calling.",
    prayerToJesus:
      "Jesus, draw me back to abiding in you. Teach me to rest in your grace so I serve from renewal rather than running on empty.",
    peerTakeaway:
      "Protect weekly rest, prayer, and supervision so your care stays steady over time.",
  },
  {
    id: "insp-5",
    category: "Grace & Presence",
    title: "Gentleness With Bruised Reeds",
    scriptureRef: "Isaiah 42:3 & Matthew 11:28–30",
    reflection:
      "Christ's yoke is gentle and unburdening. When someone feels fragile, ashamed, or overwhelmed, gentleness builds safety far faster than pressure.",
    prayerToJesus:
      "Lord Jesus, shape my words and spirit with your gentleness so weary hearts feel safe, welcomed, and unhurried.",
    peerTakeaway:
      "Honor choice, move at a gentle pace, and never force opening up before trust is ready.",
  },
  {
    id: "insp-6",
    category: "Strength & Hope",
    title: "Peace That Holds Through the Storm",
    scriptureRef: "John 14:27 & Mark 4:39",
    reflection:
      "Crisis and heavy emotions can shake a room fast. Anchoring yourself in the peace of Jesus helps you stay calm, clear, and faithful when safety matters most.",
    prayerToJesus:
      "Jesus, give me your steady peace in moments of distress so I can stay calm, compassionate, and clear in supporting a peer safely.",
    peerTakeaway:
      "Stay grounded, keep safety clear, and follow crisis support steps with calm care.",
  },
];

const CATEGORIES: Array<"All" | InspirationCard["category"]> = [
  "All",
  "Grace & Presence",
  "Stillness & Prayer",
  "Strength & Hope",
  "Rest & Renewal",
];

export function SpiritualInspirationsPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | InspirationCard["category"]
  >("All");
  const [featuredId, setFeaturedId] = useState<string>(INSPIRATIONS[0].id);
  const [savedId, setSavedId] = useState<string | null>(null);

  const { progress, saveLessonNote } = useStudentProgress();

  const visibleCards = useMemo(() => {
    if (selectedCategory === "All") return INSPIRATIONS;
    return INSPIRATIONS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const featuredCard = useMemo(
    () =>
      INSPIRATIONS.find((item) => item.id === featuredId) ?? visibleCards[0] ?? INSPIRATIONS[0],
    [featuredId, visibleCards]
  );

  const handleShuffle = () => {
    const pool = visibleCards.length > 0 ? visibleCards : INSPIRATIONS;
    const candidates = pool.filter((item) => item.id !== featuredCard.id);
    const next =
      candidates[Math.floor(Math.random() * candidates.length)] ?? pool[0];
    setFeaturedId(next.id);
  };

  const handleSaveToJournal = async (card: InspirationCard) => {
    const journalKey = "inspirations-log";
    const existing = progress?.lessonNotes?.[journalKey]?.trim() ?? "";
    const entryBlock = [
      `[${card.title} — ${card.scriptureRef}]`,
      `Prayer: "${card.prayerToJesus}"`,
      `Takeaway: ${card.peerTakeaway}`,
    ].join("\n");

    const alreadySaved = existing.includes(card.title);
    const updated = alreadySaved
      ? existing
      : existing
      ? `${existing}\n\n${entryBlock}`
      : entryBlock;

    await saveLessonNote(journalKey, updated);
    setSavedId(card.id);
    window.setTimeout(() => setSavedId(null), 2200);
  };

  return (
    <div className="space-y-6">
      {/* Editorial Header Banner */}
      <section className="rounded-2xl bg-accent text-white p-7 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/85">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Christ-Centered Encouragement &amp; Prayer</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl leading-tight">
            Spiritual Inspirations
          </h1>
          <p className="text-white/80 text-sm sm:text-base max-w-2xl leading-relaxed">
            Short reflections, Scripture themes, and prayers to Jesus to anchor
            your heart before class, between study sessions, or ahead of peer
            support.
          </p>
        </div>

        <button
          type="button"
          onClick={handleShuffle}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-accent text-xs font-semibold hover:bg-white/95 transition cursor-pointer shrink-0 self-start md:self-auto"
        >
          <Shuffle className="w-4 h-4" />
          <span>Fresh Inspiration</span>
        </button>
      </section>

      {/* Spotlight Card */}
      <section className="bg-surface-elevated border border-border rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase px-2.5 py-0.5 rounded-lg bg-accent-soft text-accent font-medium">
              {featuredCard.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
              <BookOpen className="w-3.5 h-3.5 text-accent" />
              <span>{featuredCard.scriptureRef}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleSaveToJournal(featuredCard)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-border bg-surface hover:bg-white text-xs font-medium text-ink transition cursor-pointer"
          >
            {savedId === featuredCard.id ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                <span>Saved to Notes</span>
              </>
            ) : (
              <>
                <BookmarkPlus className="w-3.5 h-3.5 text-accent" />
                <span>Save to Notes</span>
              </>
            )}
          </button>
        </div>

        <div className="space-y-3">
          <h2 className="font-serif text-2xl sm:text-3xl text-ink">
            {featuredCard.title}
          </h2>
          <p className="text-sm sm:text-base text-ink/90 leading-relaxed max-w-3xl">
            {featuredCard.reflection}
          </p>
        </div>

        <div className="p-5 rounded-xl bg-accent-soft/70 border border-accent/20 space-y-3">
          <p className="font-serif italic text-lg sm:text-xl text-ink leading-relaxed">
            “{featuredCard.prayerToJesus}”
          </p>
          <div className="flex items-start gap-2 text-xs text-ink-muted pt-1 border-t border-accent/15">
            <HeartHandshake className="w-4 h-4 text-accent shrink-0 mt-0.5" />
            <span>
              <strong className="text-ink">Peer Support Takeaway:</strong>{" "}
              {featuredCard.peerTakeaway}
            </span>
          </div>
        </div>
      </section>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                active
                  ? "bg-accent text-white shadow-2xs"
                  : "bg-surface-elevated border border-border text-ink-muted hover:text-ink"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {visibleCards.map((card) => {
          const isFeatured = card.id === featuredCard.id;
          return (
            <article
              key={card.id}
              className={`bg-surface-elevated border rounded-2xl p-6 flex flex-col justify-between gap-5 shadow-2xs transition ${
                isFeatured ? "border-accent ring-1 ring-accent/25" : "border-border"
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase px-2.5 py-0.5 rounded-lg bg-accent-soft text-accent font-medium">
                    {card.category}
                  </span>
                  <span className="text-xs text-ink-muted">{card.scriptureRef}</span>
                </div>

                <h3 className="font-serif text-2xl text-ink">{card.title}</h3>
                <p className="text-sm text-ink/85 leading-relaxed">
                  {card.reflection}
                </p>
                <p className="font-serif italic text-sm text-ink bg-surface border border-border rounded-xl p-3.5">
                  “{card.prayerToJesus}”
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-border">
                <button
                  type="button"
                  onClick={() => setFeaturedId(card.id)}
                  className="text-xs font-medium text-accent hover:underline cursor-pointer"
                >
                  Focus card
                </button>

                <button
                  type="button"
                  onClick={() => handleSaveToJournal(card)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-accent text-white text-xs font-medium hover:opacity-95 transition cursor-pointer"
                >
                  {savedId === card.id ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="w-3.5 h-3.5" />
                      <span>Save Prayer</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}