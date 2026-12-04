/** Family Legacy preview catalogue. Keep unpublished titles and prices clearly provisional. */
export const FAMILY_LEGACY = [
  {
    "id": "the-woman-before-mom",
    "title": "The Woman Before Mom",
    "audience": "Mother",
    "color": "#075B59",
    "description": "Before she became Mom, she had a world of her own. Preserve her ambitions, friendships and the everyday choices that shaped her life.",
    "volume": 1
  },
  {
    "id": "the-man-before-dad",
    "title": "The Man Before Dad",
    "audience": "Father",
    "color": "#0B2E6B",
    "description": "Before he became Dad, he was learning, exploring and finding his way. Preserve his stories, quiet joys, work and life lessons.",
    "volume": 2
  },
  {
    "id": "her-lifetime-of-memories",
    "title": "Her Lifetime of Memories",
    "audience": "Grandmother",
    "color": "#395F48",
    "description": "Gather the places, people, traditions and changing world that Grandma remembers, at her own pace.",
    "volume": 3
  },
  {
    "id": "a-life-worth-remembering",
    "title": "A Life Worth Remembering",
    "audience": "Grandfather",
    "color": "#963D24",
    "description": "Make space for Grandpa’s discoveries, skills, friendships and the ordinary moments that became extraordinary with time.",
    "volume": 4
  },
  {
    "id": "the-stories-that-connect-us",
    "title": "The Stories That Connect Us",
    "audience": "Family history",
    "color": "#6B1236",
    "description": "Record the voices, places, rituals and journeys that connect your family, including chosen family.",
    "volume": 5
  },
  {
    "id": "your-first-thousand-days",
    "title": "Your First Thousand Days",
    "audience": "Early childhood",
    "color": "#654B96",
    "description": "Record a child’s arrival, changing routines, first words, play and growing personality at their own pace.",
    "volume": 6
  }
] as const;
export const FAMILY_LEGACY_LINKS: Record<string, {paperback?: string; hardcover?: string; digital?: string}> = {};
