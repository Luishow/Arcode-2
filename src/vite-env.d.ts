/// <reference types="vite/client" />

declare module '*.HEIC' {
  const src: string
  export default src
}

namespace JSX {
  interface IntrinsicElements {
    div: any;
    span: any;
    h1: any;
    h2: any;
    h3: any;
    h4: any;
    p: any;
    img: any;
    button: any;
    header: any;
    section: any;
    footer: any;
    ul: any;
    li: any;
  }
}
