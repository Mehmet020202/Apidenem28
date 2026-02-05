# Anlık Altın ve Döviz Fiyatları Eklentisi

Bu proje, `anlikaltinfiyatlari.com` adresinden gerçek zamanlı altın ve döviz verilerini alıp bir web sayfasında görüntülemek için tasarlanmış bir JavaScript eklentisidir. **Socket.io** teknolojisi kullanılarak veriler anlık olarak güncellenir.

## Kurulum ve Kullanım

1.  **Dosyaları Kopyalayın:** `altin-fiyatlari.js` ve `index.html` dosyalarını web sunucunuzun veya projenizin kök dizinine kopyalayın.

2.  **HTML Dosyasını Açın:** `index.html` dosyasını bir web tarayıcısında açarak eklentinin çalışmasını görebilirsiniz.

### HTML Entegrasyonu

Eklentiyi kendi HTML sayfanıza entegre etmek için aşağıdaki adımları izleyin:

1.  **Socket.io Kütüphanesi:** HTML sayfanızın `<head>` veya `<body>` etiketleri arasına Socket.io CDN bağlantısını ekleyin:

    ```html
    <script src="https://cdn.socket.io/4.7.2/socket.io.min.js"></script>
    ```

2.  **Eklenti Kodu:** `altin-fiyatlari.js` dosyasını, Socket.io kütüphanesinden sonra HTML sayfanıza dahil edin:

    ```html
    <script src="altin-fiyatlari.js"></script>
    ```

3.  **Hedef Alan:** Eklentinin altın fiyatları tablosunu oluşturacağı bir HTML öğesi (örneğin, bir `div`) ekleyin. Bu öğenin bir `id`'si olması önerilir:

    ```html
    <div id="altinPanel"></div>
    ```

4.  **Konfigürasyon (İsteğe Bağlı):** Eklentinin varsayılan ayarlarını (`selector`, `showItems` vb.) `AltinFiyatlari.setConfigs()` metodu kullanarak özelleştirebilirsiniz. Bu betiği, eklenti betiğinden sonra ekleyin:

    ```html
    <script>
        AltinFiyatlari.setConfigs({
            selector: '#altinPanel',
            showItems: ['HAS', 'GRAM_ALTIN', 'USD', 'EUR'] // Sadece belirli öğeleri göster
        });
    </script>
    ```

## Özellikler

*   **Gerçek Zamanlı Güncelleme:** Socket.io ile anlık veri akışı sağlar.
*   **Özelleştirilebilir:** `setConfigs()` metodu ile eklenti ayarları kolayca değiştirilebilir.
*   **Temiz ve Modüler Yapı:** Kolay anlaşılır ve sürdürülebilir kod mimarisi.
*   **Kolay Kullanım:** Basit HTML entegrasyonu ile hızlıca devreye alınabilir.
*   **Veri Filtreleme:** `showItems` dizisi ile hangi altın ve döviz türlerinin gösterileceği belirlenebilir.

## Desteklenen Veri Kodları

Eklenti tarafından görüntülenebilecek tüm altın ve döviz kodları aşağıda listelenmiştir. `showItems` dizisinde bu kodları kullanarak istediğiniz verileri seçebilirsiniz:

| Kod        | Açıklama             | İkon |
| :--------- | :------------------- | :--- |
| `HAS`      | Has Altın (24 Ayar)  | 🏆   |
| `GRAM_ALTIN` | Gram Altın           | G    |
| `CEYREK_YENI`| Yeni Çeyrek Altın    | ¼    |
| `CEYREK_ESKI`| Eski Çeyrek Altın    | ¼    |
| `YARIM_YENI` | Yeni Yarım Altın     | ½    |
| `YARIM_ESKI` | Eski Yarım Altın     | ½    |
| `TEK_YENI`   | Yeni Tam Altın       | 1    |
| `TEK_ESKI`   | Eski Tam Altın       | 1    |
| `USD`      | USD / TRY            | $    |
| `EUR`      | EUR / TRY            | €    |
| `ATA_LIRA` | Ata Lira             | 🪙   |
| `ATA_5LI`  | Ata 5li              | 🪙   |
| `GREMSE`   | Gremse Altın         | G    |
| `AYAR22`   | 22 Ayar Altın        | G    |
| `AYAR14`   | 14 Ayar Altın        | G    |

## Lisans

Bu proje açık kaynaklıdır ve MIT Lisansı altında dağıtılmaktadır. Daha fazla bilgi için `LICENSE` dosyasına bakınız (eğer varsa).
