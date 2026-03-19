import { Category } from "../backend";

export interface SampleArticle {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  imageUrl: string;
  isBreaking: boolean;
  isPublished: boolean;
  timestamp: number;
}

export const sampleArticles: SampleArticle[] = [
  {
    id: 1,
    title: "प्रधानमंत्री मोदी ने नई दिल्ली में 500 करोड़ की योजनाओं का शुभारंभ किया",
    excerpt:
      "प्रधानमंत्री नरेंद्र मोदी ने आज राजधानी नई दिल्ली में विकास परियोजनाओं का उद्घाटन किया। इन परियोजनाओं से लाखों लोगों को सीधा लाभ मिलेगा।",
    content:
      "प्रधानमंत्री नरेंद्र मोदी ने आज राजधानी नई दिल्ली में 500 करोड़ रुपये की विकास परियोजनाओं का उद्घाटन किया। इस अवसर पर उन्होंने कहा कि सरकार का लक्ष्य 2025 तक सभी गांवों में बिजली पहुंचाना है। इन परियोजनाओं में सड़क निर्माण, जल आपूर्ति और स्वास्थ्य सेवाएं शामिल हैं।",
    category: Category.rajniti,
    imageUrl: "https://picsum.photos/seed/politics1/800/450",
    isBreaking: true,
    isPublished: true,
    timestamp: Date.now() - 3600000,
  },
  {
    id: 2,
    title: "भारत-चीन सीमा पर तनाव कम, दोनों देशों की सेनाएं पीछे हटीं",
    excerpt:
      "लद्दाख सीमा विवाद में बड़ी सफलता, भारत और चीन के बीच सैनिकों की वापसी की प्रक्रिया शुरू हो गई है।",
    content:
      "लद्दाख में वास्तविक नियंत्रण रेखा पर भारत-चीन तनाव में बड़ी कमी आई है। दोनों देशों की सेनाएं सहमत बिंदुओं से पीछे हट रही हैं। विदेश मंत्रालय ने इसे राजनयिक सफलता बताया है।",
    category: Category.desh,
    imageUrl: "https://picsum.photos/seed/india1/800/450",
    isBreaking: true,
    isPublished: true,
    timestamp: Date.now() - 7200000,
  },
  {
    id: 3,
    title: "विराट कोहली ने तोड़ा सचिन का रिकॉर्ड, 50वां टेस्ट शतक लगाया",
    excerpt:
      "भारतीय बल्लेबाज विराट कोहली ने ऑस्ट्रेलिया के खिलाफ टेस्ट मैच में 50वां शतक जड़कर इतिहास रच दिया।",
    content:
      "मेलबर्न में खेले जा रहे टेस्ट मैच में विराट कोहली ने शानदार 150 रन की पारी खेलकर सचिन तेंदुलकर के 49 टेस्ट शतकों के रिकॉर्ड को तोड़ दिया। यह पल भारतीय क्रिकेट के इतिहास में सुनहरे अक्षरों में दर्ज हो गया।",
    category: Category.khel,
    imageUrl: "https://picsum.photos/seed/cricket1/800/450",
    isBreaking: false,
    isPublished: true,
    timestamp: Date.now() - 10800000,
  },
  {
    id: 4,
    title: "बॉलीवुड: शाहरुख खान की नई फिल्म का ट्रेलर रिलीज़, फैंस में जोश",
    excerpt:
      "किंग खान की बहुप्रतीक्षित एक्शन फिल्म का ट्रेलर सोशल मीडिया पर वायरल हो गया है, 24 घंटे में 5 करोड़ व्यूज़।",
    content:
      "शाहरुख खान की आगामी फिल्म 'जवान 2' का ट्रेलर रिलीज़ होते ही सोशल मीडिया पर तहलका मच गया। 24 घंटों में ट्रेलर को 5 करोड़ से अधिक व्यूज़ मिले। निर्देशक अटली की यह फिल्म दिवाली पर रिलीज़ होगी।",
    category: Category.manoranjan,
    imageUrl: "https://picsum.photos/seed/bollywood1/800/450",
    isBreaking: false,
    isPublished: true,
    timestamp: Date.now() - 14400000,
  },
  {
    id: 5,
    title: "अमेरिका में भारतीय मूल के राजेश कुमार बने NASA के नए निदेशक",
    excerpt:
      "अमेरिकी अंतरिक्ष एजेंसी NASA के इतिहास में पहली बार भारतीय मूल के वैज्ञानिक को इस शीर्ष पद पर नियुक्त किया गया।",
    content:
      "अमेरिका की अंतरिक्ष एजेंसी NASA ने डॉ. राजेश कुमार को अपना नया निदेशक नियुक्त किया है। भारतीय मूल के डॉ. कुमार ने आईआईटी दिल्ली से पढ़ाई की थी और बाद में MIT से पीएचडी की।",
    category: Category.videsh,
    imageUrl: "https://picsum.photos/seed/nasa1/800/450",
    isBreaking: false,
    isPublished: true,
    timestamp: Date.now() - 18000000,
  },
  {
    id: 6,
    title: "सेंसेक्स 80,000 के पार, रिलायंस और टाटा के शेयरों में जोरदार उछाल",
    excerpt:
      "भारतीय शेयर बाजार ने नया इतिहास रचा, सेंसेक्स पहली बार 80,000 अंक के पार पहुंचा। निवेशकों में खुशी की लहर।",
    content:
      "भारतीय शेयर बाजार ने आज एक ऐतिहासिक उपलब्धि हासिल की। बीएसई सेंसेक्स पहली बार 80,000 अंक के पार पहुंचा। रिलायंस इंडस्ट्रीज, टाटा कंसल्टेंसी सर्विसेज और इन्फोसिस के शेयरों में जोरदार तेजी देखी गई।",
    category: Category.vyapar,
    imageUrl: "https://picsum.photos/seed/market1/800/450",
    isBreaking: true,
    isPublished: true,
    timestamp: Date.now() - 21600000,
  },
  {
    id: 7,
    title: "उत्तर प्रदेश में 10,000 नई शिक्षक भर्तियां, CM योगी का बड़ा ऐलान",
    excerpt:
      "उत्तर प्रदेश के मुख्यमंत्री योगी आदित्यनाथ ने राज्य के सरकारी स्कूलों में 10,000 शिक्षकों की भर्ती की घोषणा की।",
    content:
      "उत्तर प्रदेश सरकार ने शिक्षा क्षेत्र में बड़ा कदम उठाया है। मुख्यमंत्री योगी आदित्यनाथ ने घोषणा की कि राज्य के सरकारी विद्यालयों में 10,000 नए शिक्षकों की नियुक्ति की जाएगी।",
    category: Category.desh,
    imageUrl: "https://picsum.photos/seed/up1/800/450",
    isBreaking: false,
    isPublished: true,
    timestamp: Date.now() - 25200000,
  },
  {
    id: 8,
    title: "IPL 2025: मुंबई इंडियंस ने चेन्नई सुपर किंग्स को हराया, रोहित का धमाका",
    excerpt:
      "IPL में रोमांचक मुकाबला, रोहित शर्मा की तूफानी 89 रनों की पारी से मुंबई ने चेन्नई को 15 रनों से हराया।",
    content:
      "आईपीएल 2025 के रोमांचक मुकाबले में मुंबई इंडियंस ने चेन्नई सुपर किंग्स को 15 रनों से हरा दिया। कप्तान रोहित शर्मा ने महज 42 गेंदों पर 89 रन की पारी खेली जिसमें 8 चौके और 5 छक्के शामिल थे।",
    category: Category.khel,
    imageUrl: "https://picsum.photos/seed/ipl1/800/450",
    isBreaking: false,
    isPublished: true,
    timestamp: Date.now() - 28800000,
  },
  {
    id: 9,
    title: "रूस-यूक्रेन युद्ध: शांति वार्ता में भारत की मध्यस्थता को मिली मंजूरी",
    excerpt:
      "भारत की कूटनीतिक पहल रंग लाई, रूस और यूक्रेन दोनों ने भारत की मध्यस्थता में शांति वार्ता के लिए सहमति दी।",
    content:
      "भारत की शांति पहल को अंतर्राष्ट्रीय स्तर पर बड़ी सफलता मिली है। रूस और यूक्रेन दोनों देशों ने भारत की मध्यस्थता में शांति वार्ता के लिए सहमति जताई है। विदेश मंत्री जयशंकर ने इसे भारत की कूटनीतिक जीत बताया।",
    category: Category.videsh,
    imageUrl: "https://picsum.photos/seed/russia1/800/450",
    isBreaking: false,
    isPublished: true,
    timestamp: Date.now() - 32400000,
  },
  {
    id: 10,
    title: "दीपिका पादुकोण को मिला सर्वश्रेष्ठ अभिनेत्री का नेशनल अवॉर्ड",
    excerpt:
      "70वें राष्ट्रीय फिल्म पुरस्कार समारोह में दीपिका पादुकोण को 'पिक्चर' के लिए सर्वश्रेष्ठ अभिनेत्री का पुरस्कार मिला।",
    content:
      "राष्ट्रपति भवन में आयोजित 70वें राष्ट्रीय फिल्म पुरस्कार समारोह में दीपिका पादुकोण ने सर्वश्रेष्ठ अभिनेत्री का पुरस्कार जीता। उनकी फिल्म ने इस साल सर्वाधिक पुरस्कार जीते।",
    category: Category.manoranjan,
    imageUrl: "https://picsum.photos/seed/award1/800/450",
    isBreaking: false,
    isPublished: true,
    timestamp: Date.now() - 36000000,
  },
];

export const getCategoryLabel = (cat: Category | string): string => {
  const map: Record<string, string> = {
    rajniti: "राजनीति",
    desh: "देश",
    videsh: "विदेश",
    khel: "खेल",
    manoranjan: "मनोरंजन",
    vyapar: "व्यापार",
    video: "वीडियो",
  };
  return map[cat] || String(cat);
};

export const getCategoryClass = (cat: Category | string): string => {
  const map: Record<string, string> = {
    rajniti: "cat-rajniti",
    desh: "cat-desh",
    videsh: "cat-videsh",
    khel: "cat-khel",
    manoranjan: "cat-manoranjan",
    vyapar: "cat-vyapar",
    video: "cat-video",
  };
  return map[cat] || "cat-rajniti";
};
