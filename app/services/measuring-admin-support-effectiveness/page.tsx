import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Measuring Admin Support Effectiveness", "description": "The work includes admin support performance metrics dashboard, detailed effectiveness evaluation report.", "alternates": {"canonical": "https://adminstaffingsolutions.com/services/measuring-admin-support-effectiveness"}, "openGraph": {"images": ["https://adminstaffingsolutions.com/service-photos/measuring-admin-support-effectiveness.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="measuring-admin-support-effectiveness")!; return <Landing s={s}/>}
