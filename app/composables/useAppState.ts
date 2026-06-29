export const useAppState = () =>
  useState('app-state', () => ({
    theme: 'dark' as 'light' | 'dark',

    events: [
      {
        id: 1,
        title: "Tech Meetup 2026",
        description: "A gathering of developers to talk about modern web technologies.",
        location: "Lucknow, India",
        date: "10 July 2026",
        type: "tech"
      },
      {
        id: 2,
        title: "Startup Pitch Night",
        description: "Pitch your ideas and meet potential investors.",
        location: "Delhi, India",
        date: "18 July 2026",
        type: "business"
      },
      {
        id: 3,
        title: "AI Workshop",
        description: "Learn how AI is shaping the future of web development.",
        location: "Online",
        date: "25 July 2026",
        type: "ai"
      }
    ]
  }))