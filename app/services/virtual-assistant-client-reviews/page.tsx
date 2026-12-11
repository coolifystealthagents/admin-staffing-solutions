import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Virtual Assistant Client Feedback", "description": "The work includes client feedback collection framework, analysis report on client satisfaction trends.", "alternates": {"canonical": "https://adminstaffingsolutions.com/services/virtual-assistant-client-reviews"}, "openGraph": {"images": ["https://adminstaffingsolutions.com/service-photos/virtual-assistant-client-reviews.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="virtual-assistant-client-reviews")!; return <Landing s={s}/>}
