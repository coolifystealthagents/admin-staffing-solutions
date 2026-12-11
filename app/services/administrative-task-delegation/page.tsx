import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Administrative Task Delegation Support", "description": "The work includes task assignment frameworks and tracking, performance monitoring and reporting.", "alternates": {"canonical": "https://adminstaffingsolutions.com/services/administrative-task-delegation"}, "openGraph": {"images": ["https://adminstaffingsolutions.com/service-photos/administrative-task-delegation.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="administrative-task-delegation")!; return <Landing s={s}/>}
