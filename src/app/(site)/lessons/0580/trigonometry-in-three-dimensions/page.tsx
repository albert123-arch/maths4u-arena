import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {spatialTrigDeck} from "@/lib/public-spatial-trigonometry-deck";

export const metadata:Metadata={
  title:spatialTrigDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Rotate a cuboid, survey a flagpole and compare pyramid sections to find true lengths and angles between lines and planes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={spatialTrigDeck}/>;
}
