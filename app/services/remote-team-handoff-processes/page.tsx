import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Remote Team Handoff Process Management", "description": "The work includes detailed remote team handoff checklist, training session for outgoing and incoming teams.", "alternates": {"canonical": "https://adminstaffingsolutions.com/services/remote-team-handoff-processes"}, "openGraph": {"images": ["https://adminstaffingsolutions.com/service-photos/remote-team-handoff-processes.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="remote-team-handoff-processes")!; return <Landing s={s}/>}
