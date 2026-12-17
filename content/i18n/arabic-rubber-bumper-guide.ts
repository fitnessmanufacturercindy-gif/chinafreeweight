import type { ContentEntity, ContentManifest } from "../../lib/content/types";
import { bumperPath } from "./rubber-competition-bumper";

const slug = "aqras-awzan-olimbia-mattat-shiar-khas";
const publicPath = `/ar/blog/${slug}`;
const title = "أقراص أوزان أولمبية من المطاط بقطر 450 مم وشعارك الخاص";
const h1 = "دليل الموزعين والصالات لأقراص الأوزان الأولمبية المطاطية";
const date = "2026-12-08";
const assets = "/assets/products/weight-plates/rubber-competition-bumper";

const arabicRubberBumperGuide: ContentEntity = {
  id: "arabic-rubber-bumper-guide",
  type: "blog",
  defaultLocale: "ar",
  versions: {
    ar: {
      locale: "ar",
      translationStatus: "localized",
      reviewStatus: "approved",
      publishStatus: "published",
      slug,
      publicPath,
      title,
      h1,
      description: "أقراص بمبر مطاطية للمنافسات: قطر 450 مم، قلب فولاذي 50 مم، فرق وزن لا يتجاوز 10 غ. طباعة FITNESS أو الوزن فقط أو شعار علامتك.",
      body: [
        {
          id: "definition",
          type: "rich_text",
          heading: "ما هي أقراص البمبر المطاطية؟",
          content: "أقراص البمبر بطراز المنافسات هي أقراص أوزان جسمها من المطاط المصمت، وقطرها الخارجي 450 مم، وفي مركزها فتحة بقطر 50 مم يدعمها قلب فولاذي. الفارق بين الوزن الفعلي والوزن المدوّن لا يتجاوز 10 غ، وهي مواصفة تهم موزّعي الأوزان ومشغّلي الصالات في الخليج عند تجهيز فروعهم أو طرح تشكيلة بعلامة خاصة.",
        },
        {
          id: "colours",
          type: "custom",
          heading: "الألوان والأوزان من 5 إلى 25 كغ",
          data: {
            markdown: [
              "يسهّل توزيع الألوان فرز الأقراص بحسب الوزن عند تجهيز الصالة أو ترتيب المخزون.",
              "- 5 كغ — رمادي\n- 10 كغ — أخضر\n- 15 كغ — أصفر\n- 20 كغ — أزرق\n- 25 كغ — أحمر",
              "يظهر رقم الوزن كبيراً فوق حروف KG عند موضعي الساعة التاسعة والساعة الثالثة. تتوفر طباعة FITNESS أو طباعة الوزن وحده، ويمكن طلب ألوان خاصة.",
            ].join("\n\n"),
          },
        },
        {
          id: "specifications",
          type: "specifications",
          heading: "المواصفات",
          data: {
            caption: "مواصفات طقم أوزان أولمبية مطاطية",
            columns: ["البند", "المواصفة"],
            rows: [
              ["القطر الخارجي", "450 مم"],
              ["الفتحة المركزية", "50 مم مع قلب فولاذي"],
              ["فرق الوزن", "لا يتجاوز 10 غ"],
              ["الأوزان الاسمية", "5 و10 و15 و20 و25 كغ"],
              ["جسم القرص", "مطاط مصمت"],
            ],
          },
        },
        {
          id: "branding",
          type: "custom",
          heading: "شعار علامتك: نموذج، موافقة، قالب، إنتاج",
          data: {
            markdown: [
              "عند تجهيز فروع متعددة، أرسلوا ملف الشعار وحددوا موضعه المقترح على القرص حتى يسهل اعتماد المظهر قبل التصنيع. تُؤكَّد مدة تجهيز القالب ورسومه إن وُجدت في عرض التوريد.",
              "1. يُعدّ المصنع نموذجاً مرئياً يوضح موضع الشعار وحجمه على القرص.\n2. تراجعون النموذج وتوافقون عليه.\n3. يصنع المصنع القالب وفق النموذج المعتمد.\n4. يبدأ إنتاج الأقراص بالشعار المتفق عليه.",
              "لتنسيق الأقراص مع معدات أخرى تحمل الهوية نفسها، يمكنكم الاطلاع على [تجهيز سلسلة صالات بالدمبل والأقراص ذات الشعار الخاص](/ar/projects/custom-dumbbells-weight-plates-fitness-chain).",
            ].join("\n\n"),
          },
        },
        {
          id: "weight-and-surface",
          type: "custom",
          heading: "دقة الوزن ومقاومة السطح للتآكل والخدوش",
          data: {
            markdown: [
              "عند قبول العينة أو فحص الشحنة، قارنوا قراءة الميزان بالوزن المكتوب على القرص. الحد المعتمد للفارق هو 10 غ. ويقاوم سطح المطاط التآكل والخدوش، فيحافظ على مظهره في الصالة، وهو ما يدفع موزّعين إلى إعادة الطلب.",
              "### ما الذي تفحصونه عند المقارنة بين المورّدين؟",
              "اطلبوا عينات بالوزن الاسمي نفسه وقارنوا القياسات والوزن الفعلي، ثم جرّبوا الفتحة على البار المستخدم في الصالة. راجعوا وضوح الأرقام ومطابقة الألوان ونموذج الشعار، واتفقوا على التغليف والفحص قبل الشحن.",
              `للاطلاع على صور الأقراص ومواصفاتها، تفضّلوا بزيارة [صفحة المنتج بالإنجليزية](${bumperPath}).`,
            ].join("\n\n"),
          },
        },
        {
          id: "shipping",
          type: "rich_text",
          heading: "الشحن والعينات وزيارة المصنع",
          content: "تصنّع PowerBaseFit الأوزان في شاندونغ بالصين. يجري الشحن عادةً وفق FOB أو EXW عبر تشينغداو أو تيانجين، ويمكنكم التعامل مع وكيل الشحن الخاص بكم. تُؤكَّد شروط العينة المجانية عند الاستفسار، ويمكنكم ترتيب زيارة للمصنع أو فحص البضاعة قبل الشحن.",
        },
      ],
      faq: [
        { id: "diameter", question: "ما قطر القرص؟", answer: "القطر الخارجي 450 مم." },
        { id: "fit", question: "هل يناسب البار الأولمبي 50 مم؟", answer: "نعم، الفتحة المركزية بقطر 50 مم وبها قلب فولاذي. يمكنكم تجربة العينة على البار المقرر استخدامه في الصالة." },
        { id: "colours", question: "هل يمكن اختيار ألوان مختلفة؟", answer: "نعم، أرسلوا مرجع اللون المطلوب لاعتماده قبل الإنتاج." },
        { id: "logo", question: "كيف تتم الموافقة على الشعار؟", answer: "تراجعون نموذجاً يوضح موقع الشعار وحجمه على القرص. بعد موافقتكم يصنع المصنع القالب ثم ينتج الأقراص." },
        { id: "minimum", question: "ما الحد الأدنى للطلب؟", answer: "يُؤكَّد الحد الأدنى للطلب لكل منتج ومواصفة." },
        { id: "inspection", question: "هل يمكن زيارة المصنع أو الفحص قبل الشحن؟", answer: "نعم، يمكن ترتيب زيارة المصنع أو فحص البضاعة قبل شحنها." },
      ],
      author: { id: "powerbasefit-arabic-rubber-bumper-guide", name: "PowerBaseFit", kind: "Organization" },
      schemaData: {
        breadcrumbs: [
          { name: "الرئيسية", path: "/ar" },
          { name: "أدلة الشراء", path: "/ar/blog" },
          { name: h1, path: publicPath },
        ],
        extra: {
          eyebrow: "دليل شراء للصالات والموزعين",
          contactPath: "/ar",
          relatedHeadingLevel: "h3",
          heroCtaLabel: "تواصلوا بشأن التوريد",
          ctaTitle: "توريد أوزان الصالات بالجملة",
          ctaText: "أرسلوا الأوزان والكميات المطلوبة لكل فرع، وملف الشعار عند الحاجة، ووجهة الشحن عبر واتساب.",
          ctaLabel: "تواصلوا مع PowerBaseFit",
        },
      },
      images: [
        { id: "blue-plate", src: `${assets}/competition-bumper-plate-20kg-blue-kg-only.webp`, alt: "قرص أوزان مطاطي أزرق بوزن 20 كغ مع قلب فولاذي في الوسط", width: 1080, height: 1080 },
        { id: "red-plate", src: `${assets}/competition-bumper-plate-25kg-red-kg-only.webp`, alt: "قرص مطاطي أحمر بوزن 25 كغ يحمل رقم الوزن على جانبي الفتحة", width: 1080, height: 1080 },
      ],
      internalLinks: [],
      canonicalData: { mode: "self" },
      hreflangData: { include: true },
      publishedAt: date,
      updatedAt: date,
      version: 1,
    },
  },
};

export function withArabicRubberBumperGuide(manifest: ContentManifest): ContentManifest {
  return { ...manifest, entities: [...manifest.entities, arabicRubberBumperGuide] };
}
