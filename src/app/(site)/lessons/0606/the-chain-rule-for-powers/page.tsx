import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amChainPowersDeck} from "@/lib/public-am-chain-powers-deck";

export const metadata:Metadata={
  title:amChainPowersDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Follow the two rates in a composite function, differentiate powers, roots and reciprocals, and check an omitted inner factor.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amChainPowersDeck}/>;
}
