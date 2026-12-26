import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amMidpointsDeck} from "@/lib/public-am-midpoints-deck";

export const metadata:Metadata={
  title:amMidpointsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Calculate exact distances, find missing endpoints, investigate points at a fixed distance and construct the symmetry axis of an isosceles triangle.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amMidpointsDeck}/>;
}
