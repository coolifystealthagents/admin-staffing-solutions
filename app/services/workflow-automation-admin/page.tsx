import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Remote Administrative Workflow Automation", "description": "The work includes assessment of current administrative workflows, design and implementation of automation solutions.", "alternates": {"canonical": "https://adminstaffingsolutions.com/services/workflow-automation-admin"}, "openGraph": {"images": ["https://adminstaffingsolutions.com/service-photos/workflow-automation-admin.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="workflow-automation-admin")!; return <Landing s={s}/>}
