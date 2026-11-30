
export type JournalSection = {
    heading: string;
    paragraphs: string[];
  };
  
  export type JournalArticle = {
    slug: string;
    category: string;
    date: string;
    readTime: string;
    title: string;
    excerpt: string;
    image: string;
    imageAlt: string;
    introduction: string;
    sections: JournalSection[];
  };
  
  export const journalArticles: JournalArticle[] = [
    {
      slug: "ultimate-festival-guide",
      category: "Festival Guides",
      date: "December 2026",
      readTime: "7 min read",
      title: "The ultimate guide to your next festival experience",
      excerpt:
        "From planning your journey to finding your place in the crowd, discover how to make every festival moment count.",
      image:
        "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&q=85",
      imageAlt: "Festival crowd enjoying a live music performance",
      introduction:
        "A great festival experience starts long before the first artist steps on stage. It is the anticipation, the planning, the people you bring along and the moments you never expected.",
      sections: [
        {
          heading: "Start with the experience",
          paragraphs: [
            "Every festival has its own identity. Some are built around massive headline performances, while others are about discovering emerging artists, exploring different stages and connecting with a community.",
            "Before choosing an event, think about the atmosphere you want. The right festival is not necessarily the biggest one. It is the one that gives you the experience you are looking for.",
          ],
        },
        {
          heading: "Plan ahead, stay flexible",
          paragraphs: [
            "Check the event schedule, venue information and travel options before departure. Keep your tickets accessible and make sure everyone in your group knows where to meet.",
            "At the same time, leave room for spontaneous discoveries. Some of the best festival memories happen when you step away from your original plan.",
          ],
        },
        {
          heading: "Make every moment count",
          paragraphs: [
            "Take breaks, stay hydrated and enjoy the people around you. A festival is more than a sequence of performances. It is a collection of shared experiences.",
            "The perfect festival is the one you remember long after the final song.",
          ],
        },
      ],
    },
    {
      slug: "perfect-event-day",
      category: "Event Essentials",
      date: "December 2026",
      readTime: "5 min read",
      title: "Everything you need for a perfect event day",
      excerpt:
        "A practical guide to preparing for an unforgettable live experience.",
      image:
        "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900&q=85",
      imageAlt: "Audience enjoying a live outdoor event",
      introduction:
        "The best event days feel effortless. A little preparation helps you spend less time worrying about logistics and more time enjoying the experience.",
      sections: [
        {
          heading: "Before you leave",
          paragraphs: [
            "Check your ticket, event details, venue location and entry requirements. Save your ticket somewhere you can access easily, including when your mobile connection is unreliable.",
            "Plan your journey in advance and allow extra time for transport, queues and entry checks.",
          ],
        },
        {
          heading: "Pack for the occasion",
          paragraphs: [
            "Check the event's official guidance before deciding what to bring. Comfortable clothing, suitable footwear and weather-appropriate essentials can make a real difference.",
            "Avoid carrying unnecessary items. Travelling light makes moving around a busy venue much easier.",
          ],
        },
        {
          heading: "Enjoy the experience",
          paragraphs: [
            "Stay aware of your surroundings, agree on a meeting point with friends and take breaks when needed.",
            "Most importantly, be present. The best memories are often the moments you did not plan.",
          ],
        },
      ],
    },
    {
      slug: "power-of-live-music",
      category: "Music & Culture",
      date: "December 2026",
      readTime: "6 min read",
      title: "Why live music brings people together",
      excerpt:
        "The energy, the connection and the shared moments that make live music special.",
      image:
        "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=900&q=85",
      imageAlt: "Live music performance with colourful stage lighting",
      introduction:
        "There is something unique about experiencing music together. Thousands of people can know the same lyrics, feel the same rhythm and share a moment that exists only once.",
      sections: [
        {
          heading: "A shared experience",
          paragraphs: [
            "Live music creates connections between people who might otherwise never meet. The crowd becomes part of the performance, responding to every beat and every unexpected moment.",
            "That collective energy is difficult to recreate anywhere else.",
          ],
        },
        {
          heading: "More than the performance",
          paragraphs: [
            "The journey to the venue, the conversations between sets and the excitement of discovering a new artist all become part of the experience.",
            "Music can turn an ordinary evening into a memory that stays with you for years.",
          ],
        },
        {
          heading: "Culture in motion",
          paragraphs: [
            "Festivals and live events bring different communities, sounds and creative ideas together. They give artists a space to connect with audiences and give audiences a reason to discover something new.",
            "That is the lasting power of live music: it makes people feel part of something bigger.",
          ],
        },
      ],
    },
  ];
  
  export function getJournalArticle(slug: string) {
    return journalArticles.find((article) => article.slug === slug);
  }
  