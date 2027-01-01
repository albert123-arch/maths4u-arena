import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2BinomialTestsDeck as deck} from "@/lib/public-s2-exact-binomial-tests-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Perform exact binomial tests for a single observed count. Compare point masses with inclusive tails and choose valid rejection regions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
