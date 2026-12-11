import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Remote Administrative Training Programs", "description": "The work includes develop customized training modules for remote admins, conduct virtual training sessions and workshops.", "alternates": {"canonical": "https://adminstaffingsolutions.com/services/admin-training-programs"}, "openGraph": {"images": ["https://adminstaffingsolutions.com/service-photos/admin-training-programs.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="admin-training-programs")!; return <Landing s={s}/>}
