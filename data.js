/**
 * Add or edit classes and flashcards here.
 *
 * Each card can have:
 * - word (required): The correct word shown on the back + pronounced by the speaker.
 * - definition (optional): Text shown on the front.
 * - image (optional): Image URL or relative path (e.g. "images/apple.jpg") shown on the front.
 * - example (optional): Example sentence shown on the back under the word.
 * - lang (optional): Speech language code (defaults to "en-US").
 */
const CLASSES_DATA = [
  {
    id: "english-a1-unit1",
    name: "English A1 — Everyday Objects",
    description: "Basic nouns for beginners",
    cards: [
      {
        word: "Umbrella",
        definition: "A folding device used to protect yourself from rain or sun.",
        image: "https://images.unsplash.com/photo-1517685352821-92cf88aee5a5?auto=format&fit=crop&w=600&q=80",
        example: "Take an umbrella, it looks like it's going to rain."
      },
      {
        word: "Backpack",
        definition: "A bag with two straps that you carry on your back.",
        example: "She put her books and laptop into her backpack."
      },
      {
        word: "Compass",
        definition: "An instrument with a magnetic needle used for finding direction.",
        image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=600&q=80",
        example: "Always carry a compass when hiking in the mountains."
      }
    ]
  },
  {
    id: "business-english-meetings",
    name: "Business English — Meetings",
    description: "Useful vocabulary for workplace discussions",
    cards: [
      {
        word: "Agenda",
        definition: "A list of topics or items to be discussed at a formal meeting.",
        example: "Let's move on to the next item on the agenda."
      },
      {
        word: "Consensus",
        definition: "A general agreement among all members of a group.",
        example: "After two hours of discussion, the team reached a consensus."
      },
      {
        word: "Deadline",
        definition: "The latest time or date by which something must be completed.",
        example: "We need to finish the report before Friday's deadline."
      }
    ]
  }
];
