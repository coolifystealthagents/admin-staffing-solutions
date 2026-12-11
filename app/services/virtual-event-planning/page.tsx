import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Virtual Event Planning Support", "description": "The work includes coordinate event schedules and participant communications, manage virtual event platforms and technical support.", "alternates": {"canonical": "https://adminstaffingsolutions.com/services/virtual-event-planning"}, "openGraph": {"images": ["https://adminstaffingsolutions.com/service-photos/virtual-event-planning.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="virtual-event-planning")!; return <Landing s={s}/>}
