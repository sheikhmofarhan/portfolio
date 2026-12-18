import React from "react";
import { motion } from "motion/react";
import Image from "next/image";
import styles from "./style.module.scss";
import { opacity } from "../../anim";
import { cn } from "@/lib/utils";
import { config } from "@/data/config";

interface IndexProps {
  src: string;
  alt: string;
  isActive: boolean;
}

const Index: React.FC<IndexProps> = ({ src, alt, isActive }) => {
  const portrait = src === config.photo;
  return (
    <motion.div
      variants={opacity}
      initial="initial"
      animate={isActive ? "open" : "closed"}
      className={styles.imageContainer}
    >
      <Image
        src={src}
        width={portrait ? 900 : 1600}
        height={portrait ? 1600 : 1000}
        sizes={portrait ? "260px" : "500px"}
        className={cn("my-32 h-auto object-cover", portrait
          ? "mx-auto aspect-[4/5] w-full max-w-[252px] object-[50%_30%]"
          : "w-full")}
        alt={alt}
      />
    </motion.div>
  );
};

export default Index;
