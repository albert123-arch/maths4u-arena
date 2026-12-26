import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amStraightLinesDeck} from "@/lib/public-am-straight-lines-deck";

export const metadata:Metadata={
  title:amStraightLinesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Build equations from points, interpret gradients and intercepts in a water experiment and calculate exact intersections of straight lines.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amStraightLinesDeck}/>;
}
