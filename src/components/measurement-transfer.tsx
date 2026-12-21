"use client";

import { useState } from "react";
import { measurementBase, type MeasurementTopic } from "@/lib/measurement-index";
import { Button } from "./controls";
import { useLessonCheck } from "./lesson-formats";
import styles from "./lesson-formats.module.css";

// Substitute one of these for a familiar example when a class is ready to
// work backwards. These prompts do not add time or items to assigned practice.
const transfer = {
  prisms:[
    ["Same base","A rectangular tank has a 30 cm by 20 cm base and depth 14 cm. A second has a 40 cm by 15 cm base. How deep in cm must the second be to hold 3 litres more than the first?"],
    ["Find the end","A uniform prism has length 18 cm and volume 216π cm³. Its end is a 120° sector. Find the end area in cm²."],
    ["Design a drum","A cylindrical drum must hold 4π litres at a depth of 40 cm. Find its internal radius in cm."],
  ],
  "prism-surface":[
    ["Open tray","An open box has a 12 cm by 7 cm base. The base and four walls use 274 cm² of card. Find the height in cm."],
    ["Missing net edge","A closed triangular prism has two 6–8–10 right triangles and three rectangles in its net. The net covers 264 cm². Find the shared length of the rectangles in cm."],
  ],
  cones:[
    ["Face height","A right square pyramid has base side 16 cm and vertical height 15 cm. Derive the face height, then find the total surface area in cm²."],
    ["Missing base","A right square pyramid has volume 196 cm³ and perpendicular height 12 cm. Find one base edge in cm."],
    ["Open shade","A conical shade is open at its circular rim. Its diameter is 16 cm and vertical height is 15 cm. Find the exact area of fabric in cm²."],
  ],
  spheres:[
    ["Displacement","A ball is fully submerged without spilling water. The volume reading increases by 288π ml. Find the radius of the ball in cm."],
  ],
} as const;

export function useTransfer(topic:MeasurementTopic|"cones") {
  const [choice,choose]=useState<number>();
  const check=useLessonCheck(measurementBase+topic,"measure");
  if(!Object.hasOwn(transfer,topic))return null;
  const cases=transfer[topic as keyof typeof transfer];
  return <div>
    <p><strong>Alternative questions · Work backwards</strong></p>
    <div className={styles.actions}>
      {cases.map(([name],j)=><Button key={name} aria-pressed={choice===j} onClick={()=>choose(choice===j?undefined:j)}>{name}</Button>)}
    </div>
    {choice!==undefined&&check("case"+choice,cases[choice][1],"Exact value without units")}
  </div>;
}
