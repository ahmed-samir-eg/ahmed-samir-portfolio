/* ============================================================
   AHMED SAMIR — portfolio data
   ------------------------------------------------------------
   This is the only file you edit to change the site.
   Easiest way: open add.html in your phone browser.

   Fields:
     portrait  — hero photo: a link, or a path inside assets/ (e.g. "assets/portrait.jpg")
                 leave "" and the page runs without it
     showreel  — showreel link (YouTube). Leave "" and the page shows a "coming" slot
     videos[]  — one entry per piece, in the order they appear:
        url     the link the card opens, or a local file such as
                "assets/videos/clip.mp4" (plays on the page, no link-out)
        title   the title (Arabic stays Arabic)
        thumb   image link, or "assets/thumbs/name.jpg". Leave "" for a designed text card
        tag     short label above the title: NEWS, PODCAST, REELS, PROMO, ARCHIVE
        source  channel or account name
   ============================================================ */

window.PORTFOLIO = {
  portrait: "",
  showreel: "",

  videos: [
    {
      url: "https://www.youtube.com/watch?v=zHeXzh3pzmY",
      title: "هل تنتهي الحرب في غزة وتبدأ في جنوب لبنان.. سيناريوهات مقلقة تنذر بحرب وشيكة بين إسرائيل وحزب الله!",
      thumb: "assets/thumbs/zHeXzh3pzmY.jpg",
      tag: "NEWS",
      source: "الخليج 24"
    },
    {
      url: "https://www.youtube.com/watch?v=BuIwLhWEKGU",
      title: "مفاجأة خطيرة.. ليلى عبد اللطيف تتنبأ باغتيال شخصية عربية كبيرة.. وكارثة على دول المنطقة",
      thumb: "assets/thumbs/BuIwLhWEKGU.jpg",
      tag: "NEWS",
      source: "الخليج 24"
    },
    {
      url: "https://www.youtube.com/watch?v=IFymo-I03Gg",
      title: "شكرا على حسن تعاونكم معنا.. 6 صفحات من السيسي لترامب تهز نفوذ أمريكا في المنطقة.. خطوات أغضبت واشنطن",
      thumb: "assets/thumbs/IFymo-I03Gg.jpg",
      tag: "NEWS",
      source: "مباشر 24"
    },
    {
      url: "https://www.youtube.com/watch?v=cfRYxniJrlM",
      title: "أسرار وفيق ناصر وملفات السويداء الدموية!",
      thumb: "assets/thumbs/cfRYxniJrlM.jpg",
      tag: "NEWS",
      source: "طق حنك بلص"
    },
    {
      url: "https://www.youtube.com/watch?v=3pCeJ-lLXGw",
      title: "هل تسلم روسيا بشار الأسد إلى أحمد الشرع؟",
      thumb: "assets/thumbs/3pCeJ-lLXGw.jpg",
      tag: "NEWS",
      source: "طق حنك بلص"
    },
    {
      url: "https://www.youtube.com/watch?v=7Sl-UwQaNEU",
      title: "كيف لعب الأسد كاندي كراش بينما تسقط عاصمته؟",
      thumb: "assets/thumbs/7Sl-UwQaNEU.jpg",
      tag: "NEWS",
      source: "طق حنك"
    },
    {
      url: "https://www.youtube.com/watch?v=RK3QZhZcYzE",
      title: "إماراتية من أصل فلسطيني.. خبايا ترشيح محمد بن زايد لانانا نسيبا لقيادة الأمم المتحدة!",
      thumb: "assets/thumbs/RK3QZhZcYzE.jpg",
      tag: "NEWS",
      source: "الخليج 360"
    },
    {
      url: "https://www.youtube.com/watch?v=ULTnW2bl68s",
      title: "لعنة الثروة.. انهيار إمبراطورية عائلة مردوخ!",
      thumb: "assets/thumbs/ULTnW2bl68s.jpg",
      tag: "NEWS",
      source: "الصفقة"
    },
    {
      url: "https://www.youtube.com/watch?v=VwTygFGtNeQ",
      title: "نظرية “الفطاطري” في الدراما وصفقة مي عمر وعقدة العوضي.. طارق الشناوي يفتح ملفات النجوم بلا مجاملات",
      thumb: "assets/thumbs/VwTygFGtNeQ.jpg",
      tag: "PODCAST",
      source: "بودكاست بالعربي"
    },
    {
      url: "https://www.youtube.com/watch?v=79rRL9HYSGw",
      title: "أجرأ حوار لمجدي الجلاد مع بودكاست بالعربي: أسرار تُنشر لأول مرة عن مشاهير الإعلام والسياسة",
      thumb: "assets/thumbs/79rRL9HYSGw.jpg",
      tag: "PODCAST",
      source: "بودكاست بالعربي"
    },
    {
      url: "assets/videos/ig-DQW10.mp4",
      title: "Bardalis Resto Cafe — live sax and dinner service",
      thumb: "assets/thumbs/ig-DQW10.jpg",
      tag: "REELS",
      source: "Instagram · bardalisrestocafe"
    },
    {
      url: "assets/videos/ig-DQRO6.mp4",
      title: "Bardalis Resto Cafe — the terrace at night",
      thumb: "assets/thumbs/ig-DQRO6.jpg",
      tag: "REELS",
      source: "Instagram · bardalisrestocafe"
    },
    {
      url: "assets/videos/fb-1425672185681899.mp4",
      title: "وصلنا.. لأكثر من هم في حاجة إلينا",
      thumb: "assets/thumbs/fb-1425672185681899.jpg",
      tag: "PROMO",
      source: "جمعية الباقيات الصالحات"
    },
    {
      url: "assets/videos/fb-575999031562544.mp4",
      title: "الجوايز الكبرى خلاص مبقتش حلم",
      thumb: "assets/thumbs/fb-575999031562544.jpg",
      tag: "PROMO",
      source: "سايبس للدهانات"
    },
    {
      url: "assets/videos/fb-1272901808164576.mp4",
      title: "في نهاية رحلتك في الدنيا مش هتتسأل كسبت إيه؟ هتتسأل عملت إيه؟",
      thumb: "assets/thumbs/fb-1272901808164576.jpg",
      tag: "PROMO",
      source: "بنك الشفاء المصرى"
    },
    {
      url: "assets/videos/gladroof.mp4",
      title: "الغضروف — د. عمرو أمل",
      thumb: "assets/thumbs/drive-gladroof.jpg",
      tag: "REELS",
      source: "د. عمرو أمل"
    },
    {
      url: "assets/videos/event-design-bil-arabi.mp4",
      title: "Design بالعربي — AUC Tahrir Square",
      thumb: "assets/thumbs/drive-event.jpg",
      tag: "REELS",
      source: "Event coverage"
    }
  ]
};
