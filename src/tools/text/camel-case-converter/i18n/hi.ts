import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "hi",
  "slug": "camel-case-converter",
  "name": "camelCase कन्वर्टर",
  "seoTitle": "ऑनलाइन टेक्स्ट को camelCase में बदलें",
  "description": "JavaScript वेरिएबल, Java फ़ंक्शन और JSON की के लिए किसी भी टेक्स्ट को सीधे ब्राउज़र में camelCase में बदलें।",
  "tagline": "वेरिएबल और JSON की के लिए तेज़ लोकल camelCase फ़ॉर्मेटिंग।",
  "knowledge": {
    "primaryConcepts": [
      "camelCase"
    ],
    "realWorldUseCases": [
      "JavaScript, TypeScript या Java में वेरिएबल और फ़ंक्शन नाम बनाना",
      "मानवीय लेबल से JSON प्रॉपर्टी की तैयार करना",
      "टेबल हेडर को कोड फ़ील्ड नामों में बदलना",
      "एक साथ कई पंक्तियों की सूची को कन्वर्ट करना"
    ],
    "commonMistakes": [
      "पहला अक्षर बड़ा कर देना (जिससे PascalCase बन जाता है)",
      "कोड आइडेंटिफ़ायर में संख्या से नाम शुरू कर देना"
    ]
  },
  "faqs": [
    {
      "id": "cml-faq-1",
      "question": "camelCase क्या होता है?",
      "answer": "camelCase शब्दों को बिना स्पेस के जोड़ता है जिसमें पहला शब्द छोटे अक्षर में और अगले हर शब्द का पहला अक्षर बड़ा होता है, जैसे \"userProfileImage\"।"
    },
    {
      "id": "cml-faq-2",
      "question": "camelCase और PascalCase में क्या अंतर है?",
      "answer": "camelCase छोटे अक्षर से शुरू होता है (\"myValue\"), जबकि PascalCase में पहले शब्द समेत हर शब्द बड़े अक्षर से शुरू होता है (\"MyValue\")।"
    },
    {
      "id": "cml-faq-3",
      "question": "यह कन्वर्टर शब्दों को कैसे अलग करता है?",
      "answer": "स्पेस, हाइफ़न, अंडरस्कोर, चिह्न और मौजूदा camelCase सीमाओं से शब्द अलग होते हैं। \"first_name\" और \"First Name\" दोनों \"firstName\" बनते हैं।"
    },
    {
      "id": "cml-faq-4",
      "question": "मल्टी-लाइन टेक्स्ट के साथ क्या होता है?",
      "answer": "हर पंक्ति अलग से कन्वर्ट होती है, इसलिए आप पूरी सूची एक साथ पेस्ट करके लाइन-बाय-लाइन आउटपुट पा सकते हैं।"
    },
    {
      "id": "cml-faq-5",
      "question": "कोड में camelCase कहाँ इस्तेमाल होता है?",
      "answer": "JavaScript, TypeScript, Java, Kotlin, Swift और ज़्यादातर JSON APIs में वेरिएबल व की के लिए यह मानक शैली है।"
    },
    {
      "id": "cml-faq-6",
      "question": "वाक्य को JSON की में कैसे बदलें?",
      "answer": "लेबल को एक प्रति पंक्ति पेस्ट करें और camelCase आउटपुट कॉपी करें, जैसे \"date of birth\" से \"dateOfBirth\" बनता है।"
    },
    {
      "id": "cml-faq-7",
      "question": "userId लिखना बेहतर है या userID?",
      "answer": "Google Java और TypeScript गाइड संक्षिप्त शब्दों को सामान्य शब्द मानकर userId, htmlParser और apiUrl लिखने की सलाह देती हैं।"
    },
    {
      "id": "cml-faq-8",
      "question": "नंबर आइडेंटिफ़ायर को कैसे प्रभावित करते हैं?",
      "answer": "अंक पिछले शब्द से जुड़े रहते हैं, पर अंक के बाद बड़ा अक्षर नया शब्द शुरू करता है (\"top 10 list\" -> \"top10List\")। JS में नाम अंक से शुरू न करें।"
    },
    {
      "id": "cml-faq-9",
      "question": "HTML का Html क्यों बन गया?",
      "answer": "कन्वर्टर हर शब्द को छोटे अक्षर में करके केवल पहला अक्षर बड़ा करता है (\"parse HTML\" -> \"parseHtml\")। जुड़े शब्दों को अलग करने के लिए स्पेस डालें।"
    }
  ],
  "guide": {
    "title": "टेक्स्ट को camelCase में कैसे बदलें",
    "description": "camelCase क्या है, PascalCase से अंतर और कोडिंग व JSON की बनाते समय नियम।"
  },
  "ui": {
    "placeholder": "हर पंक्ति में एक वाक्यांश या नाम पेस्ट करें",
    "outputPlaceholder": "camelCase परिणाम यहाँ दिखेगा",
    "sampleText": "user full name\nshipping_postal_code\nCreated At Date",
    "handoff": {
      "msg": "मात्रा या उच्चारण चिह्न वाले अक्षर वैसे ही रहते हैं, जबकि कई सिस्टम शुद्ध ASCII की अपेक्षा करते हैं।",
      "siblings": {
        "remove-accents": "एक्सेंट हटाएं"
      }
    }
  }
};
