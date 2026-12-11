"use client";
import { useEffect, useRef, type HTMLAttributes } from "react";
import { mountClothWall } from "./cloth-works-engine";

/** Live-DOM adaptation of ClothWorksGallery for an existing flyer wall. */
export interface ClothWorksGalleryProps extends HTMLAttributes<HTMLDivElement> {
  /** Paper objects to animate, including flyers added after mount. */
  flyerSelector?: string;
}
export default function ClothWorksGallery({
  flyerSelector = ".fx-poster, .fx-blank",
  children,
  ...props
}: ClothWorksGalleryProps) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(
    () =>
      root.current ? mountClothWall(root.current, flyerSelector) : undefined,
    [flyerSelector],
  );
  return (
    <div ref={root} {...props}>
      {children}
    </div>
  );
}
