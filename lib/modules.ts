export type ModuleResource = {
  title: string
  type: "reading" | "video"
  duration: string
  url: string
}

export type Module = {
  slug: string
  title: string
  description: string
  level: "Beginner" | "Intermediate" | "Advanced"
  readTime: string
  progress: number
  stats: {
    readings: number
    videos: number
    checklist: number
    quizQuestions: number
  }
  resources: ModuleResource[]
  checklist: { id: string; text: string }[]
}

export const modules: Module[] = [
  {
    slug: "earthquake",
    title: "Earthquake Safety",
    description: "Drop, Cover, and Hold On basics with a plan for home and work.",
    level: "Beginner",
    readTime: "10 min",
    progress: 0,
    stats: { readings: 3, videos: 1, checklist: 5, quizQuestions: 5 },
    resources: [
      { title: "Drop, Cover, Hold On", type: "reading", duration: "3 min", url: "#" },
      { title: "Securing Heavy Furniture", type: "reading", duration: "4 min", url: "#" },
      { title: "Emergency Kit Essentials", type: "reading", duration: "3 min", url: "#" },
      { title: "When the Shaking Starts (Demo)", type: "video", duration: "2 min", url: "#" },
    ],
    checklist: [
      { id: "eq1", text: "Assemble a 72‑hour emergency kit" },
      { id: "eq2", text: "Identify safe spots in each room" },
      { id: "eq3", text: "Secure tall furniture and appliances" },
      { id: "eq4", text: "Create a family contact plan" },
      { id: "eq5", text: "Practice Drop, Cover, Hold On" },
    ],
  },
  {
    slug: "fire",
    title: "Fire Safety",
    description: "Prevent, detect, and escape safely with a home fire drill.",
    level: "Beginner",
    readTime: "12 min",
    progress: 0,
    stats: { readings: 2, videos: 2, checklist: 4, quizQuestions: 6 },
    resources: [
      { title: "Kitchen Fire Prevention", type: "reading", duration: "5 min", url: "#" },
      { title: "Using an Extinguisher (PASS)", type: "video", duration: "3 min", url: "#" },
      { title: "Smoke Alarm Placement", type: "reading", duration: "4 min", url: "#" },
      { title: "Two‑Minute Drill", type: "video", duration: "2 min", url: "#" },
    ],
    checklist: [
      { id: "fi1", text: "Test smoke alarms" },
      { id: "fi2", text: "Plan two exits per room" },
      { id: "fi3", text: "Keep extinguishers accessible" },
      { id: "fi4", text: "Practice family fire drill" },
    ],
  },
  {
    slug: "flood",
    title: "Flood Preparedness",
    description: "Understand flood alerts, routes, and go‑bag essentials.",
    level: "Beginner",
    readTime: "8 min",
    progress: 0,
    stats: { readings: 2, videos: 1, checklist: 3, quizQuestions: 4 },
    resources: [
      { title: "Understanding Flood Alerts", type: "reading", duration: "4 min", url: "#" },
      { title: "Turn Around, Don’t Drown", type: "video", duration: "2 min", url: "#" },
      { title: "Go‑Bag Checklist", type: "reading", duration: "4 min", url: "#" },
    ],
    checklist: [
      { id: "fl1", text: "Save local evacuation routes" },
      { id: "fl2", text: "Waterproof important documents" },
      { id: "fl3", text: "Pack spare chargers in go‑bag" },
    ],
  },
  {
    slug: "first-aid",
    title: "First Aid Basics",
    description: "Stabilize safely until professional help arrives.",
    level: "Beginner",
    readTime: "9 min",
    progress: 0,
    stats: { readings: 3, videos: 1, checklist: 4, quizQuestions: 5 },
    resources: [
      { title: "Scene Safety & PPE", type: "reading", duration: "3 min", url: "#" },
      { title: "Bleeding Control", type: "reading", duration: "3 min", url: "#" },
      { title: "Recovery Position", type: "reading", duration: "3 min", url: "#" },
      { title: "Using a First Aid Kit", type: "video", duration: "2 min", url: "#" },
    ],
    checklist: [
      { id: "fa1", text: "Stock a basic first aid kit" },
      { id: "fa2", text: "Learn how to call for help effectively" },
      { id: "fa3", text: "Practice recovery position" },
      { id: "fa4", text: "Know allergy and medication info" },
    ],
  },
]
