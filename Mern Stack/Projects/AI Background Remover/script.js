const fileInput = document.getElementById("fileInput");
const originalImage = document.getElementById("originalImage");
const removeBackground = document.getElementById("removeBackground");
const processedImage = document.getElementById("processedImage");
const downloadResult = document.getElementById("download");
let file = null;
const api_key = "CynME3D6U4XvWx416saQaVPw";
function selectImage() {
  fileInput.click();
}
fileInput.addEventListener("change", () => {
  file = fileInput.files[0];
  if (file) {
    originalImage.src = URL.createObjectURL(file);
    originalImage.hidden = false;
    removeBackground.disabled = false;
  }
});
async function removeBg() {
  const formData = new FormData();
  formData.append("image_file", file);
  const response = await fetch("https://api.remove.bg/v1.0/removebg", {
    method: "POST",
    headers: {
      "X-Api-Key": api_key,
    },
    body: formData,
  });
  console.log(response.status);
  if (!response.ok) {
    throw new Error("Failed to remove Background");
  }
  const img = await response.blob();
  processedImage.src = URL.createObjectURL(img);
  processedImage.hidden = false;
  downloadResult.disabled = false;
}
downloadResult.addEventListener("click", () => {
  if (!processedImage.src) return;
  const a = document.createElement("a");
  a.href = processedImage.src;
  a.download = "remove_bg.jpeg";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
});
