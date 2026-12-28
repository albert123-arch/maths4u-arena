import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3ImplicitDeck} from "@/lib/public-p3-implicit-deck";

export const metadata:Metadata={
  title:p3ImplicitDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Use the chain and product rules on implicit curves, compare branches and identify horizontal and vertical tangents and normals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3ImplicitDeck}/>;
}
