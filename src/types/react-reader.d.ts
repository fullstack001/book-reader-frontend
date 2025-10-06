declare module "react-reader" {
  import { FC } from "react";

  export interface ReactReaderProps {
    url: string;
    location?: string | number;
    locationChanged?: (epubcfi: string) => void;
    tocChanged?: (toc: any) => void;
    epubInitOptions?: any;
    epubOptions?: {
      flow?: string;
      manager?: string;
      [key: string]: any;
    };
    getRendition?: (rendition: any) => void;
    handleKeyPress?: () => void;
    handleTextSelected?: (cfiRange: string, contents: any) => void;
    loadingView?: React.ReactNode;
    styles?: React.CSSProperties;
    swipeable?: boolean;
    title?: string;
    showToc?: boolean;
  }

  export const ReactReader: FC<ReactReaderProps>;
}
