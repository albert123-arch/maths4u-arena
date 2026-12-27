import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1MappingsDeck} from "@/lib/public-p1-mappings-deck";

export const metadata:Metadata={
  title:p1MappingsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Trace input and output arrows, test real domains and read ranges from open endpoints and turning points. Reverse a mapping and compose two rules.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1MappingsDeck}/>;
}
