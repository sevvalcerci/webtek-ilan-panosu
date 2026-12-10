# SAÜ Staj ve İş İlanı Panosu

- **Geliştirici:** Şevval Çerçi
- **Canlı Site:** https://sevvalcerci.github.io/webtek-ilan-panosu/

## Adım Adım Yapılanlar

- **Adım 0:** GitHub üzerinde `webtek-ilan-panosu` deposu açıldı ve GitHub Pages ile yayına alındı.
- **Adım 1:** `index.html` dosyası `header`, `nav`, `main`, `section` ve `footer` anlamsal HTML5 etiketleriyle kuruldu.
- **Adım 2:** Başvuru formu oluşturuldu; telefon numarası için `pattern` doğrulaması ve `form.js` ile sayfa yenilenmeden gönderim eklendi.
- **Adım 3:** Öğrenci numaramın son üç hanesinden gelen `--ton: 47;` değişkeni ile `stil.css` renk teması oluşturuldu.
- **Adım 4:** İlan kartlarının telefonda tek sütun, geniş ekranda çok sütun görünmesi için duyarlı CSS Grid yapısı kuruldu.
- **Adım 5:** `ilanlar.json` içine 2 yeni ilan eklendi ve veriler `fetch` API ile sayfaya aktarıldı.
- **Adım 6:** Alana göre açılır liste süzgeci ve pozisyon/firma adına göre arama kutusu eklendi.
- **Adım 7:** Seçilen ilanların sayfa yenilense de korunması için `localStorage` (`basvuracaklarim`) ve olay delegasyonu kullanıldı.
- **Adım 8:** Veri çekme kodu `veri.js` dosyasına taşınarak proje ES modüllerine bölündü.

## Yapay Zekâ Kullanımı

Ödev sürecinde adım adım ilerlerken Git/terminal komutlarının kullanımında, JavaScript filtreleme ve `localStorage` yapısının doğrulanmasında ve CSS Grid düzeninin oluşturulmasında yapay zekâdan destek alınmıştır. Tüm kodlar incelenerek anlaşılmış ve canlı ortamda test edilmiştir.