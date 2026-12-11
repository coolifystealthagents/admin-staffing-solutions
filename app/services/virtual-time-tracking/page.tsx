import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Virtual Time Tracking Solutions", "description": "The work includes implementing virtual time tracking tools and generating detailed work hour reports.", "alternates": {"canonical": "https://adminstaffingsolutions.com/services/virtual-time-tracking"}, "openGraph": {"images": ["https://adminstaffingsolutions.com/service-photos/virtual-time-tracking.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="virtual-time-tracking")!; return <Landing s={s}/>}
