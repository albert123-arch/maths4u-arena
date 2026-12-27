import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1TangentLinesDeck} from "@/lib/public-p1-tangent-lines-deck";

export const metadata:Metadata={
  title:p1TangentLinesDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Construct a tangent or normal, find all contact points with a given gradient and recover a curve using a point and a direction.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1TangentLinesDeck}/>;
}
