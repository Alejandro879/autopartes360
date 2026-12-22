export default function ProductImage({ src, alt, ...props }) {
  return (
    <img
      src={src || '/sin-imagen.svg'}
      alt={alt}
      loading="lazy"
      onError={(e) => {
        if (!e.currentTarget.src.endsWith('/sin-imagen.svg')) e.currentTarget.src = '/sin-imagen.svg';
      }}
      {...props}
    />
  );
}
