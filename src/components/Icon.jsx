export default function Icon({ name, size = 18 }) {
  return <span className="icon" aria-hidden="true" style={{ width: size, height: size, maskImage: `url(/icons/${name}.svg)` }} />;
}
