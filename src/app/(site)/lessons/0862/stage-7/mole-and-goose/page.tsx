import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {moleGooseDeck} from "@/lib/public-s7-mole-and-goose-deck";

export const metadata:Metadata={
  title:moleGooseDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Trace two trails, investigate shared marks and test when two travellers can arrive in the same round.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={moleGooseDeck}/>;
}
