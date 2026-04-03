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
  static pixelSize = 4;

  #lastTime = 0;
  #boundLoop;

  constructor() {
    this.canvas = document.querySelector("#fireCanvas");

    this.width = Number(this.canvas.dataset.width ?? 40);
    this.height = Number(this.canvas.dataset.height ?? 40);

    this.numberOfPixels = this.width * this.height;
    this.palette = Fire.colorPalette.flatMap(({ r, g, b }) => [r, g, b, 255]);

    this.#buildCanvas();
  }

  start() {
    this.#createDataStructure();
    this.#applyIntensity();

    this.#lastTime = 0;
    this.#boundLoop = this.#loop.bind(this);

    requestAnimationFrame(this.#boundLoop);
  }

  // Private methods

  #buildCanvas() {
    this.canvas = document.querySelector("#fireCanvas");
    this.canvas.width = this.width * Fire.pixelSize;
    this.canvas.height = this.height * Fire.pixelSize;
    this.ctx = this.canvas.getContext("2d");
    this.imageData = this.ctx.createImageData(
      this.canvas.width,
      this.canvas.height,
    );
  }

  #loop(timestamp) {
    if (timestamp - this.#lastTime >= 50) {
      this.#lastTime = timestamp;

      this.#calculatePropagation();
    }

    requestAnimationFrame(this.#boundLoop);
  }

  #createDataStructure() {
    for (let pixel = 0; pixel < this.numberOfPixels; pixel++) {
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

    if (belowPixelIndex >= this.numberOfPixels) {
      return;
    }

    const decreaseIntensity = Math.floor(Math.random() * 3);
    const belowPixelFireIntensity = Fire.pixelArray[belowPixelIndex];
    const newFireIntensity =
      belowPixelFireIntensity - decreaseIntensity >= 0
        ? belowPixelFireIntensity - decreaseIntensity
        : 0;

    const offset = this.#setOffset(decreaseIntensity);

    const indexToUpdate = currentPixelIndex + offset;

    Fire.pixelArray[indexToUpdate] = newFireIntensity;
  }

  #setOffset(decreaseIntensity) {
    const offsets = [decreaseIntensity, -decreaseIntensity, 0];
    return offsets[Math.floor(Math.random() * offsets.length)];
  }

  #applyIntensity() {
    for (let column = 0; column <= this.width; column++) {
      const pixelIndex = this.width * (this.height - 1) + column;

      Fire.pixelArray[pixelIndex] = 36;
    }
  }

  #render() {
    const data = this.imageData.data;

    for (let row = 0; row < this.height; row++) {
      for (let column = 0; column < this.width; column++) {
        const intensity = Fire.pixelArray[column + this.width * row];
        const paletteOffset = intensity * 4;

        for (let py = 0; py < Fire.pixelSize; py++) {
          for (let px = 0; px < Fire.pixelSize; px++) {
            const i =
              ((row * Fire.pixelSize + py) * this.canvas.width +
                (column * Fire.pixelSize + px)) *
              4;

            data[i] = this.palette[paletteOffset];
            data[i + 1] = this.palette[paletteOffset + 1];
            data[i + 2] = this.palette[paletteOffset + 2];
            data[i + 3] = 255;
          }
        }
      }
    }

    this.ctx.putImageData(this.imageData, 0, 0);
  }
}

new Fire().start();
