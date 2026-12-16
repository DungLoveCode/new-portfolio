import {
  SiBootstrap,
  SiCss,
  SiDjango,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export const skills = [
  {
    label: "Write code",
    tools: [
      [
        "Python",
        SiPython,
        "My first programming language. I used it to build the publishing side of DungShip.",
        "dungship",
      ],
      [
        "JavaScript",
        SiJavascript,
        "I use JavaScript to respond to clicks and update what people see in the browser.",
        "dungship",
      ],
      [
        "TypeScript",
        SiTypescript,
        "I use TypeScript to describe the data my components expect, from a timer setting to a clinic service.",
        "quiet-interval",
      ],
    ],
  },
  {
    label: "Build interfaces",
    tools: [
      [
        "HTML",
        SiHtml5,
        "On the clinic site, I use headings to separate treatments and links to take patients to the booking options.",
        "thu-dental",
      ],
      [
        "CSS",
        SiCss,
        "On a phone, the clinic introduction sits above the dentist illustration. On a laptop, I put them side by side.",
        "thu-dental",
      ],
      [
        "React",
        SiReact,
        "In Quiet Interval, the timer display and controls change together as a session starts, pauses and ends.",
        "quiet-interval",
      ],
      [
        "Tailwind CSS",
        SiTailwindcss,
        "I used Tailwind to adapt the clinic’s navigation and page layouts to smaller screens.",
        "thu-dental",
      ],
      [
        "Bootstrap",
        SiBootstrap,
        "I use Bootstrap’s grid and ready-made controls to try out layouts quickly.",
        null,
      ],
    ],
  },
  {
    label: "Build applications",
    tools: [
      [
        "Next.js",
        SiNextdotjs,
        "I used Next.js for both a public clinic website and a study timer with signed-in accounts.",
        "quiet-interval",
      ],
      [
        "Django",
        SiDjango,
        "I used Django models and the ORM to connect authors with their articles in DungShip.",
        "dungship",
      ],
    ],
  },
] as const;

export const schools = [
  {
    date: "2024–2026",
    name: "Hexagon",
    detail: "I finished my Cambridge International A Levels in November 2026.",
  },
  { date: "2024", name: "THPT Con Cuông" },
  { date: "2021–2024", name: "Nisai Global School" },
];
export const milestones = [
  {
    date: "2026",
    name: "VNPT Con Cuong",
    type: "Internship",
    detail:
      "During my telecommunications internship, I learned about digital signatures, electronic customs clearance and the platforms used to manage imports and exports.",
  },
  {
    date: "2022",
    name: "The Kindness Scholarship",
    type: "Scholarship",
    detail:
      "I received the British Consul General’s Scholarship at Nisai Global School.",
  },
];
export const activities = [
  {
    title: "Table tennis",
    art: "rally",
    alt: "A paddle and ball above the white lines of a blue table.",
    detail:
      "I play table tennis and take part in competitions with Cuong Binh club.",
  },
  {
    title: "Community meals",
    art: "meal",
    alt: "Steam rising from a bowl of rice.",
    detail: "I helped raise funds for meals for people receiving hemodialysis.",
  },
  {
    title: "Meditation",
    art: "meditation",
    alt: "The sun reflected in ripples on still water.",
    detail: "I attended a meditation course at Gosinga.",
  },
  {
    title: "Music",
    art: "music",
    alt: "A record seen from above, with a blue paper label.",
    detail: "When I step away from my desk, I like to put on music.",
  },
];
