import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {draftTrianglesDeck} from "@/lib/public-s8-constructions-deck";

export const metadata:Metadata={
  title:draftTrianglesDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Build triangles step by step with four sets of measurements. Experiment with compass arcs, angle bisectors and two triangle centres.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={draftTrianglesDeck}/>;
}
