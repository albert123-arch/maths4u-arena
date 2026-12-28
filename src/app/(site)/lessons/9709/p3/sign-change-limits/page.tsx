import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3SignLimitsDeck} from "@/lib/public-p3-sign-change-limits-deck";

export const metadata:Metadata={
  title:p3SignLimitsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Find hidden roots and test misleading sign changes with interactive graphs of touches, multiple crossings, poles and missing points.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3SignLimitsDeck}/>;
}
