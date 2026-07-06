const input = document.querySelector("#distanceInput");
const button = document.querySelector("#checkDistance");
const result = document.querySelector("#distanceResult");
const quoteForm = document.querySelector("#quoteForm");

function zoneMessage(distance) {
  if (Number.isNaN(distance) || distance < 0) {
    return "Enter a distance from Medina to check the service zone.";
  }

  if (distance <= 4) {
    return "You're in the preferred service zone.";
  }

  if (distance <= 7) {
    return "You're in the regular service zone.";
  }

  if (distance <= 9) {
    return "You're in the limited availability zone. Reach out with job details.";
  }

  return "That is outside the normal 9-mile service range.";
}

function updateDistanceResult() {
  const distance = Number.parseFloat(input.value);
  result.textContent = zoneMessage(distance);
}

button.addEventListener("click", updateDistanceResult);
input.addEventListener("input", updateDistanceResult);

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(quoteForm);
  const name = formData.get("name") || "";
  const contact = formData.get("contact") || "";
  const address = formData.get("address") || "";
  const message = formData.get("message") || "";

  const body = [
    `Name: ${name}`,
    `Phone or Email: ${contact}`,
    `Address or City: ${address}`,
    "",
    "What I Need:",
    message,
  ].join("\n");

  const subject = encodeURIComponent("Lawn Care Quote Request");
  const encodedBody = encodeURIComponent(body);
  window.location.href = `mailto:landonslandscaping330@yahoo.com?subject=${subject}&body=${encodedBody}`;
});
