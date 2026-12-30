import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RationalModulusDeck} from "@/lib/public-fp1-rational-modulus-graphs-deck";

export const metadata:Metadata={
  title:fp1RationalModulusDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Compare the two modulus rules on the same axes. Track corners, reflected branches, lost poles, new holes and symmetry.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RationalModulusDeck}/>;
}
