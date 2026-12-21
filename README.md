# BATTEL---FRIEND

## النشر على GitHub Pages
1. أنشئ مستودعاً على GitHub وارفع كل ملفات المجلد في الجذر.
2. Settings ثم Pages ثم Deploy from a branch ثم main ثم root.
3. افتح الرابط في Chrome على الهاتف واختر «إضافة إلى الشاشة الرئيسية».

## تفعيل الدخول عبر Gmail والغرف (Firebase)
1. أنشئ مشروعاً في console.firebase.google.com وأضف تطبيق ويب، ثم انسخ الإعدادات إلى `CFG` في أول السكربت داخل index.html.
2. Authentication ثم Sign-in method ثم فعّل Google.
3. في Authentication ثم Settings ثم Authorized domains أضف نطاقك `USERNAME.github.io`.
4. أنشئ Realtime Database وضع هذه القواعد:
```
{"rules":{"users":{"$u":{".read":"auth.uid==$u",".write":"auth.uid==$u"}},"rooms":{"$c":{".read":"auth!=null",".write":"auth!=null"}}}}
```
بدون هذه الخطوات تعمل اللعبة كضيف: صيد الدرونات والمتجر والإعدادات تعمل، وتُحفظ على الجهاز.
