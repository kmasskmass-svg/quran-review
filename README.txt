طريقة النشر على GitHub Pages
==========================
1) أنشئ مستودعًا جديدًا عامًّا (Public) على github.com، وليكن اسمه مثلًا: quran-review
2) ارفع كل الملفات كما هي إلى المستودع: index.html و app.html و og.png و version.json و manifest.webmanifest و icon-180.png و icon-192.png و icon-512.png
3) من Settings ثم Pages اختر: Deploy from a branch، والفرع main، والمجلد / (root)، ثم Save
4) بعد دقيقة أو دقيقتين يصبح الرابط:  https://اسم-المستخدم.github.io/quran-review/
   - صفحة التعريف هي هذا الرابط.
   - والتطبيق نفسه على:  https://اسم-المستخدم.github.io/quran-review/app.html

رابط الموقع بعد النشر:
  https://kmasskmass-svg.github.io/quran-review/
ورابط الصورة مضبوط مسبقًا في index.html، فلا يحتاج إلى تعديل.

عند كل تحديث للتطبيق
====================
ارفع الملفات الجديدة مكان القديمة، ومعها دائمًا ملف version.json.
هذا الملف هو الذي يجعل التطبيق المفتوح عند المستخدمين يُظهر شريط «يتوفر إصدار جديد»،
فإن نسيت رفعه وصل التحديث للمستخدمين عند فتحهم الصفحة من جديد، لكن دون تنبيه.
