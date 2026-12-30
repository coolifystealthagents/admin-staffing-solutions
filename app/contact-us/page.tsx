import {ContactExperience} from '../inner-pages';

import {LeadForm} from '@/components/LeadForm';
import TeamFilm from "../TeamFilm";

export const metadata={title:'Contact Admin Staffing Solutions',description:'Book a free consultation with Admin Staffing Solutions. Tell us about your team and the support you need.',alternates:{canonical:'https://adminstaffingsolutions.com/contact-us'}};
export default function Contact(){return <><><ContactExperience><LeadForm source="contact-page-consultation" /></ContactExperience></>
<TeamFilm page="contact" /></>}
