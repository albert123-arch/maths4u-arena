import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {m1EnergyStagesDeck} from "@/lib/public-m1-energy-in-stages-deck";

export const metadata:Metadata={
  title:m1EnergyStagesDeck.name+" · 9709 Mechanics | Maths4U Arena",
  description:"Transfer energy at a change of surface, trace a rough return trip and track the separate energies of connected bodies after landing.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={m1EnergyStagesDeck}/>;
}
