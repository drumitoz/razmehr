(function () {
  'use strict';

  const liveOverrides = {
    en: {
      "+۴۰۰ نفر خریداری کرده‌اند": "400+ people have purchased this course",
      "در حال برگزاری": "Course in Progress",
      "پایان یافته": "Course Completed",
      "این دوره پایان یافته است": "This course has ended"
    },
    tr: {
      "+۴۰۰ نفر خریداری کرده‌اند": "400'den fazla kişi bu eğitimi satın aldı",
      "در حال برگزاری": "Eğitim Devam Ediyor",
      "پایان یافته": "Eğitim Tamamlandı",
      "این دوره پایان یافته است": "Bu eğitim sona erdi"
    },
    ar: {
      "+۴۰۰ نفر خریداری کرده‌اند": "اشترى هذه الدورة أكثر من 400 شخص",
      "در حال برگزاری": "الدورة جارية الآن",
      "پایان یافته": "انتهت الدورة",
      "این دوره پایان یافته است": "انتهت هذه الدورة",
      "نوبت آنلاین": "حجز موعد عبر الإنترنت",
      "انتخاب روز و ساعت": "اختيار اليوم والساعة"
    }
  };

  window.RAZMEHR_APPLY_LIVE_TRANSLATIONS = (language) => {
    const key = 'RAZMEHR_TRANSLATIONS_' + language.toUpperCase();
    if (window[key]) Object.assign(window[key], liveOverrides[language] || {});
  };
  ['en', 'tr', 'ar'].forEach(window.RAZMEHR_APPLY_LIVE_TRANSLATIONS);
})();
