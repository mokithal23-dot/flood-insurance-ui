window.onload = () => {
  const loc = document.getElementById("location");
  if (!loc) return;

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      loc.value =
        pos.coords.latitude.toFixed(3) +
        ", " +
        pos.coords.longitude.toFixed(3);
    },
    () => {
      loc.value = "Location not available";
    }
  );
};
