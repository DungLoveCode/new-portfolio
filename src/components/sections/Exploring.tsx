export function Exploring() {
  return (
    <section className="notebook">
      <h2 className="section-title">Currently exploring</h2>
      <p className="text-primary font-bold mb-5">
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
    </section>
  );
}
