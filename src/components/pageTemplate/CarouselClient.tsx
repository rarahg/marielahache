"use client";
import { Button } from "@base-ui/react";
import { create, props } from "@stylexjs/stylex";
import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

import { fontSizes } from "@/components/tokens.stylex";
import { ResponsiveImage } from "@/images/getResponsiveImage";
import { OptimizedImage } from "@/images/OptimizedImage";

import { Col, Row } from "../Box";
import { useRegisterSwipe } from "../useRegisterSwipe";

const symbols = {
  circle: "○",
  disc: "●",
};

const styles = create({
  atopContainer: {
    display: "inline-grid",
    placeItems: "center",
  },
  atopContent: {
    gridArea: "1 / 1",
  },
  button: {
    flexShrink: 0,
  },
  icon: {
    fontSize: fontSizes[3],
  },
  image: {
    height: "auto",
    maxHeight: "80vh",
    maxWidth: "min(70vw, 40ch)",
    objectFit: "contain",
  },
  invisible: {
    opacity: 0,
  },
});

export function CarouselClient({ images }: { images: ResponsiveImage[] }) {
  const [index, setIndex] = useState(0);
  if (images.length === 0) return null;
  const move = (delta: number) => (last: number) => {
    const next = last + delta;
    if (next < 0) return next + images.length;
    if (next >= images.length) return next - images.length;
    return next;
  };
  const image = images[index];
  if (!image) throw new Error("No image");

  const many = images.length > 1;
  return (
    <Col align="center" gap={2} py={4}>
      <Row align="center" gap={4}>
        {many && (
          <Button
            aria-label="Previous image"
            onClick={() => setIndex(move(-1))}
            {...props(styles.button)}
          >
            <FaChevronLeft style={{ color: "white" }} />
          </Button>
        )}
        <div {...props(styles.atopContainer)}>
          {images.map((image, i) => (
            <div
              key={image.src}
              {...useRegisterSwipe({ onSwipeX: move })}
              {...props(styles.atopContent, i !== index && styles.invisible)}
            >
              <OptimizedImage image={image} style={styles.image} />
            </div>
          ))}
        </div>
        {many && (
          <Button
            aria-label="Next image"
            onClick={() => setIndex(move(1))}
            {...props(styles.button)}
          >
            <FaChevronRight />
          </Button>
        )}
      </Row>
      {many && (
        <Row style={styles.icon}>
          {images.map((_, i) => (
            <Button aria-hidden="true" key={i} onClick={() => setIndex(i)}>
              {i === index ? symbols.disc : symbols.circle}
            </Button>
          ))}
        </Row>
      )}
    </Col>
  );
}
