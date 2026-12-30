import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1PlaneMapsDeck} from "@/lib/public-fp1-rotations-reflections-deck";

export const metadata:Metadata={
  title:fp1PlaneMapsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Construct rotation and reflection matrices from unit images. Move a mirror, compare angles and track the orientation of a triangle.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1PlaneMapsDeck}/>;
}
