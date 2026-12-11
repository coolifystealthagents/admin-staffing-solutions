import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Virtual Onboarding Assistance", "description": "The work includes coordinating and schedule onboarding sessions and managing digital documentation and compliance forms.", "alternates": {"canonical": "https://adminstaffingsolutions.com/services/virtual-onboarding-support"}, "openGraph": {"images": ["https://adminstaffingsolutions.com/service-photos/virtual-onboarding-support.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="virtual-onboarding-support")!; return <Landing s={s}/>}
