import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2HyperbolicIdentitiesDeck} from "@/lib/public-fp2-hyperbolic-identities-deck";

export const metadata:Metadata={
  title:fp2HyperbolicIdentitiesDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Prove three hyperbolic identities, keep missing inputs, choose the right sign and test a proposed formula.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2HyperbolicIdentitiesDeck}/>;
}
