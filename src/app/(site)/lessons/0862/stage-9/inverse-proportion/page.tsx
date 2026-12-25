import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fixedWork9Deck} from "@/lib/public-s9-inverse-proportion-deck";

export const metadata:Metadata={
  title:fixedWork9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Compare fixed products and model changes in speed, flow and team size, including strict deadlines.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fixedWork9Deck}/>;
}
