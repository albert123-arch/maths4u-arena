import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {netFacesDeck} from "@/lib/public-s7-calculating-the-surface-area-of-cubes-and-cuboids-deck";

export const metadata:Metadata={
  title:netFacesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Match opposite faces on a rotatable box and its net, remove a lid, and work out the paint for a given number of coats.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={netFacesDeck}/>;
}
