import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ScalarProductsDeck} from "@/lib/public-p3-scalar-products-deck";

export const metadata:Metadata={
  title:p3ScalarProductsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Calculate scalar products in space, compare vector and line angles and test perpendicularity and projections using rotatable diagrams.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ScalarProductsDeck}/>;
}
