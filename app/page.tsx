import { RefreshHome } from './refresh-experience';
import TeamFilm from "./TeamFilm";

export const metadata={alternates:{canonical:'/'}};
export default function Home(){return <main data-typography-page="home"><RefreshHome/><TeamFilm page="home" />
</main>;}
