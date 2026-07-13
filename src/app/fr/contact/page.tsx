import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contactez Y&ZLand Tours',
  description: 'Contactez Y&ZLand Tours pour un voyage sur mesure au Maroc. Réponse en moins d\'une heure. Sans engagement, conseils gratuits.',
};

export default function FrContactPage() {
  return (
    <>
      <main className="bg-[var(--plaster)] min-h-screen">
        <div className="max-w-2xl ms-auto me-auto ps-4 pe-4 py-16 sm:py-20">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[var(--charcoal)] text-center border-b border-[var(--sand)] pb-4 mb-4">
            Contactez‑nous
          </h1>
          <p className="text-center text-[var(--charcoal)] opacity-80 mb-10 text-lg">
            Posez une question, demandez un devis ou réservez votre circuit. Nous répondons rapidement.
          </p>
          <form
            action="https://formspree.io/f/mbdqzavl"
            method="POST"
            className="space-y-5 bg-[var(--plaster)] border border-[var(--sand)] p-6 sm:p-8"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[var(--charcoal)] mb-1">Nom *</label>
              <input type="text" name="name" id="name" required className="w-full border border-[var(--sand)] px-4 py-3 text-sm bg-[var(--plaster)] text-[var(--charcoal)] focus:border-[var(--brass)] focus:ring-1 focus:ring-[var(--brass)] outline-none" placeholder="Votre nom complet" />
              <input type="text" name="_gotcha" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[var(--charcoal)] mb-1">E‑mail *</label>
              <input type="email" name="email" id="email" required className="w-full border border-[var(--sand)] px-4 py-3 text-sm bg-[var(--plaster)] text-[var(--charcoal)] focus:border-[var(--brass)] focus:ring-1 focus:ring-[var(--brass)] outline-none" placeholder="votre@email.com" />
            </div>
            <div>
              <label htmlFor="tour" className="block text-sm font-medium text-[var(--charcoal)] mb-1">Circuit souhaité</label>
              <select name="tour" id="tour" className="w-full border border-[var(--sand)] px-4 py-3 text-sm bg-[var(--plaster)] text-[var(--charcoal)] focus:border-[var(--brass)] focus:ring-1 focus:ring-[var(--brass)] outline-none">
                <option value="">Sélectionnez un circuit</option>
                <option value="Grand Morocco Tour 9D">Grand Tour du Maroc – 9 Jours</option>
                <option value="Sahara 3D">Sahara – Expérience 3 Jours</option>
                <option value="Imperial Cities">Circuit Villes Impériales</option>
                <option value="Chefchaouen">Chefchaouen – La Perle Bleue</option>
                <option value="Akchour">Akchour – Cascades et Nature</option>
                <option value="Marrakech Agafay">Marrakech & Agafay</option>
                <option value="Atlas Escape">Échappée dans l’Atlas</option>
                <option value="Other">Autre / Sur mesure</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-[var(--charcoal)] mb-1">Message *</label>
              <textarea name="message" id="message" rows={5} required className="w-full border border-[var(--sand)] px-4 py-3 text-sm bg-[var(--plaster)] text-[var(--charcoal)] focus:border-[var(--brass)] focus:ring-1 focus:ring-[var(--brass)] outline-none" placeholder="Quel circuit ? Quelles dates ? Nombre de voyageurs ?" />
            </div>
            <button type="submit" className="w-full bg-[var(--terra)] hover:bg-[var(--brass)] text-[var(--plaster)] font-semibold py-3 transition-colors text-sm">
              Envoyer le message
            </button>
            <p className="text-xs text-[var(--charcoal)] opacity-60 text-center mt-4">
              Nous respectons votre vie privée. Vos données ne sont jamais partagées. En soumettant ce formulaire, vous acceptez notre Politique de confidentialité.
            </p>
          </form>
          <div className="text-center mt-8 paypal-option">
            <p className="text-sm text-[var(--charcoal)] opacity-60">Ou payez instantanément via PayPal :</p>
            <a href="https://www.paypal.me/chkouri" target="_blank" className="inline-block bg-[#ffc439] text-[var(--charcoal)] px-8 py-4 font-bold hover:bg-[#f5b000] transition mt-2">
              <svg className="w-5 h-5 inline-block me-2" fill="currentColor" viewBox="0 0 24 24"><path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74l1.287-8.162a.641.641 0 0 1 .633-.54h4.604a4.132 4.132 0 0 1 4.069 3.42 4.132 4.132 0 0 1-4.069 4.84H5.513l-.26 1.637a.641.641 0 0 1-.633.545zM5.59 12.76h3.343a2.77 2.77 0 0 0 2.735-2.29 2.77 2.77 0 0 0-2.735-3.25H6.096l-.519 3.26h2.013a1.33 1.33 0 0 1 1.312 1.11 1.33 1.33 0 0 1-1.312 1.56H5.59zm12.464 5.085a3.585 3.585 0 0 1-3.557-3.015 3.585 3.585 0 0 1 3.557-4.155h2.656l.26-1.637a.641.641 0 0 1 .633-.54h2.607a.641.641 0 0 1 .633.74l-1.287 8.162a.641.641 0 0 1-.633.54h-4.604a3.585 3.585 0 0 1-3.558 3.015zm0-2.13a1.455 1.455 0 0 0 1.442-1.235 1.455 1.455 0 0 0-1.442-1.685h-2.92l-.182 1.15a1.455 1.455 0 0 0 1.442 1.77h2.66z"/></svg>
              Payer avec PayPal
            </a>
            <p className="text-xs text-[var(--charcoal)] opacity-50 mt-1">Pas de compte PayPal ? Carte bancaire acceptée.</p>
          </div>
          <div className="text-center mt-8">
            <p className="text-sm text-[var(--charcoal)] opacity-60">Ou contactez‑nous sur WhatsApp :</p>
            <a href="https://wa.me/212621405131" target="_blank" className="inline-block mt-2 bg-[var(--terra)] hover:bg-[var(--brass)] text-[var(--plaster)] font-semibold px-6 py-3 transition-colors text-sm">
              <svg className="w-5 h-5 inline-block me-2" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
              Discuter sur WhatsApp
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
