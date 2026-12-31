import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fmWireCentresDeck} from "@/lib/public-fm-centres-of-mass-of-rods-and-wires-deck";

export const metadata:Metadata={
  title:fmWireCentresDeck.name+" · 9231 Further Mechanics | Maths4U Arena",
  description:"Use lengths, densities, arc formulae and point masses to locate the centre of mass of a wire assembly.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fmWireCentresDeck}/>;
}
