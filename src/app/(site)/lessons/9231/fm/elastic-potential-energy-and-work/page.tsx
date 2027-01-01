import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmElasticWorkDeck} from "@/lib/public-fm-elastic-potential-energy-and-work-deck";

export const metadata:Metadata={
  title:fmElasticWorkDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Read signed areas, compare slack cords and compressed springs, and account for both elastic and gravitational potential.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmElasticWorkDeck}/>;
}
