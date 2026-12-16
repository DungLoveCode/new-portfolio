export function Exploring() {
  return (
    <section data-reveal="photo" className="notebook">
      <h2 className="section-title">Currently exploring</h2>
      <p className="text-primary font-mono text-sm mb-7">
        My questions about AI agents
      </p>
      <ol>
        {[
          "How does a coding agent pick the first file to open?",
          "When should an agent check the web?",
          "How can I follow an agent’s progress in a web app?",
        ].map((question, index) => (
          <li className="relative" key={question}>
            <span
              className="absolute right-full mr-6 font-mono text-sm text-primary"
              aria-hidden
            >
              0{index + 1}
            </span>
            {question}
          </li>
        ))}
      </ol>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 56"
        className="ml-auto mt-4 w-36 text-primary"
        stroke="currentColor"
        fill="none"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 48q53-36 24-5t27-7q-14 17 12 6l11-2M86 38l22-13L200 4q14 1 11 15l-92 22z" />
        <path d="m108 25 5 5 6 11m-6-11 78-18m-4-5q9 2 8 15M98 33l2 6-14-1z" />
      </svg>
    </section>
  );
}
