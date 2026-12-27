import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amModulusWavesDeck} from "@/lib/public-am-modulus-waves-deck";

export const metadata:Metadata={
  title:amModulusWavesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Trace root behaviour and folded waves, compare periods after a shift and recover cubic and trigonometric equations from graphs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amModulusWavesDeck}/>;
}
