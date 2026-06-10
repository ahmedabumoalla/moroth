# منصة موروث

منصة عربية حديثة لمبادرة موروث، جاهزة للرفع على GitHub و Vercel.

## التشغيل المحلي

```bash
npm install
npm run dev
```

ثم افتح:

```text
http://localhost:3000
```

## الرفع على Vercel

1. ارفع المشروع إلى GitHub.
2. اربط المستودع في Vercel.
3. Framework Preset: Next.js.
4. Build Command: `npm run build`.
5. Output Directory: يترك فارغاً.

## مسار الشعار

تم وضع الشعار داخل:

```text
public/logo-moroth.png
```

إذا رغبت باستبداله مستقبلاً، استخدم نفس الاسم ونفس المسار حتى يعمل مباشرة بدون تعديل الأكواد.

## روابط الصور المفتوحة المصدر المستخدمة

الصور في معرض الهيرو مأخوذة من Wikimedia Commons عبر روابط مباشرة، ومذكورة هنا لتسهيل المراجعة والاستبدال عند الحاجة:

- Rijal Almaa village 2021: https://commons.wikimedia.org/wiki/File:Rijal_Almaa_village_2021.jpg
- Ushaiger Heritage Village, Najd, Saudi Arabia: https://commons.wikimedia.org/wiki/File:Ushaiger_Heritage_Village,_Najd,_Saudi_Arabia.jpg
- Old Jeddah Al Balad architecture: https://commons.wikimedia.org/wiki/File:Old_Jeddah_(Al_Balad)_architecture_3_Feb_2022.jpg
- At-Turaif District of Diriyah: https://commons.wikimedia.org/wiki/File:At-Turaif_District_of_Diriyah,_Saudi_Arabia.jpg
- Hegra Al-Ula Saudi Arabia: https://commons.wikimedia.org/wiki/File:Hegra,_Al-Ula,_Saudi_Arabia.png

## ملاحظات جاهزية

- المشروع مبني بـ Next.js App Router.
- الواجهة Responsive وتدعم العربية RTL.
- نموذج التواصل يحتوي API Route جاهز يرجع رسالة نجاح، ويمكن لاحقاً ربطه بالبريد أو قاعدة بيانات بدون تغيير الواجهة.
- لا توجد بيانات تجريبية خارج المطلوب.

## صور توثيق المشاريع المضافة

تمت إضافة الصور المرسلة داخل المشروع في المسار:

```text
public/projects/
```

الأسماء المستخدمة داخل الكود:

```text
public/projects/moroth-event-01.jpeg
public/projects/moroth-event-02.jpeg
public/projects/moroth-event-03.jpeg
public/projects/moroth-event-04.jpeg
public/projects/moroth-event-05.jpeg
```

تم دمجها في قسم مستقل بعنوان **من ذاكرة موروث الحيّة** بعد قسم مشاريع موروث، حتى تظهر كتوثيق بصري للمشاريع بدون التأثير على فكرة المنصة أو ترتيب الأقسام الأساسية.
