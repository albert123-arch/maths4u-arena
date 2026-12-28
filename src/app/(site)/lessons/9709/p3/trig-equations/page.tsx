import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3TrigEquationsDeck} from "@/lib/public-p3-trig-equations-deck";

export const metadata:Metadata={
  title:p3TrigEquationsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Prove identities from one side, retain original domains and check transformed intervals and signs before accepting solutions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3TrigEquationsDeck}/>;
}
