import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {bivariateDeck} from "@/lib/public-bivariate-data-deck";

export const metadata:Metadata={
  title:bivariateDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Plot paired observations, investigate positive, negative and zero correlation and move a line of best fit to make predictions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={bivariateDeck}/>;
}
