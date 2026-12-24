import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {ratioSharesDeck} from "@/lib/public-s7-sharing-in-a-ratio-deck";

export const metadata:Metadata={
  title:ratioSharesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Divide a total in a two-part ratio, work back from a difference and decide when a whole-object split is possible.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={ratioSharesDeck}/>;
}
