import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmBeamsDeck} from "@/lib/public-fm-beams-hinges-and-reactions-deck";

export const metadata:Metadata={
  title:fmBeamsDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Balance beams, resolve hinge forces and determine permissible load positions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmBeamsDeck}/>;
}
