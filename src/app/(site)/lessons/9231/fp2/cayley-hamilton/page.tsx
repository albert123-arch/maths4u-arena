import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2CayleyHamiltonDeck} from "@/lib/public-fp2-cayley-hamilton-deck";

export const metadata:Metadata={
  title:fp2CayleyHamiltonDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Use the Cayley-Hamilton theorem to reduce powers and derive inverses. Check each identity against direct multiplication in two and three dimensions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2CayleyHamiltonDeck}/>;
}
