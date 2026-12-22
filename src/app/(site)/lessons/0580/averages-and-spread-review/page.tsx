import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {averagesReviewDeck} from "@/lib/public-averages-and-spread-review-deck";

export const metadata:Metadata={
  title:averagesReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review averages, spread and displays. Reconstruct missing values, compare travel times and build a histogram from unequal class widths.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={averagesReviewDeck}/>;
}
