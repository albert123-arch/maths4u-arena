import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmPositionForcesDeck} from "@/lib/public-fm-position-dependent-forces-deck";

export const metadata:Metadata={
  title:fmPositionForcesDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Test work against position, choose a physical velocity branch and identify inaccessible points before a later algebraic root.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmPositionForcesDeck}/>;
}
