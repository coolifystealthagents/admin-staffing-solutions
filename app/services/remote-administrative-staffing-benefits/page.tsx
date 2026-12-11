import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Benefits of Remote Administrative Staffing", "description": "The work includes detailed overview of remote administrative staffing benefits, case studies demonstrating cost and efficiency improvements.", "alternates": {"canonical": "https://adminstaffingsolutions.com/services/remote-administrative-staffing-benefits"}, "openGraph": {"images": ["https://adminstaffingsolutions.com/service-photos/remote-administrative-staffing-benefits.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="remote-administrative-staffing-benefits")!; return <Landing s={s}/>}
