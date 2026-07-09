
const Avatar = ({ src, size = 'md', alt = 'Avatar' }) => {
  const sizes = {
    sm: 40,
    md: 60,
    lg: 80,
    xl: 120
  };

  return (
    <img
      src={src}
      alt={alt}
      className="rounded-circle border"
      style={{
        width: sizes[size] || 60,
        height: sizes[size] || 60,
        objectFit: 'cover'
      }}
    />
  );
};

export default Avatar;