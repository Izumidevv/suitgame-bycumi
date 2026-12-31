let skorKamu = 0;
let skorAi = 0;

const hasilEl = document.getElementById("hasil");
const skorKamuEl = document.getElementById("skor-kamu");
const skorAiEl = document.getElementById("skor-ai");

function main(pilihanKamu) {
  const opsi = ["Batu", "Gunting", "Kertas"];
  const pilihanAi = opsi[Math.floor(Math.random() * 3)];
  let pesan = "";

  if (pilihanKamu === pilihanAi) {
    pesan = "Seri! Keduanya pilih " + pilihanKamu;
    hasilEl.style.color = "#ffcc00";
  } else if (
    (pilihanKamu === "Batu" && pilihanAi === "Gunting") ||
    (pilihanKamu === "Gunting" && pilihanAi === "Kertas") ||
    (pilihanKamu === "Kertas" && pilihanAi === "Batu")
  ) {
    skorKamu++;
    pesan = "Menang! 🎉 " + pilihanKamu + " vs " + pilihanAi;
    hasilEl.style.color = "#00ffcc";
  } else {
    skorAi++;
    pesan = "Kalah! 😢 " + pilihanKamu + " vs " + pilihanAi;
    hasilEl.style.color = "#ff4757";
  }

  hasilEl.innerText = pesan;
  skorKamuEl.innerText = skorKamu;
  skorAiEl.innerText = skorAi;
}

document.getElementById("btn-batu").addEventListener("click", () => main("Batu"));
document.getElementById("btn-gunting").addEventListener("click", () => main("Gunting"));
document.getElementById("btn-kertas").addEventListener("click", () => main("Kertas"));

document.getElementById("btn-reset").addEventListener("click", () => {
  skorKamu = 0;
  skorAi = 0;
  skorKamuEl.innerText = 0;
  skorAiEl.innerText = 0;
  hasilEl.innerText = "Skor di-reset! Main lagi.";
  hasilEl.style.color = "#00ffcc";
});
