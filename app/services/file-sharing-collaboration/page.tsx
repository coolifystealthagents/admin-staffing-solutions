import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Virtual File Sharing and Collaboration", "description": "The work includes setup of secure virtual file sharing platforms, management of document access and permissions.", "alternates": {"canonical": "https://adminstaffingsolutions.com/services/file-sharing-collaboration"}, "openGraph": {"images": ["https://adminstaffingsolutions.com/service-photos/file-sharing-collaboration.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="file-sharing-collaboration")!; return <Landing s={s}/>}
