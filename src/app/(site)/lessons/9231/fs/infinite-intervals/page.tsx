import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsInfiniteDeck} from "@/lib/public-fs-infinite-intervals-deck";

export const metadata:Metadata={
  title:fsInfiniteDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Explore unbounded densities through finite integrals. Compare visible and omitted tails, test a moment limit and join two branches across an infinite support.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsInfiniteDeck}/>;
}
