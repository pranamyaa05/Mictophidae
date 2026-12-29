declare module 'plotly.js-basic-dist-min' {
  const plotly: {
    newPlot(element: HTMLElement, traces: object[], layout: object, config: object): Promise<HTMLElement>;
    downloadImage(element: HTMLElement, options: object): Promise<string>;
    purge(element: HTMLElement): void;
  };
  export default plotly;
}
