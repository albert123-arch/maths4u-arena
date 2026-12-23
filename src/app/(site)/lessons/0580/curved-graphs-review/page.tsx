import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {curvedReviewDeck} from "@/lib/public-curved-graphs-review-deck";

export const metadata:Metadata={
  title:curvedReviewDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Review 0580 Core and Extended graphs with four coordinated sketches, a gateway, intersections, derivatives and tangent rates on a mass curve.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={curvedReviewDeck}/>;
}
