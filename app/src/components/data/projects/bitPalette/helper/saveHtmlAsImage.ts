function copyStyles(source: HTMLElement, target: HTMLElement) {
  const styles = getComputedStyle(source);

  for (const name of (styles as any)) {
    target.style.setProperty(name, styles.getPropertyValue(name));
  }

  (Array.from(source.children) as HTMLElement[]).forEach((child: HTMLElement, index) => {
    copyStyles(child, ([...target.children as any] as HTMLElement[])[index]);
  });
}


export async function elementToImage(element?: HTMLElement) {
  if(!element) return "";
  const {width, height} = element.getBoundingClientRect();

  if (!width || !height) {
    throw new Error("The element has no visible dimensions.");
  }

  const clone = element.cloneNode(true) as HTMLElement;

  // Copy computed styles to preserve external CSS rules.

  copyStyles(element, clone);
  clone.style.margin = "0";
  clone.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");

  const html = new XMLSerializer().serializeToString(clone);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="${width}" height="${height}">
      <foreignObject width="100%" height="100%">
        ${html}
      </foreignObject>
    </svg>
  `;

  const image = new Image();

  await new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = () => reject(new Error("Failed to create the image."));
    image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  });

  const canvas = document.createElement("canvas");
  const pixelRatio = window.devicePixelRatio || 1;

  canvas.width = Math.ceil(width * pixelRatio);
  canvas.height = Math.ceil(height * pixelRatio);

  const context = canvas.getContext("2d");
  if(!context) return "";
  context.scale(pixelRatio, pixelRatio);
  context.drawImage(image, 0, 0, width, height);

  return canvas.toDataURL("image/png");
}
