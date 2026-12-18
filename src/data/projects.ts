export const projects = [
  {
    slug: "thu-dental",
    screenshot: "/images/projects/thu-dental-watercolour.png",
    title: "Thu Dental Clinic",
    category: "Clinic website",
    description:
      "I built a Vietnamese website for a dental clinic in Con Cuông. Patients can look up a treatment, check its price and contact the clinic from their phone.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    url: "https://www.nhakhoabacsithu.io.vn/",
    action: "Visit the clinic website",
    alt: "The Vietnamese homepage of Nha Khoa Bác Sĩ Thu with a watercolour illustration of a dentist and a young patient.",
    question: "Finding prices on a phone",
    notes: [
      [
        "Before a visit",
        "For a first visit, the clinic’s address and opening hours matter as much as the treatments. I put the hours, street address and Zalo contact together just below the introduction.",
      ],
      [
        "Finding a price on a phone",
        "I placed “Xem bảng giá” (View prices) next to “Gọi đặt lịch” (Call to book). On a phone, patients can check prices without opening the menu.",
      ],
      [
        "Making an enquiry",
        "The clinic handles bookings by phone and Zalo. I kept the booking link close to the service information so patients can ask about a treatment while they’re reading about it.",
      ],
    ],
  },
  {
    slug: "dungship",
    screenshot: "/images/projects/dungship.png",
    title: "DungShip",
    category: "Publishing platform",
    description:
      "A publishing platform inspired by Fireship. I built it in Django so authors could write programming tutorials in Markdown.",
    stack: ["Python", "Django", "JavaScript", "Markdown"],
    url: "https://github.com/DungLoveCode/django-dungship",
    action: "View source on GitHub",
    alt: "DungShip’s dark homepage with its featured video and coding tutorial navigation.",
    question: "How Markdown becomes a lesson",
    notes: [
      [
        "Writing for developers",
        "Fireship got me interested in the publishing side of programming tutorials. I used Python and Django to build DungShip, where a writer can sign in and put a lesson online.",
      ],
      [
        "From Markdown to a lesson",
        "I chose Markdown for the parts that change with each tutorial, like the explanation and the code. That lets an author add a section without editing the page template or repeating the site navigation.",
      ],
      [
        "Behind the articles",
        "I used Django’s authentication system for sign-in and its models to store accounts and articles. The part that tied it together was the relationship between a piece of writing and the person who published it.",
      ],
    ],
  },
  {
    slug: "quiet-interval",
    screenshot: "/images/projects/quiet-interval.png",
    title: "Quiet Interval",
    category: "Study tool",
    description:
      "A Pomodoro timer for studying. Count down a focus session or let the stopwatch run, then look back at your study time.",
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL"],
    url: "https://quiet-interval-inky.vercel.app/",
    action: "Open Quiet Interval",
    alt: "Quiet Interval’s 25-minute timer and study settings over the Lily Pond wallpaper.",
    question: "How I avoid counting a session twice",
    notes: [
      [
        "Two ways to focus",
        "Sometimes I want to study for 25 minutes. Other times I want to work until I’ve solved a problem and see how long it took. I built a countdown for the first kind of session and a stopwatch for the second. Both survive a page reload.",
      ],
      [
        "Counting a session once",
        "A finished timer can send the same save request twice if the first response gets lost. I keep a short-lived receipt for each save so a retry won’t add the same minutes to the total twice.",
      ],
      [
        "Tracking time",
        "Guests can use the timer without an account. For signed-in users, the app separates study and work totals and shows them for today, the last seven days and all time. I used PostgreSQL to keep those totals without storing a permanent log of every session.",
      ],
    ],
  },
] as const;
