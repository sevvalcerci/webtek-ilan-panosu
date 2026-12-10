// app.js: ilanlar.json dosyasını veri.js modülüyle okur, süzer, favorilere ekler ve basar.
import { ilanlariGetir } from "./veri.js";

const ADRES = "ilanlar.json";
const ANAHTAR = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let secilenler = listeyiOku();

function listeyiOku() {
  try {
    const kayitli = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(kayitli) ? kayitli.map(Number) : [];
  } catch {
    return [];
  }
}

function listeyiKaydet() {
  localStorage.setItem(ANAHTAR, JSON.stringify(secilenler));
  sayaciGuncelle();
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${secilenler.length}`;
}

function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  const listedeMi = secilenler.includes(Number(ilan.id));
  dugme.textContent = listedeMi ? "Listemden çıkar" : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

function suzVeCiz() {
  const seciliAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr-TR");

  const suzulen = ilanlar.filter((ilan) => {
    const alanUygun = seciliAlan === "" || ilan.alan === seciliAlan;
    const metinUygun =
      aranan === "" ||
      ilan.pozisyon.toLocaleLowerCase("tr-TR").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr-TR").includes(aranan);
    return alanUygun && metinUygun;
  });

  ciz(suzulen);
}

$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest("button.basvur");
  if (!dugme) return;

  const kartOgesi = dugme.closest("li.kart");
  const id = Number(kartOgesi.dataset.id);

  if (secilenler.includes(id)) {
    secilenler = secilenler.filter((item) => item !== id);
  } else {
    secilenler.push(id);
  }

  listeyiKaydet();
  suzVeCiz();
});

$("#alan").addEventListener("change", suzVeCiz);
$("#arama").addEventListener("input", suzVeCiz);

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    ilanlar = await ilanlariGetir(ADRES);
    suzVeCiz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();