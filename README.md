# Kişisel Portfolyo

React ile hazırlanmış kişisel portfolyo sitesi. Hakkımda, yetenekler, projeler ve iletişim bölümlerini tek sayfada toplar. Proje, [Create React App](https://github.com/facebook/create-react-app) ile başlatılmıştır.

## Yerel geliştirme

Depo kökünde Node.js ve npm ile çalıştırın.

```sh
npm ci
npm start
```

Tarayıcıda `http://localhost:3000` adresini açın. [`src/App.js`](src/App.js) ana sayfa bölümlerini birleştirir. Bölüm bileşenleri [`src/components/`](src/components/) altında, statik dosyalar [`public/`](public/) altındadır.

## Derleme ve test

- `npm run build` yayın çıktısını `build/` klasörüne üretir.
- `npm test` test çalıştırıcısını açar. [Mevcut test](src/App.test.js), Create React App şablonundaki bağlantıyı aradığı için portfolyonun mevcut içeriğine uyarlanmalıdır.
