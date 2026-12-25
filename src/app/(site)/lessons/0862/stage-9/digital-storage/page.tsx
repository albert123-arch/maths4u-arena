import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {digitalStorage9Deck} from "@/lib/public-s9-digital-storage-deck";

export const metadata:Metadata={
  title:digitalStorage9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Convert decimal file sizes, plan a storage budget and explore the effect of measuring a transfer speed in bits or bytes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={digitalStorage9Deck}/>;
}
