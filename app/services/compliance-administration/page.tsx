import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Remote Compliance Administration", "description": "The work includes monitor and update compliance documentation, ensure adherence to relevant regulations and policies.", "alternates": {"canonical": "https://adminstaffingsolutions.com/services/compliance-administration"}, "openGraph": {"images": ["https://adminstaffingsolutions.com/service-photos/compliance-administration.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="compliance-administration")!; return <Landing s={s}/>}
