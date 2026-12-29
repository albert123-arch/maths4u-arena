import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1PulleyModelsDeck} from "@/lib/public-m1-pulley-models-deck";

export const metadata:Metadata={
  title:m1PulleyModelsDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Model a light string over a smooth pulley. Compare hanging masses, table friction and a slope, then replay the instant a mass lands.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1PulleyModelsDeck}/>;
}
