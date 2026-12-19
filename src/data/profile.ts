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
        "I used JavaScript alongside Django on DungShip. Try changing a heading in the live editor.",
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
    name: "Hexagon A Level programme",
    detail: "I finished my Cambridge International A Levels in November 2026.",
  },
  { date: "2024", name: "Con Cuông High School" },
  { date: "2021–2024", name: "Nisai Global School" },
];
export const milestones = [
  {
    date: "Con Cuông High School",
    name: "Coding club founder and president",
    type: "Leadership",
    detail:
      "I started the Computer Science and Programming Club at my school. The school recognised my work leading the club.",
    file: "club",
    width: 1281,
    height: 915,
    alt: "Con Cuông High School’s recognition of Luong Tuan Dung as president of its Computer Science and Programming Club.",
  },
  {
    date: "23 February – 22 May 2026",
    name: "VNPT Con Cuông",
    type: "Internship",
    detail:
      "At the Con Cuông Telecommunications Center, I learned how businesses use digital signatures and electronic customs systems to manage imports and exports.",
    file: "vnpt",
    width: 1280,
    height: 1024,
    alt: "VNPT Nghệ An certificate of completion for Luong Tuan Dung’s three-month internship at Con Cuông Telecommunications Center.",
  },
  {
    date: "2022–2023",
    name: "The Kindness Scholarship",
    type: "Scholarship",
    detail:
      "When I was accepted into Nisai Global School, I received the British Consul General’s Kindness Scholarship for the 2022–2023 school year.",
    file: "scholarship",
    width: 2048,
    height: 1536,
    alt: "Nisai Global School acceptance and Kindness Scholarship award for Luong Tuan Dung for 2022–2023.",
  },
];
export const activities = [
  {
    title: "Happy Meal",
    art: "meal",
    caption: "January–June 2026",
    detail:
      "Through Suất ăn yêu thương, I helped raise funds and hand out meals to people receiving dialysis at Tây Nam Nghệ An Regional General Hospital.",
    document: { file: "happy-meal", width: 1402, heading: 438, body: 599 },
    alt: "Hospital certificate recognising Luong Tuan Dung’s participation in Suất ăn yêu thương from January through June 2026.",
  },
  {
    title: "Table tennis",
    art: "rally",
    alt: "An illustration of a red paddle and white ball on a blue table.",
    caption: "Cuong Binh club",
    detail:
      "I practise with the club and take part in table tennis competitions.",
  },
  {
    title: "Gosinga meditation",
    art: "meditation",
    caption: "1–9 June 2024",
    detail:
      "I spent nine days at Quang Phúc Pagoda in Hanoi completing a Gosinga meditation course.",
    document: { file: "gosinga", width: 960, heading: 575, body: 620 },
    alt: "Gosinga certificate for Luong Tuan Dung’s nine-day meditation course at Quang Phúc Pagoda.",
  },
];
