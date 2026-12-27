import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1MirrorsDeck} from "@/lib/public-p1-mirrors-deck";

export const metadata:Metadata={
  title:p1MirrorsDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Reflect graphs in the line y = x. Trace point pairs at equal scales, select an inverse branch and swap endpoints, intercepts and asymptotes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1MirrorsDeck}/>;
}
