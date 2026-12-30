import { RefreshServices } from '../refresh-experience.directory';
import TeamFilm from "../TeamFilm";


export const metadata={title:'Services',description:"Choose a focused administrative role around the work your team does every week. We help define priorities, systems, handoffs, and a practical review rhythm.",alternates:{canonical:'/services'}};

export default function ServicesPage() {
  return <main data-typography-page="services"><RefreshServices /><TeamFilm page="services" />
</main>;
}
