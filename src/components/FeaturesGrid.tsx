const features = [
  {
    icon: "⚡",
    title: "Blazing fast deploys",
    description: "Ship in seconds, not minutes. Atomic deployments with instant rollback keep your team moving.",
  },
  {
    icon: "🔒",
    title: "Enterprise security",
    description: "SOC 2 Type II certified with end-to-end encryption, SSO, and granular access controls built in.",
  },
  {
    icon: "📊",
    title: "Real-time analytics",
    description: "Track performance, errors, and user behaviour from a single unified dashboard.",
  },
  {
    icon: "🤝",
    title: "Team collaboration",
    description: "Shared workspaces, comments, and approval workflows — everything your team needs to stay aligned.",
  },
  {
    icon: "🔌",
    title: "100+ integrations",
    description: "Connect your favourite tools — GitHub, Slack, Jira, Datadog, and many more — in one click.",
  },
  {
    icon: "🌍",
    title: "Global edge network",
    description: "Deploy to 35+ regions worldwide. Your users get sub-50 ms latency no matter where they are.",
  },
];

export default function FeaturesGrid() {
  return (
    <section id="features" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Everything you need to ship
          </h2>
          <p className="mx-auto max-w-xl text-lg text-gray-500">
            Purpose-built features that eliminate toil and let your team focus on what matters.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-gray-100 bg-gray-50 p-8 transition-shadow hover:shadow-lg"
            >
              <div className="mb-4 text-4xl">{f.icon}</div>
              <h3 className="mb-2 text-lg font-bold text-gray-900">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
