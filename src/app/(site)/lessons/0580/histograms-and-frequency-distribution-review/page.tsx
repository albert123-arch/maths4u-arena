import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {distributionsReviewDeck} from "@/lib/public-frequency-distribution-review-deck";

export const metadata:Metadata={
  title:distributionsReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Use linked histograms, cumulative polygons and sector angles to check the same grouped data.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={distributionsReviewDeck}/>;
}
