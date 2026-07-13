import Footer from '@/components/Footer';

export default function PrivacyPolicyPage() {
  return (
    <>
      <main className="max-w-3xl mx-auto px-4 py-16 prose prose-gray">
        <h1 className="text-3xl font-semibold mb-6">سياسة الخصوصية</h1>
        <p className="opacity-80"><em>آخر تحديث: 30 أبريل 2026</em></p>
        
        <h2 className="text-xl font-bold mt-6 mb-2">1. من نحن</h2>
        <p>YZLand Travel (&quot;YZLand&quot;) هي شركة سياحة مقرها المغرب تقدم رحلات خاصة.</p>
        <ul>
          <li><strong>البريد الإلكتروني:</strong> Chkouriyoussef3@gmail.com</li>
          <li><strong>واتساب:</strong> +212 619 852 591</li>
        </ul>

        <h2 className="text-xl font-bold mt-6 mb-2">2. البيانات التي نجمعها</h2>
        <p>نجمع فقط ما تقدمه طواعية عبر واتساب، البريد الإلكتروني، أو نموذج الاتصال: الاسم، تفاصيل الاتصال، وتفضيلات السفر.</p>

        <h2 className="text-xl font-bold mt-6 mb-2">3. كيف نستخدمها</h2>
        <p>للرد على الاستفسارات، تلبية الحجوزات، وإرسال معلومات التسويق بموافقتك الصريحة.</p>

        <h2 className="text-xl font-bold mt-6 mb-2">4. حفظ البيانات</h2>
        <p>بيانات الحجز: 5 سنوات. الاستفسارات بدون حجز: 12 شهراً.</p>

        <h2 className="text-xl font-bold mt-6 mb-2">5. المشاركة</h2>
        <p>نشارك بياناتك فقط مع المرشدين، السائقين، وشركاء الإقامة في المغرب لتنفيذ رحلتك. لا نبيع بياناتك أبداً.</p>

        <h2 className="text-xl font-bold mt-6 mb-2">6. القانون المغربي 09-08 (CNDP)</h2>
        <p>نحن نلتزم بقانون حماية البيانات المغربي.</p>
      </main>
      <Footer />
    </>
  );
}
