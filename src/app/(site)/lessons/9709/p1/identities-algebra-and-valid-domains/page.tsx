import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1IdentitiesDeck} from "@/lib/public-p1-identities-deck";

export const metadata:Metadata={
  title:p1IdentitiesDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Derive the two basic identities, mark excluded inputs and test algebraic arguments with movable graphs and counterexamples.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1IdentitiesDeck}/>;
}
