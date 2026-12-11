import {Catalog} from './ServiceCollection';
import {RefreshServices} from '../refresh-experience.directory';
export const metadata={title:'Services',description:"Choose a focused administrative role around the work your team does every week. We help define priorities, systems, handoffs, and a practical review rhythm.",alternates:{canonical:'/services'}};
export default function Services(){return <main><RefreshServices/><></></main>;}
