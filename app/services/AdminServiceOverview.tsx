import ServiceOverview, { ServiceClosing } from './ServiceOverview';

export default function AdminServiceOverview() {
  return (
    <ServiceOverview
      heading="Administrative support where your team needs it."
      intro="Build a focused role around calendars, records, communications and recurring coordination. Define the priorities, systems and handoffs that will make your working day run more smoothly."
      directoryTitle="Explore administrative services"
      directoryIntro="Find support by the responsibility you need to delegate."
      scopeTitle="Give routine work a dependable owner."
      scopeIntro="Start with the recurring friction in your day. Establish a clear finish line and a named reviewer so requests can move through your existing systems."
      faqIntro="Consider the workload, tools and review process before committing to a role."
      hero={{"src": "/refresh-20261112/7693733-20261114-800.webp", "alt": "Two colleagues reviewing an office document", "width": 1800, "height": 1200, "srcSet": "/refresh-20261112/7693733-20261114-640.webp 640w, /refresh-20261112/7693733-20261114-800.webp 800w, /refresh-20261112/7693733-20261114-1000.webp 1000w, /refresh-20261112/7693733-20261114.webp 1800w"}}
      scope={[
    { title: "Day-to-day coordination", body: "Organize calendars, inboxes, meeting notes, travel arrangements and routine vendor follow-ups around your team’s priorities." },
    { title: "Records and handoffs", body: "Maintain approved files, trackers, request queues and status updates. Agree on where each task is recorded and what a completed handoff includes." },
    { title: "Decisions and approvals", body: "Your authorized team retains business policy, commitments, sensitive access and exceptions. The assistant flags decisions and prepares the information your reviewer needs." },
  ]}
      workflow={[
    { title: "Define the role", body: "Share typical requests, deadlines, working hours and the systems involved." },
    { title: "Match the professional", body: "Discuss the skills and working style required for the responsibilities." },
    { title: "Establish the handoffs", body: "Agree on permissions, a completion checklist, the first tasks and escalation routes." },
    { title: "Review and refine", body: "Review early outputs with your named manager before expanding scope." },
  ]}
      questions={[
    { title: "Can we begin with one administrative service?", body: "Yes. A focused scope lets your team establish quality, communication and a working rhythm before adding related responsibilities." },
    { title: "Can support work in our existing systems?", body: "We discuss your tools and permissions when scoping the role. Your organization keeps account ownership and approves the required access." },
    { title: "Who reviews completed work?", body: "Agree on a completion checklist and choose a named reviewer. Inspect the first assignments together and use feedback to refine the process." },
    { title: "Which decisions stay with our team?", body: "Your team retains business policy, financial commitments, sensitive permissions and regulated decisions. The assistant handles agreed tasks and escalates exceptions." },
  ]}
      closing={<ServiceClosing title="Bring the work. We’ll help shape the team." body="Tell us what needs attention, how your team operates and where administrative support would make the biggest difference." />}
    />
  );
}
