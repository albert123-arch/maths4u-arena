import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ComplexCartesianDeck} from "@/lib/public-p3-complex-cartesian-deck";

export const metadata:Metadata={
  title:p3ComplexCartesianDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Calculate in Cartesian form, interpret signed components and see how translation, multiplication, reflection and division move a point on an Argand diagram.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ComplexCartesianDeck}/>;
}
