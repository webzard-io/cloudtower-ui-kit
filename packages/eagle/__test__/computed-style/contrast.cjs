function channels(cssColor) {
  if (!/^rgba?\(/.test(cssColor))
    throw new Error(`Expected computed RGB color, got ${cssColor}`);
  return cssColor.match(/[\d.]+/g).map(Number);
}

function contrastRatio(fill, background) {
  const [r, g, b, alpha = 1] = channels(fill);
  const color = Array.isArray(background) ? background : channels(background);
  if (color.length !== 3 && !(color.length === 4 && color[3] === 1)) {
    throw new Error(
      "Composite the background over an opaque surface before measuring contrast",
    );
  }
  const backdrop = color.slice(0, 3);
  const composite = [r, g, b].map(
    (value, i) => value * alpha + backdrop[i] * (1 - alpha),
  );
  const luminance = (rgb) =>
    rgb.reduce((sum, channel, index) => {
      const value = channel / 255;
      const linear =
        value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      return sum + linear * [0.2126, 0.7152, 0.0722][index];
    }, 0);
  const levels = [luminance(composite), luminance(backdrop)];
  return (Math.max(...levels) + 0.05) / (Math.min(...levels) + 0.05);
}

module.exports = { channels, contrastRatio };
