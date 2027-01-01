import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2PoissonTestsDeck as deck} from "@/lib/public-s2-exact-poisson-tests-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Convert a rate into a Poisson null mean. Evaluate exact test tails, complements and actual significance levels for counts.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
