import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2ImplicitProductsDeck} from "@/lib/public-fp2-implicit-differentiation-deck";

export const metadata:Metadata={
  title:fp2ImplicitProductsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Use chain and product rules on implicit curves. Follow moving tangents, track both branches and check vertical tangents and normals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2ImplicitProductsDeck}/>;
}
