import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {decimalCheckpointDeck} from "@/lib/public-s8-decimals-review-deck";

export const metadata:Metadata={
  title:decimalCheckpointDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Review decimal ordering, products, division and mental strategies, then decide which fabric offer gives the better price.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={decimalCheckpointDeck}/>;
}
