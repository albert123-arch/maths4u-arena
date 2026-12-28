import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1ForceDiagramsDeck} from "@/lib/public-m1-force-diagrams-deck";

export const metadata:Metadata={
  title:m1ForceDiagramsDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Draw forces on one body, distinguish contact forces and tensions, test equilibrium and identify a pair of forces in Newton’s third law.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1ForceDiagramsDeck}/>;
}
