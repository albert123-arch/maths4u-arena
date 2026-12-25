import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {pendants9Deck} from "@/lib/public-s9-pendant-design-and-plane-symmetry-deck";

export const metadata:Metadata={
  title:pendants9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Create six prism pendants, cut their nets, compare paint and metal, and test possible mirror planes by reflecting vertices.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={pendants9Deck}/>;
}
