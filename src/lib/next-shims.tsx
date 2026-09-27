import React from "react";

export const Link = React.forwardRef<HTMLAnchorElement, any>(function Link(
  { href, children, ...props },
  ref
) {
  return (
    <a ref={ref} href={href} {...props}>
      {children}
    </a>
  );
});

export const Image = React.forwardRef<HTMLImageElement, any>(function Image(
  { src, alt, width, height, className, priority, ...props },
  ref
) {
  const imageSrc = typeof src === "string" ? src : (src?.src || "");
  return (
    <img
      ref={ref}
      src={imageSrc}
      alt={alt || ""}
      width={width}
      height={height}
      className={className}
      loading={priority ? "eager" : "lazy"}
      {...props}
    />
  );
});

export default Link;
