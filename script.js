class Fire {
  static pixelArray = [];
  static colorPalette = [
    { r: 7, g: 7, b: 7 },
    { r: 31, g: 7, b: 7 },
    { r: 47, g: 15, b: 7 },
    { r: 71, g: 15, b: 7 },
    { r: 87, g: 23, b: 7 },
    { r: 103, g: 31, b: 7 },
    { r: 119, g: 31, b: 7 },
    { r: 143, g: 39, b: 7 },
    { r: 159, g: 47, b: 7 },
    { r: 175, g: 63, b: 7 },
    { r: 191, g: 71, b: 7 },
    { r: 199, g: 71, b: 7 },
    { r: 223, g: 79, b: 7 },
    { r: 223, g: 87, b: 7 },
    { r: 223, g: 87, b: 7 },
    { r: 215, g: 95, b: 7 },
    { r: 215, g: 95, b: 7 },
    { r: 215, g: 103, b: 15 },
    { r: 207, g: 111, b: 15 },
    { r: 207, g: 119, b: 15 },
    { r: 207, g: 127, b: 15 },
    { r: 207, g: 135, b: 23 },
    { r: 199, g: 135, b: 23 },
    { r: 199, g: 143, b: 23 },
    { r: 199, g: 151, b: 31 },
    { r: 191, g: 159, b: 31 },
    { r: 191, g: 159, b: 31 },
    { r: 191, g: 167, b: 39 },
    { r: 191, g: 167, b: 39 },
    { r: 191, g: 175, b: 47 },
    { r: 183, g: 175, b: 47 },
    { r: 183, g: 183, b: 47 },
    { r: 183, g: 183, b: 55 },
    { r: 207, g: 207, b: 111 },
    { r: 223, g: 223, b: 159 },
    { r: 239, g: 239, b: 199 },
    { r: 255, g: 255, b: 255 },
  ];
  static debug = false;

  constructor(width = 40, height = 40) {
    this.width = width;
    this.height = height;

    this.element = document.querySelector("#fireCanvas");
  }

  start() {
    this.#createDataStructure();
    this.#applyIntensity();

    this.lastTime = 0;
    this.boundLoop = this.#loop.bind(this);
    requestAnimationFrame(this.boundLoop);
  }

  #loop(timestamp) {
    if (timestamp - this.lastTime >= 50) {
      this.lastTime = timestamp;

      this.#calculatePropagation();
    }

    requestAnimationFrame(this.boundLoop.bind(this));
  }

  #createDataStructure() {
    const numberOfPixels = this.width * this.height;

    for (let pixel = 0; pixel < numberOfPixels; pixel++) {
      Fire.pixelArray[pixel] = 0;
    }
  }

  #calculatePropagation() {
    for (let column = 0; column < this.width; column++) {
      for (let row = 0; row < this.height; row++) {
        const pixelIndex = column + this.width * row;

        this.#updateIntensityPerPixel(pixelIndex);
      }
    }

    this.#render();
  }

  #updateIntensityPerPixel(currentPixelIndex) {
    const belowPixelIndex = currentPixelIndex + this.width;

    if (belowPixelIndex >= this.width * this.height) {
      return;
    }

    const decreaseIntensity = Math.floor(Math.random() * 3);
    const belowPixelFireIntensity = Fire.pixelArray[belowPixelIndex];
    const newFireIntensity =
      belowPixelFireIntensity - decreaseIntensity >= 0
        ? belowPixelFireIntensity - decreaseIntensity
        : 0;

    const direction = ["+", "-", ""][Math.floor(Math.random() * 3)];
    const offset =
      direction === "+"
        ? decreaseIntensity
        : direction === "-"
          ? -decreaseIntensity
          : 0;

    const indexToUpdate = currentPixelIndex + offset;

    Fire.pixelArray[indexToUpdate] = newFireIntensity;
  }

  #applyIntensity() {
    for (let column = 0; column <= this.width; column++) {
      const pixelIndex = this.width * (this.height - 1) + column;

      Fire.pixelArray[pixelIndex] = 36;
    }
  }

  #render() {
    let html = "<table cellpadding=0 cellspacing=0>";

    for (let row = 0; row < this.height; row++) {
      html += "<tr>";

      for (let column = 0; column < this.width; column++) {
        html = this.#createColumn(html, row, column);
      }

      html += "</tr>";
    }

    html += "</table>";

    this.element.innerHTML = html;
  }

  #createColumn(html, row, column) {
    const pixelIndex = column + this.width * row;
    const intensity = Fire.pixelArray[pixelIndex];

    if (Fire.debug) {
      html += "<td>";
      html += `<div class="pixelIndex">${pixelIndex}</div>`;
      html += intensity;
      html += "</td>";
    } else {
      const color = Fire.colorPalette[intensity];
      const colorString = `${color.r},${color.g},${color.b}`;

      html += `<td class="pixel" style="background-color: rgb(${colorString})">`;
      html += "</td>";
    }

    return html;
  }
}

new Fire(60, 40).start();
