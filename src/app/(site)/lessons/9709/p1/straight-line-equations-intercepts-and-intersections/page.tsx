import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1StraightsDeck} from "@/lib/public-p1-straights-deck";

export const metadata:Metadata={
  title:p1StraightsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Build a straight line from points or a gradient, compare three equation forms, locate intercepts and find simultaneous solutions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1StraightsDeck}/>;
}
