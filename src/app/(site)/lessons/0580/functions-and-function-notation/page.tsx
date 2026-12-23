import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {functionNotationDeck} from "@/lib/public-functions-and-function-notation-deck";

export const metadata:Metadata={
  title:functionNotationDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Explore inputs and images, domains, composite rules and inverse functions using signed inputs, interval images, function machines and reflected graphs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={functionNotationDeck}/>;
}
