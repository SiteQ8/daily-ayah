<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="Daily Ayah">
  </picture>
</p>
<!-- /logo -->

# آية اليوم | Daily Ayah

<p align="center">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>

<p align="center">«إِنَّ مَعَ الْعُسْرِ يُسْرًا»<br>الشرح 94:5</p>

One verse of the Quran a day, in the Uthmani script with its English translation, and the 114 surahs to read: [siteq8.github.io/daily-ayah](https://siteq8.github.io/daily-ayah/).

![The verse of the day, with its translation and its place in the Quran](docs/about/shot-en.webp)

## What it does

- Shows one verse for each day. The verses follow the order of the Quran, so the page goes through all 6,236 of them and begins again.
- Opens any surah, found by its name in Arabic or English or by its number, with the translation under each verse
- Shows another verse on request, copies or shares it with its place, and leads to its surah
- Adds a supplication of the day from the Quran, the hadith or the adhkar, and gives the source of each verse and hadith
- Reads in Arabic or English, by day or by night, on a phone or a desk

## Where the text comes from

No verse is typed into this repository, apart from the basmala, which the page keeps for when the service is out of reach. The page reads the text when it opens:

| Part | Source |
|------|--------|
| Arabic text | The `quran-uthmani` edition of [AlQuran Cloud](https://alquran.cloud/api) |
| English translation | Saheeh International, the `en.sahih` edition of the same service |
| Names and lengths of the surahs | A table in the page. It must add up to 6,236 verses, and the page checks that when it loads. |
| Supplications | Ten, in the page, each with its surah and verse or its collection of hadith |

Two addresses are used. A request carries the number of the surah and the verse, and no account or key:

| Address | Used for |
|---------|----------|
| `https://api.alquran.cloud/v1/ayah/{surah}:{verse}/editions/quran-uthmani,en.sahih` | One verse |
| `https://api.alquran.cloud/v1/surah/{number}/editions/quran-uthmani,en.sahih` | A whole surah |

A translation conveys the meaning of the Quran and does not replace the Arabic.

## Run it

The whole page is one file of HTML, CSS and JavaScript with no build step.

```bash
git clone https://github.com/SiteQ8/daily-ayah.git
cd daily-ayah
python3 -m http.server 8000 --directory docs
```

Then open `http://localhost:8000`. It needs the internet for the text of the verses and for the Amiri typefaces. Without it, the list of surahs and the supplication still show.

<!-- about -->
## About

Daily Ayah is a page that shows one verse a day in the Uthmani script with its English translation, and opens any of the 114 surahs to read. It is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. The page suits whoever wants to stop at one verse a day and its meaning. The verses follow the order of the Quran, from al-Fatihah to al-Nas.

<div dir="rtl">

## عن الأداة

آية اليوم صفحة تعرض كل يوم آية واحدة بالرسم العثماني مع ترجمة معناها بالإنجليزية، ومنها تقرأ سور القرآن كلها.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت.

تناسب الصفحة من يريد أن يقف كل يوم عند آية واحدة ومعناها، فالآيات تأتي على ترتيب المصحف من الفاتحة إلى الناس.

</div>
<!-- /about -->

## License

The code is under the [MIT License](LICENSE).
