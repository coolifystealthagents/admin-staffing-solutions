import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Best Practices for Admin Support", "description": "The work includes guidelines for effective administrative support, strategies to optimize administrative workflows.", "alternates": {"canonical": "https://adminstaffingsolutions.com/services/best-practices-for-admin-support"}, "openGraph": {"images": ["https://adminstaffingsolutions.com/service-photos/best-practices-for-admin-support.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="best-practices-for-admin-support")!; return <Landing s={s}/>}
