export type Universe = {
  tag: string
  souls: string
}

export type Question = {
  id: string
  title: string
  date: string
  likes: number
  comments: number
  shares: number
  label?: string
}

export type FeedPost = {
  id: string
  name: string
  personality: string
  sign: string
  duoTag: string
  award: string
  content: string
  likes: number
  comments: number
  shares: number
  saved: number
  daysAgo: number
  media?: {
    type: "image" | "gif"
    url: string
    alt: string
  }
}

export type CommunityHighlight = {
  title: string
  description: string
  cta: string
}

export const universes: Universe[] = [
  { tag: "#music", souls: "12M souls" },
  { tag: "#gaming", souls: "11M souls" },
  { tag: "#movies", souls: "9.3M souls" },
  { tag: "#anime", souls: "7.8M souls" },
  { tag: "#food", souls: "7.3M souls" },
  { tag: "#memes", souls: "5M souls" },
  { tag: "#outdoors", souls: "4.4M souls" },
  { tag: "#art", souls: "3.1M souls" },
  { tag: "#technology", souls: "3.1M souls" },
  { tag: "#animals", souls: "3M souls" },
  { tag: "#books", souls: "2.9M souls" },
  { tag: "#learning", souls: "2.4M souls" },
  { tag: "#history", souls: "2.3M souls" },
  { tag: "#psychology", souls: "2.3M souls" },
  { tag: "#culture", souls: "2.2M souls" },
  { tag: "#science", souls: "1.9M souls" },
  { tag: "#videos", souls: "1.8M souls" },
  { tag: "#languages", souls: "1.3M souls" },
  { tag: "#philosophy", souls: "1.2M souls" },
  { tag: "#fitness", souls: "944K souls" },
]

export const featuredQuestion: Question = {
  id: "featured",
  title:
    "What would you choose: a relationship full of adventures or a peaceful one?",
  date: "11/7/2025",
  likes: 595,
  comments: 4071,
  shares: 0,
  label: "Question of the Day",
}

export const relatedQuestions: Question[] = [
  {
    id: "r1",
    title:
      "Would you mind if your partner was a little clingy like always wanting your attention? or a bit possessive?",
    date: "11/24/2025",
    likes: 235,
    comments: 1154,
    shares: 0,
    label: "Question of the Day",
  },
  {
    id: "r2",
    title: "What is the best authentic foreign food have you tried?",
    date: "11/23/2025",
    likes: 325,
    comments: 3007,
    shares: 0,
    label: "Question of the Day",
  },
  {
    id: "r3",
    title:
      "Are smoking or drinking habits important to you when it comes to dating?",
    date: "11/22/2025",
    likes: 520,
    comments: 3905,
    shares: 0,
    label: "Question of the Day",
  },
  {
    id: "r4",
    title: "Does religion matter to you when it comes to dating?",
    date: "11/21/2025",
    likes: 412,
    comments: 2680,
    shares: 0,
    label: "Question of the Day",
  },
]

export const feedPosts: FeedPost[] = [
  {
    id: "p1",
    name: "Phoebe",
    personality: "INFJ",
    sign: "Aquarius",
    duoTag: "2+1",
    award: "1 Award",
    content: "A healthy relationship requires both adventure and peace. 💕",
    likes: 291,
    comments: 19,
    shares: 17,
    saved: 5,
    daysAgo: 17,
    media: {
      type: "gif",
      url: "https://media.tenor.com/T8eUDtb8KcUAAAAM/you-guys.gif",
      alt: "Shaq reacting with spicy caption",
    },
  },
  {
    id: "p2",
    name: "Kostas",
    personality: "ENFJ",
    sign: "Aquarius",
    duoTag: "1+1",
    award: "2 Awards",
    content:
      "Adventure seasons are fun, but I’m happiest when life feels calm and safe.",
    likes: 187,
    comments: 8,
    shares: 6,
    saved: 3,
    daysAgo: 19,
  },
  {
    id: "p3",
    name: "Maya",
    personality: "INTP",
    sign: "Virgo",
    duoTag: "3+1",
    award: "Top Comment",
    content:
      "Peaceful doesn’t mean boring. It means trusting each other enough to rest.",
    likes: 245,
    comments: 13,
    shares: 9,
    saved: 4,
    daysAgo: 22,
  },
  {
    id: "p4",
    name: "Andre",
    personality: "ENTP",
    sign: "Gemini",
    duoTag: "1+1",
    award: "Spark Award",
    content: "Why not both? Plan the adventure, build the nest, repeat.",
    likes: 330,
    comments: 41,
    shares: 23,
    saved: 9,
    daysAgo: 25,
  },
]

export const communityHighlight: CommunityHighlight = {
  title: "Questions Community",
  description: "The questions community, chat, and discussion.",
  cta: "Join Now",
}
