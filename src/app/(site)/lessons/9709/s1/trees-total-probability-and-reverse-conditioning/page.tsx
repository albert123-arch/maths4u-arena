import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1TreeMixturesDeck} from "@/lib/public-s1-tree-mixtures-deck";

export const metadata:Metadata={
  title:s1TreeMixturesDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Weight a probability tree, update the source from an observation and compare two trials with fixed or fresh source choices.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1TreeMixturesDeck}/>;
}
