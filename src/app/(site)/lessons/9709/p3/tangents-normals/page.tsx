import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3TangentsNormalsDeck} from "@/lib/public-p3-tangents-normals-deck";

export const metadata:Metadata={
  title:p3TangentsNormalsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Build line equations, test simultaneous contact conditions and interpret special tangents and turning points on several curve types.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3TangentsNormalsDeck}/>;
}
