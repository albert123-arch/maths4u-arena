import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3CompoundAnglesDeck} from "@/lib/public-p3-compound-angles-deck";

export const metadata:Metadata={
  title:p3CompoundAnglesDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Use rotations and signed products to derive and apply sine, cosine and tangent addition and subtraction formulae.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3CompoundAnglesDeck}/>;
}
