import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsDecreasingDeck} from "@/lib/public-fs-decreasing-transformations-deck";

export const metadata:Metadata={
  title:fsDecreasingDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Reverse an inequality for a decreasing transformation. Compare a right tail with a lower CDF, check reciprocal scales and pair input and output percentiles.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsDecreasingDeck}/>;
}
