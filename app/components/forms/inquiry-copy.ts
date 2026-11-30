export const inquiryCopy = {
  en: {
    sending: "Sending…",
    success: "Inquiry submitted successfully. We will reply within 12 hours.",
    failure: "We couldn’t send your inquiry. Please contact us directly via WhatsApp or email.",
    direct: "Prefer direct contact?",
    email: "Email"
  },
  "pt-BR": {
    sending: "Enviando…",
    success: "Sua solicitação foi enviada. Responderemos em até 12 horas.",
    failure: "Não foi possível enviar sua solicitação. Entre em contato diretamente pelo WhatsApp ou por e-mail.",
    direct: "Prefere falar diretamente com nossa equipe?",
    email: "E-mail"
  },
  es: {
    sending: "Enviando…",
    success: "Su solicitud se ha enviado correctamente. Le responderemos en un plazo de 12 horas.",
    failure: "No se pudo enviar su solicitud. Póngase en contacto con nosotros directamente por WhatsApp o correo electrónico.",
    direct: "¿Prefiere contactar directamente?",
    email: "Correo electrónico"
  },
  de: {
    sending: "Wird gesendet…",
    success: "Ihre Anfrage wurde erfolgreich gesendet. Wir antworten innerhalb von 12 Stunden.",
    failure: "Ihre Anfrage konnte nicht gesendet werden. Bitte kontaktieren Sie uns direkt per WhatsApp oder E-Mail.",
    direct: "Möchten Sie uns direkt kontaktieren?",
    email: "E-Mail"
  },
  fr: {
    sending: "Envoi en cours…",
    success: "Votre demande a bien été envoyée. Nous vous répondrons sous 12 heures.",
    failure: "Votre demande n’a pas pu être envoyée. Veuillez nous contacter directement sur WhatsApp ou par e-mail.",
    direct: "Vous préférez nous contacter directement ?",
    email: "E-mail"
  },
  vi: {
    sending: "Đang gửi…",
    success: "Yêu cầu của quý khách đã được gửi thành công. Chúng tôi sẽ phản hồi trong vòng 12 giờ.",
    failure: "Không thể gửi yêu cầu của quý khách. Vui lòng liên hệ trực tiếp với chúng tôi qua WhatsApp hoặc email.",
    direct: "Quý khách muốn liên hệ trực tiếp?",
    email: "Email"
  },
  sv: {
    sending: "Skickar…",
    success: "Din förfrågan har skickats. Vi svarar inom 12 timmar.",
    failure: "Det gick inte att skicka din förfrågan. Kontakta oss gärna direkt via WhatsApp eller e-post.",
    direct: "Vill du hellre kontakta oss direkt?",
    email: "E-post"
  },
  it: {
    sending: "Invio in corso…",
    success: "La sua richiesta è stata inviata. Le risponderemo entro 12 ore.",
    failure: "Non è stato possibile inviare la sua richiesta. Ci contatti direttamente tramite WhatsApp o e-mail.",
    direct: "Preferisce contattarci direttamente?",
    email: "E-mail"
  },
  ko: {
    sending: "전송 중…",
    success: "문의가 접수되었습니다. 12시간 이내에 답변드리겠습니다.",
    failure: "문의를 전송하지 못했습니다. WhatsApp 또는 이메일로 직접 문의해 주세요.",
    direct: "직접 문의하시겠습니까?",
    email: "이메일"
  },
  id: {
    sending: "Mengirim…",
    success: "Permintaan Anda berhasil dikirim. Kami akan merespons dalam 12 jam.",
    failure: "Permintaan Anda tidak dapat dikirim. Silakan hubungi kami langsung melalui WhatsApp atau email.",
    direct: "Ingin menghubungi kami secara langsung?",
    email: "Email"
  },
  pl: {
    sending: "Wysyłanie…",
    success: "Zapytanie zostało wysłane. Odpowiemy w ciągu 12 godzin.",
    failure: "Nie udało się wysłać zapytania. Prosimy o bezpośredni kontakt przez WhatsApp lub e-mail.",
    direct: "Wolisz skontaktować się z nami bezpośrednio?",
    email: "E-mail"
  },
  nl: {
    sending: "Bezig met verzenden…",
    success: "Uw aanvraag is verzonden. Wij reageren binnen 12 uur.",
    failure: "Uw aanvraag kon niet worden verzonden. Neem rechtstreeks contact met ons op via WhatsApp of e-mail.",
    direct: "Neemt u liever rechtstreeks contact met ons op?",
    email: "E-mail"
  },
  ar: {
    sending: "جارٍ الإرسال…",
    success: "تم إرسال طلبكم بنجاح. سنردّ عليكم خلال 12 ساعة.",
    failure: "تعذّر إرسال طلبكم. يُرجى التواصل معنا مباشرةً عبر واتساب أو البريد الإلكتروني.",
    direct: "هل تفضّلون التواصل معنا مباشرةً؟",
    whatsapp: "واتساب",
    email: "البريد الإلكتروني"
  }
};

export type InquiryLocale = keyof typeof inquiryCopy;
