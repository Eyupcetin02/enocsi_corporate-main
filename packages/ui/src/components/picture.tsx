import { cn } from "#/packages/ui/src/lib/utils";
import Image from "next/image";
import { Fragment } from "react";

export function Picture({
  imgSrc,
  srcSet,
  alt,
  width,
  height,
  className,
  priority,
}: {
  imgSrc: {
    src: string;
    darkSrc: string;
  };
  srcSet?: {
    src: string;
    darkSrc: string;
    media: string;
  }[];
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <>
      <picture>
        {srcSet?.map(({ src, media }) => (
          <Fragment key={src}>
            {src && <source media={media} srcSet={src} />}
          </Fragment>
        ))}

        <Image
          src={imgSrc.src}
          alt={alt}
          width={width ?? undefined}
          height={height ?? undefined}
          className={cn("block dark:hidden", className)}
          priority={priority}
        />
      </picture>

      <picture>
        {srcSet?.map(({ darkSrc, media }) => (
          <Fragment key={darkSrc}>
            {darkSrc && <source media={media} srcSet={darkSrc} />}
          </Fragment>
        ))}

        <Image
          src={imgSrc.darkSrc}
          alt={alt}
          width={width ?? undefined}
          height={height ?? undefined}
          className={cn("hidden dark:block", className)}
          priority={priority}
        />
      </picture>
    </>
  );
}
