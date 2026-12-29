import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1SpaceAnglesDeck} from "@/lib/public-fp1-angles-in-space-deck";

export const metadata:Metadata={
  title:fp1SpaceAnglesDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Turn lines and planes in 3D, find inclinations from projections and normals and check both solutions to an inverse angle problem.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1SpaceAnglesDeck}/>;
}
