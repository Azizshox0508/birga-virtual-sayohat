# Birga — virtual sayohat

Telegram Mini App uchun interaktiv demo: muzey zallari orasida sayr qiling, xotira suratini qo‘shing, savol-javob qiling va hamrohingizni taklif qiling.

## Ishga tushirish

`index.html` faylini statik web-server orqali oching. Masalan:

```sh
python3 -m http.server 8080
```

So‘ng `http://localhost:8080` manziliga kiring.

## Hozirgi demo chegaralari

- Xonalar orasida bosib o‘tish, ekspozitsiyalar, savollar va demo mini-o‘yin ishlaydi.
- Suratlar brauzer xotirasida ko‘rsatiladi; serverga yuklanmaydi va qayta kirganda saqlanmaydi.
- Taklif havolasi yaratiladi, lekin turli qurilmalar orasida jonli hamkorlik hozircha yo‘q. Sinxronlash uchun backend kerak.
- Telegram Web App SDK Telegram ichida ochilganda ishga tushadi. Bot va hosting sozlanishi hali kerak.
- Musiqa tugmasi hozircha interfeys demosi; audio trek ulanmagan.

## Keyingi bosqichlar

1. Bot yaratib, Mini App URL manzilini ulash.
2. Xona holati, suratlar va o‘yinlarni saqlash uchun backend hamda jonli sinxronlash qo‘shish.
3. Bir nechta juftlik bilan sinab ko‘rib, pullik xona/bezatish paketlariga talabni tekshirish.
