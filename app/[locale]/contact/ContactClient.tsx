'use client';

import React, { useState } from 'react';
import { 
  Mail, 
  MapPin, 
  Send, 
  MessageCircle, 
  CheckCircle2, 
  ArrowRight,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { siteConfig } from '@/lib/siteConfig';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export default function ContactClient() {
  const t = useTranslations('Contact');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const inquiryKeys = ['wholesale', 'privateLabel', 'samples', 'distribution', 'other'] as const;
  const quantityKeys = ['samples', 'small', 'medium', 'large', 'unsure'] as const;
  const contactKeys = ['email', 'whatsapp', 'phone'] as const;
  const productKeys = ['argan', 'oils', 'clays', 'hammam', 'hydrosols', 'haircare', 'gourmet', 'packaging'] as const;

  function toggleProduct(key: string) {
    setSelectedProducts((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage('');

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() || '';
    if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
      setStatus('error');
      setErrorMessage(t('form.missingKeyMsg'));
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);

    setStatus('submitting');
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: siteConfig.brandName,
          subject: `New inquiry: ${formData.get('inquiryType') || 'General'} — ${formData.get('company') || formData.get('name')}`,
          name: formData.get('name'),
          email: formData.get('email'),
          company: formData.get('company') || '',
          country: formData.get('country') || '',
          phone: formData.get('phone') || '',
          preferred_contact: formData.get('contactMethod') || '',
          inquiry_type: formData.get('inquiryType') || '',
          estimated_quantity: formData.get('quantity') || '',
          products_of_interest: selectedProducts
            .map((k) => t(`form.options.products.${k}` as 'form.options.products.argan'))
            .join(', '),
          message: formData.get('message'),
          botcheck: Boolean(formData.get('botcheck')),
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        form.reset();
        setSelectedProducts([]);
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMessage(data?.message || t('form.errorMsg'));
      }
    } catch {
      setStatus('error');
      setErrorMessage(t('form.errorMsg'));
    }
  }

  const contactCards = [
    { 
      title: t('cards.whatsapp.title'), 
      info: t('cards.whatsapp.info'), 
      link: siteConfig.whatsappUrl,
      icon: MessageCircle,
      color: "bg-teal/10 text-teal",
      sub: t('cards.whatsapp.sub')
    },
    { 
      title: t('cards.email.title'), 
      info: t('cards.email.info'), 
      link: `mailto:${siteConfig.exportEmail}`,
      icon: Mail,
      color: "bg-sunrise/10 text-sunrise"
    },
    { 
      title: t('cards.location.title'), 
      info: t('cards.location.info'), 
      link: "https://www.google.com/maps/search/?api=1&query=JW8W%2BXC8%2C%20Rue%20El%20Bayrouni%2C%20Marrakech%2040150%2C%20Morocco",
      icon: MapPin,
      color: "bg-deep-navy/10 text-deep-navy",
      sub: t('cards.location.sub')
    }
  ];

  const helpItems = [
    t('help.item1'),
    t('help.item2'),
    t('help.item3'),
    t('help.item4')
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-deep-navy overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <MessageCircle className="w-64 h-64 text-white" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">
              {t('hero.title')} <span className="text-sunrise italic">{t('hero.titleAccent')}</span>
            </h1>
            <p className="text-xl text-white/80 font-light leading-relaxed mb-8">
              {t('hero.p1')}
            </p>
            <p className="text-lg text-white/60 font-light">
              {t('hero.p2')}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="relative -mt-16 z-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactCards.map((card, idx) => (
            <a 
              href={card.link} 
              key={idx} 
              className="bg-white p-10 rounded-[3rem] border border-sand shadow-2xl shadow-sand/20 hover:border-sunrise/30 hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className={`w-16 h-16 ${card.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                <card.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-deep-navy mb-2">{card.title}</h3>
              <p className="text-muted font-medium mb-1">{card.info}</p>
              {'sub' in card && card.sub && <p className="text-sm text-muted/60">{card.sub}</p>}
            </a>
          ))}
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
            
            {/* Left: Content */}
            <div className="space-y-16 lg:col-span-5">
              <div className="space-y-8">
                <h2 className="text-4xl font-serif font-bold text-deep-navy">{t('help.title')}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {helpItems.map((item, idx) => (
                    <div key={idx} className="flex gap-4 p-6 bg-sand/5 rounded-2xl border border-sand/30">
                      <CheckCircle2 className="w-6 h-6 text-sunrise shrink-0" />
                      <p className="text-deep-navy font-medium text-sm leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-12 bg-sand/10 rounded-[4rem] border border-sand relative overflow-hidden">
                <div className="relative z-10 space-y-6">
                  <h3 className="text-3xl font-sans font-bold text-deep-navy">{t('b2b.title')}</h3>
                  <p className="text-muted leading-relaxed">
                    {t('b2b.p1')}
                  </p>
                  <p className="text-muted leading-relaxed">
                    {t('b2b.p2')}
                  </p>
                  <div className="flex items-center gap-2 text-deep-navy font-bold pt-4">
                    <span>{t('b2b.cta')}</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="bg-white p-6 sm:p-10 lg:p-14 rounded-[2.5rem] sm:rounded-[3.5rem] border border-sand shadow-2xl relative lg:col-span-7">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Send className="w-32 h-32" />
              </div>
              
              <div className="space-y-8 relative z-10">
                <div className="space-y-2 text-center lg:text-left">
                  <h3 className="text-3xl font-serif font-bold text-deep-navy">{t('form.title')}</h3>
                  <p className="text-muted">{t('form.description')}</p>
                </div>

                {status === 'success' ? (
                  <div className="p-8 bg-teal/10 border border-teal/20 rounded-[2rem] text-center space-y-4">
                    <div className="w-16 h-16 bg-teal/20 text-teal rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="text-2xl font-serif font-bold text-deep-navy">{t('form.successTitle')}</h4>
                    <p className="text-muted">{t('form.successMsg')}</p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="px-8 py-3 bg-deep-navy text-white rounded-full font-bold text-sm hover:bg-sunrise hover:text-deep-navy transition-all"
                    >
                      {t('form.sendAnother')}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <input
                      type="checkbox"
                      name="botcheck"
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="cf-name" className="text-xs font-bold uppercase tracking-widest text-deep-navy ml-2">{t('form.labels.name')} *</label>
                        <input
                          id="cf-name"
                          type="text"
                          name="name"
                          required
                          placeholder={t('form.placeholders.name')}
                          className="w-full px-6 py-4 bg-sand/10 border border-sand/60 rounded-2xl text-deep-navy placeholder:text-muted/50 focus:ring-2 focus:ring-sunrise focus:border-transparent outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="cf-email" className="text-xs font-bold uppercase tracking-widest text-deep-navy ml-2">{t('form.labels.email')} *</label>
                        <input
                          id="cf-email"
                          type="email"
                          name="email"
                          required
                          placeholder={t('form.placeholders.email')}
                          className="w-full px-6 py-4 bg-sand/10 border border-sand/60 rounded-2xl text-deep-navy placeholder:text-muted/50 focus:ring-2 focus:ring-sunrise focus:border-transparent outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="cf-company" className="text-xs font-bold uppercase tracking-widest text-deep-navy ml-2">{t('form.labels.company')}</label>
                        <input
                          id="cf-company"
                          type="text"
                          name="company"
                          placeholder={t('form.placeholders.company')}
                          className="w-full px-6 py-4 bg-sand/10 border border-sand/60 rounded-2xl text-deep-navy placeholder:text-muted/50 focus:ring-2 focus:ring-sunrise focus:border-transparent outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="cf-country" className="text-xs font-bold uppercase tracking-widest text-deep-navy ml-2">{t('form.labels.country')}</label>
                        <input
                          id="cf-country"
                          type="text"
                          name="country"
                          placeholder={t('form.placeholders.country')}
                          className="w-full px-6 py-4 bg-sand/10 border border-sand/60 rounded-2xl text-deep-navy placeholder:text-muted/50 focus:ring-2 focus:ring-sunrise focus:border-transparent outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="cf-phone" className="text-xs font-bold uppercase tracking-widest text-deep-navy ml-2">{t('form.labels.phone')}</label>
                        <input
                          id="cf-phone"
                          type="tel"
                          name="phone"
                          placeholder={t('form.placeholders.phone')}
                          className="w-full px-6 py-4 bg-sand/10 border border-sand/60 rounded-2xl text-deep-navy placeholder:text-muted/50 focus:ring-2 focus:ring-sunrise focus:border-transparent outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="cf-contactMethod" className="text-xs font-bold uppercase tracking-widest text-deep-navy ml-2">{t('form.labels.contactMethod')}</label>
                        <select
                          id="cf-contactMethod"
                          name="contactMethod"
                          defaultValue=""
                          className="w-full px-6 py-4 bg-sand/10 border border-sand/60 rounded-2xl text-deep-navy placeholder:text-muted/50 focus:ring-2 focus:ring-sunrise focus:border-transparent outline-none transition-all appearance-none cursor-pointer"
                        >
                          <option value="" disabled>{t('form.placeholders.select')}</option>
                          {contactKeys.map((k) => (
                            <option key={k} value={t(`form.options.contact.${k}` as 'form.options.contact.email')}>
                              {t(`form.options.contact.${k}` as 'form.options.contact.email')}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="cf-inquiryType" className="text-xs font-bold uppercase tracking-widest text-deep-navy ml-2">{t('form.labels.inquiryType')} *</label>
                        <select
                          id="cf-inquiryType"
                          name="inquiryType"
                          defaultValue=""
                          required
                          className="w-full px-6 py-4 bg-sand/10 border border-sand/60 rounded-2xl text-deep-navy placeholder:text-muted/50 focus:ring-2 focus:ring-sunrise focus:border-transparent outline-none transition-all appearance-none cursor-pointer"
                        >
                          <option value="" disabled>{t('form.placeholders.select')}</option>
                          {inquiryKeys.map((k) => (
                            <option key={k} value={t(`form.options.inquiry.${k}` as 'form.options.inquiry.wholesale')}>
                              {t(`form.options.inquiry.${k}` as 'form.options.inquiry.wholesale')}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="cf-quantity" className="text-xs font-bold uppercase tracking-widest text-deep-navy ml-2">{t('form.labels.quantity')}</label>
                        <select
                          id="cf-quantity"
                          name="quantity"
                          defaultValue=""
                          className="w-full px-6 py-4 bg-sand/10 border border-sand/60 rounded-2xl text-deep-navy placeholder:text-muted/50 focus:ring-2 focus:ring-sunrise focus:border-transparent outline-none transition-all appearance-none cursor-pointer"
                        >
                          <option value="" disabled>{t('form.placeholders.select')}</option>
                          {quantityKeys.map((k) => (
                            <option key={k} value={t(`form.options.quantity.${k}` as 'form.options.quantity.samples')}>
                              {t(`form.options.quantity.${k}` as 'form.options.quantity.samples')}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <fieldset className="space-y-3">
                      <legend className="text-xs font-bold uppercase tracking-widest text-deep-navy ml-2 mb-3">{t('form.labels.products')}</legend>
                      <div className="flex flex-wrap gap-2">
                        {productKeys.map((k) => {
                          const active = selectedProducts.includes(k);
                          return (
                            <button
                              key={k}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleProduct(k)}
                              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                                active
                                  ? 'bg-deep-navy text-white border-deep-navy'
                                  : 'bg-white text-deep-navy border-sand hover:border-sunrise'
                              }`}
                            >
                              {t(`form.options.products.${k}` as 'form.options.products.argan')}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="space-y-2">
                      <label htmlFor="cf-message" className="text-xs font-bold uppercase tracking-widest text-deep-navy ml-2">{t('form.labels.message')} *</label>
                      <textarea
                        id="cf-message"
                        rows={6}
                        name="message"
                        required
                        placeholder={t('form.placeholders.message')}
                        className="w-full px-6 py-5 bg-sand/10 border border-sand/60 rounded-3xl text-deep-navy placeholder:text-muted/50 focus:ring-2 focus:ring-sunrise focus:border-transparent outline-none transition-all resize-y"
                      ></textarea>
                    </div>

                    {status === 'error' && (
                      <div className="flex items-center gap-3 p-4 bg-red-50 text-red-700 rounded-2xl border border-red-200 text-sm">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full py-6 bg-deep-navy text-white rounded-full font-bold text-lg hover:bg-sunrise hover:text-deep-navy transition-all shadow-xl flex items-center justify-center gap-3 group disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          {t('form.sending')}
                        </>
                      ) : (
                        <>
                          {t('form.btn')}
                          <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
