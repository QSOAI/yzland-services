import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'اتصل بـ Y&ZLand Tours',
  description: 'تواصل معنا لتخطيط رحلتك المخصصة إلى المغرب. نرد خلال ساعة.',
};

export default function ContactPage() {
  return (
    <>
      <main className="bg-[var(--plaster)] min-h-screen">
        <div className="max-w-2xl ms-auto me-auto ps-4 pe-4 py-16 sm:py-20">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[var(--charcoal)] text-center border-b border-[var(--sand)] pb-4 mb-4">
            اتصل بنا
          </h1>
          <p className="text-center text-[var(--charcoal)] opacity-80 mb-10 text-lg">
            اطرح سؤالاً، اطلب عرض سعر، أو احجز رحلتك. نحن نرد بسرعة.
          </p>
          <form
            action="https://formspree.io/f/mbdqzavl"
            method="POST"
            className="space-y-5 bg-[var(--plaster)] border border-[var(--sand)] p-6 sm:p-8"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[var(--charcoal)] mb-1">الاسم *</label>
              <input type="text" name="name" id="name" required className="w-full border border-[var(--sand)] px-4 py-3 text-sm bg-[var(--plaster)] text-[var(--charcoal)] focus:border-[var(--brass)] focus:ring-1 focus:ring-[var(--brass)] outline-none" placeholder="اسمك الكامل" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[var(--charcoal)] mb-1">البريد الإلكتروني *</label>
              <input type="email" name="email" id="email" required className="w-full border border-[var(--sand)] px-4 py-3 text-sm bg-[var(--plaster)] text-[var(--charcoal)] focus:border-[var(--brass)] focus:ring-1 focus:ring-[var(--brass)] outline-none" placeholder="your@email.com" />
            </div>
            <div>
              <label htmlFor="tour" className="block text-sm font-medium text-[var(--charcoal)] mb-1">اهتمامك بالرحلة</label>
              <select name="tour" id="tour" className="w-full border border-[var(--sand)] px-4 py-3 text-sm bg-[var(--plaster)] text-[var(--charcoal)] focus:border-[var(--brass)] focus:ring-1 focus:ring-[var(--brass)] outline-none">
                <option value="">اختر رحلة</option>
                <option value="Grand Morocco Tour 9D">جولة المغرب الكبرى – 9 أيام</option>
                <option value="Sahara 3D">تجربة الصحراء – 3 أيام</option>
                <option value="Imperial Cities">جولة المدن الإمبراطورية</option>
                <option value="Chefchaouen">شفشاون – اللؤلؤة الزرقاء</option>
                <option value="Akchour">أكشور – الشلالات والطبيعة</option>
                <option value="Marrakech Agafay">مراكش وأكافاي</option>
                <option value="Atlas Escape">رحلة جبال الأطلس</option>
                <option value="Other">أخرى / مخصصة</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-[var(--charcoal)] mb-1">الرسالة *</label>
              <textarea name="message" id="message" rows={5} required className="w-full border border-[var(--sand)] px-4 py-3 text-sm bg-[var(--plaster)] text-[var(--charcoal)] focus:border-[var(--brass)] focus:ring-1 focus:ring-[var(--brass)] outline-none" placeholder="أي رحلة؟ التواريخ المفضلة؟ عدد المسافرين؟" />
            </div>
            <button type="submit" className="w-full bg-[var(--terra)] hover:bg-[var(--brass)] text-[var(--plaster)] font-semibold py-3 transition-colors text-sm">
              إرسال الرسالة
            </button>
          </form>
          <div className="text-center mt-8">
            <p className="text-sm text-[var(--charcoal)] opacity-60">أو تواصل معنا عبر واتساب:</p>
            <a href="https://wa.me/212619852591" target="_blank" className="inline-block mt-2 bg-[var(--terra)] hover:bg-[var(--brass)] text-[var(--plaster)] font-semibold px-6 py-3 transition-colors text-sm">
              الدردشة عبر واتساب
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
