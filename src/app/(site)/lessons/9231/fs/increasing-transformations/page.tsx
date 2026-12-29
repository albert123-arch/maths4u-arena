import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsIncreasingDeck} from "@/lib/public-fs-increasing-transformations-deck";

export const metadata:Metadata={
  title:fsIncreasingDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Map endpoints, invert inequalities and transport cumulative probabilities through increasing rules. Differentiate the CDF for powers, roots and logarithms.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsIncreasingDeck}/>;
}
