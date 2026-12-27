import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1RadiansDeck} from "@/lib/public-p1-radians-deck";

export const metadata:Metadata={
  title:p1RadiansDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Bend a radius along an arc, convert exact angles, compare calculator units and trace signed rotations beyond one complete turn.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1RadiansDeck}/>;
}
