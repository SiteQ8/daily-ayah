# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> Daily Ayah

<!-- film -->
![Ten seconds of Daily Ayah: the verse of 5 October with its meaning in English and its place in the Quran, then a reader types sovereignty and the whole surah Al-Mulk opens](docs/about/flow-en.gif)

One verse a day.

**[Open it](https://siteq8.github.io/daily-ayah/)** | [How it works](https://siteq8.github.io/daily-ayah/about/en/) | [بالعربية](#بالعربية)
<!-- /film -->

<p align="center">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>

<p align="center">«إِنَّ مَعَ الْعُسْرِ يُسْرًا»<br>الشرح 94:6</p>

One verse of the Quran a day, in the Uthmani script with its English translation, and the 114 surahs to read.

## What it does

- Shows one verse for each day in the order of the Quran, so the page goes through all 6,236 of them and begins again
- Opens any surah, found by its name in Arabic or English or by its number, with the translation under each verse
- Shows another verse on request and leads back to the one of the day, copies or shares it with its place, and opens its surah
- Adds a supplication of the day from the Quran, the hadith or the adhkar, and gives the source of each verse and hadith
- Reads in Arabic or English, by day or by night, on a phone or a desk

## Where the text comes from

No verse is typed by hand. The page keeps the basmala for when the service is out of reach and reads the rest when it opens. [The page about it](https://siteq8.github.io/daily-ayah/about/en/) shows one verse as an example, copied by a script from the same edition.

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

Then open `http://localhost:8000`. It needs the internet only for the text of the verses, because the typefaces are in `docs/about/fonts`. Without a connection, the list of surahs and the supplication still show.

<!-- about -->
Daily Ayah is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<div dir="rtl">

## بالعربية

<!-- film-ar -->
![عشر ثوان من آية اليوم: آية يوم 5 أكتوبر ومعناها بالإنجليزية واسم سورتها ورقمها، ثم يكتب القارئ الملك في البحث فتفتح السورة كاملة](docs/about/flow.gif)

آية كل يوم.

**[افتحها](https://siteq8.github.io/daily-ayah/)** | [شرحها](https://siteq8.github.io/daily-ayah/about/)
<!-- /film-ar -->

تعرض الصفحة كل يوم آية واحدة بالرسم العثماني مع ترجمة معناها بالإنجليزية، وتأتي الآيات على ترتيب المصحف من الفاتحة إلى الناس، ومن أراد أن يقرأ أكثر فتح أي سورة باسمها أو رقمها، أما النص والترجمة فتقرؤهما الصفحة من خدمة AlQuran Cloud عند فتحها.

آية اليوم من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

</div>
<!-- /about -->

## License

The code is under the [MIT License](LICENSE).
