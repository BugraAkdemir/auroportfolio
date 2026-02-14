# AuraPortfolio - Geliştirici Portfolyo Şablonu

React, TypeScript ve Vite ile oluşturulmuş modern, yüksek performanslı bir geliştirici portfolyo şablonu. Premium karanlık tema, glassmorphism arayüzü, 3D interaktif elementler ve akıcı kaydırma animasyonları içerir.

![Hero Bölümü](screenshot/hero.png)

## 🚀 Özellikler

- **Modern Teknoloji:** Işık hızında performans için React 18, TypeScript ve Vite ile geliştirildi.
- **Premium Tasarım:** Altın/amber detaylı karanlık tema ve buzlu cam (glassmorphism) kartlar.
- **İnteraktif Arayüz:**
  - **3D Tilt Kartlar:** Proje kartları fare hareketine göre 3D uzayda eğilir.
  - **Manyetik Butonlar:** CTA butonları fare imlecine doğru manyetik olarak çekilir.
  - **Glitch Efekti:** İsim üzerinde fareyle gelindiğinde siber tarzı bozulma efekti çalışır.
  - **Özel İmleç:** Animasyonlu ve durum duyarlı özel fare imleci.
- **Dinamik İçerik:** Tüm içerik tek bir dosyadan (`src/data/content.tsx`) yönetilir, kod bilmeden kolayca düzenlenebilir.
- **Tam Duyarlı (Responsive):** Mobilden masaüstüne tüm cihazlar için optimize edilmiştir.
- **Animasyonlar:** Framer Motion kullanılarak hazırlanmış giriş ve kaydırma animasyonları.

## 📸 Ekran Görüntüleri

### Projeler Bölümü

Çalışmalarınızı sergileyen interaktif 3D kartlar.
![Projeler](screenshot/projects.png)

### Yetenekler (Tech Stack)

Yetenek seviyelerinizi gösteren görsel çubuklar.
![Yetenekler](screenshot/tech.png)

### Deneyim (Experience)

Profesyonel iş geçmişi zaman çizelgesi.
![Deneyim](screenshot/expe.png)

### Hakkında & İstatistikler

Kişisel biyografi ve önemli istatistikler.
![Hakkında](screenshot/about.png)

### İletişim

Temiz iletişim formu ve sosyal medya bağlantıları.
![İletişim](screenshot/contact.png)

## 🛠️ Kurulum

1. **Depoyu klonlayın:**

    ```bash
    git clone https://github.com/kullaniciadi/portfolio-template.git
    cd portfolio-template
    ```

2. **Bağımlılıkları yükleyin:**

    ```bash
    npm install
    ```

3. **Yerel sunucuyu başlatın:**

    ```bash
    npm run dev
    ```

4. **Üretim için derleyin (Build):**

    ```bash
    npm run build
    ```

## 📝 Özelleştirme

Kod bileşenlerine dokunmadan tüm içeriği kolayca güncelleyebilirsiniz. `src/data/content.tsx` dosyasını açın ve ilgili objeleri düzenleyin:

```typescript
// src/data/content.tsx

export const heroData = {
  name: "Adınız Soyadınız",
  role: "Ünvanınız",
  // ...
}
```

## 🎨 Teknoloji Yığını

- **Framework:** React + TypeScript
- **Build Aracı:** Vite
- **Stil:** CSS Modules & Değişkenler (Tailwind gerektirmez)
- **Animasyon:** Framer Motion
- **İkonlar:** Lucide React

## 📄 Lisans

MIT Lisansı. Bu şablonu kişisel portfolyonuz için özgürce kullanabilirsiniz!
