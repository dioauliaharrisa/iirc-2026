// Tournament schedule. Bold rows are the non-game items (registration, breaks, ceremonies).
export const SCHEDULE = [
  {
    day: "Saturday, 5 December 2026",
    items: [
      ["08:30 - 08:50", "Registration", true],
      ["08:50 - 09:00", "Opening Speech", true],
      ["09:00 - 10:15", "1st Hanchan"],
      ["10:15 - 11:30", "2nd Hanchan"],
      ["11:30 - 12:30", "Lunch Break", true],
      ["12:30 - 13:45", "3rd Hanchan"],
      ["13:45 - 15:00", "4th Hanchan"],
      ["15:00 - 16:15", "5th Hanchan"],
      ["16:15 - 17:30", "6th Hanchan"],
      ["17:30 - 18:30", "Dinner Break", true],
      ["18:30 - 19:45", "7th Hanchan"],
      ["19:45 - 21:00", "8th Hanchan"],
    ],
  },
  {
    day: "Sunday, 6 December 2026",
    items: [
      ["09:00 - 10:15", "9th Hanchan"],
      ["10:15 - 11:30", "10th Hanchan"],
      ["11:30 - 12:30", "Lunch Break", true],
      ["12:30 - 13:45", "Semi-Final 1"],
      ["13:45 - 15:00", "Semi-Final 2"],
      ["15:00 - 16:15", "Final 1"],
      ["16:15 - 17:30", "Final 2"],
      ["17:30 - 18:00", "Closing Ceremony", true],
    ],
  },
] as { day: string; items: [string, string, boolean?][] }[];
