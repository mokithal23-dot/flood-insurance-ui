// Location Detection (Frontend)
window.onload = () => {
  const locationInput = document.getElementById("location");

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        locationInput.value =
          "Lat: " +
          position.coords.latitude.toFixed(4) +
          ", Lng: " +
          position.coords.longitude.toFixed(4);
      },
      () => {
        locationInput.value = "Location access denied";
      }
    );
  } else {
    locationInput.value = "Geolocation not supported";
  }
};

// Dummy submit behavior
document.getElementById("claimForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Claim submitted successfully!");
});
