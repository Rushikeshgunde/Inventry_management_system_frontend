export default function Avatar({ name = "Admin", image }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div style={styles.avatar}>
      {image ? (
        <img src={image} alt={name} style={styles.img} />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}

const styles = {
  avatar: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "#3b82f6",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    cursor: "pointer",
  },
  img: {
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    objectFit: "cover",
  },
};
