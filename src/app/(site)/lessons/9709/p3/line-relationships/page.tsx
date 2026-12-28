import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3LineRelationshipsDeck} from "@/lib/public-p3-line-relationships-deck";

export const metadata:Metadata={
  title:p3LineRelationshipsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Classify lines in three dimensions, test a proposed intersection in every coordinate and explore changing directions and cuboid edges.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3LineRelationshipsDeck}/>;
}
