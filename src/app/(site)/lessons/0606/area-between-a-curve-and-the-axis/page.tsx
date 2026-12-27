import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amAxisAreasDeck} from "@/lib/public-am-axis-areas-deck";

export const metadata:Metadata={
  title:amAxisAreasDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Locate contacts and sign changes, reflect negative regions and compare running signed integrals and geometric areas for polynomial and radian curves.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amAxisAreasDeck}/>;
}
