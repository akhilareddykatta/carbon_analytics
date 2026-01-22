function Notification({ message, type }) {
  if (!message) return null;

  return (
    <div
      className={`alert ${
        type === "success"
          ? "alert-success"
          : type === "warning"
          ? "alert-warning"
          : "alert-danger"
      }`}
    >
      {message}
    </div>
  );
}

export default Notification;



