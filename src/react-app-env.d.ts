/// <reference types="react" />
/// <reference types="react-dom" />

// Fix para os erros de tipagem dos elementos JSX
declare namespace JSX {
  interface IntrinsicElements {
    div: any;
    span: any;
    h1: any;
    h2: any;
    h3: any;
    h4: any;
    p: any;
    button: any;
    img: any;
    header: any;
    section: any;
    footer: any;
    ul: any;
    li: any;
  }
}

declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.jpg' {
  const src: string;
  export default src;
}

declare module '*.svg' {
  const src: string;
  export default src;
}

declare module '*.HEIC' {
  const src: string;
  export default src;
} 