import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {setsDeck} from "@/lib/public-sets-deck";

export const metadata:Metadata={
  title:setsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Explore set notation, membership, subsets and Venn diagrams with interactive models. Check regions, survey counts and set-builder rules.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={setsDeck}/>;
}
