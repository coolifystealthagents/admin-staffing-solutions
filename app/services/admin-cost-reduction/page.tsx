import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Remote Administrative Cost Reduction", "description": "The work includes analysis of current administrative costs, implementation of remote staffing solutions to reduce expenses.", "alternates": {"canonical": "https://adminstaffingsolutions.com/services/admin-cost-reduction"}, "openGraph": {"images": ["https://adminstaffingsolutions.com/service-photos/admin-cost-reduction.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="admin-cost-reduction")!; return <Landing s={s}/>}
