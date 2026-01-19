import { CSSProperties, ReactNode } from "react";

interface MaskedShapeProps {
  maskSrc: string;
  maskSize?: string;
  maskSizeWebkit?: string;
  height?: number | string;
  width?: number | string;
  className?: string;
  children: ReactNode;
}


export default function MaskedShape({
  maskSrc,
  maskSize = "100% 100%",
  maskSizeWebkit = "100% 100%",
  height,
  width,
  className = "",
  children,
}: MaskedShapeProps) {
  const style: CSSProperties = {
    WebkitMaskImage: `url('${maskSrc}')`,
    maskImage: `url('${maskSrc}')`,
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskSize: maskSizeWebkit,
    maskSize: maskSize,
    WebkitMaskPosition: "center",
    maskPosition: "center",
    ...(height && { height }),
    ...(width && { width }),
  };

  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}
