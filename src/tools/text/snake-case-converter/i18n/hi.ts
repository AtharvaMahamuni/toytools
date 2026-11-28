import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "hi",
  "slug": "snake-case-converter",
  "name": "snake_case कन्वर्टर",
  "seoTitle": "ऑनलाइन टेक्स्ट को snake_case में बदलें",
  "description": "Python वेरिएबल, SQL कॉलम और .env कॉन्स्टेंट के लिए किसी भी टेक्स्ट को सीधे ब्राउज़र में अंडरस्कोर वाले snake_case में बदलें।",
  "tagline": "Python और SQL के लिए तेज़ लोकल snake_case फ़ॉर्मेटिंग।",
  "knowledge": {
    "primaryConcepts": [
      "snake_case"
    ],
    "realWorldUseCases": [
      "Python, Ruby या Rust में वेरिएबल और फ़ंक्शन नाम बनाना",
      "स्प्रेडशीट हेडर को SQL डेटाबेस कॉलम नाम में बदलना",
      ".env फ़ाइलों के लिए SCREAMING_SNAKE_CASE तैयार करना",
      "JSON camelCase कुंजियों को बैकएंड मॉडल में बदलना"
    ],
    "commonMistakes": [
      "ASCII-only डेटाबेस कॉलम में एक्सेंट अक्षर छोड़ देना",
      "एक ही कोडबेस में camelCase और snake_case मिलाना"
    ]
  },
  "faqs": [
    {
      "id": "snk-faq-1",
      "question": "snake_case क्या है?",
      "answer": "यह सभी अक्षरों को छोटा करके शब्दों को अंडरस्कोर (_) से जोड़ता है, जैसे \"user_profile_image\"। Python और SQL में यह सबसे आम है।"
    },
    {
      "id": "snk-faq-2",
      "question": "Python और SQL में snake_case क्यों पसंद किया जाता है?",
      "answer": "अंडरस्कोर से लंबे नाम पढ़ना आसान होता है और SQL जैसे केस-इनसेंसिटिव डेटाबेस में गड़बड़ी नहीं होती।"
    },
    {
      "id": "snk-faq-3",
      "question": "SCREAMING_SNAKE_CASE क्या होता है?",
      "answer": "यह कॉन्स्टेंट और .env वेरिएबल के लिए पूरे बड़े अक्षरों वाला snake_case (MAX_RETRY_COUNT) है।"
    },
    {
      "id": "snk-faq-4",
      "question": "यह अलग-अलग इनपुट फ़ॉर्मेट कैसे संभालता है?",
      "answer": "स्पेस, हाइफ़न और camelCase अक्षरों से शब्द अलग होते हैं, इसलिए \"firstName\" और \"First Name\" दोनों \"first_name\" बनते हैं।"
    },
    {
      "id": "snk-faq-5",
      "question": "स्प्रेडशीट हेडर को SQL कॉलम नाम कैसे बनाएं?",
      "answer": "हर पंक्ति में एक हेडर पेस्ट करें: \"Order Date\" से \"order_date\" और \"Price (USD)\" से \"price_usd\" तुरंत बन जाता है।"
    },
    {
      "id": "snk-faq-6",
      "question": "snake_case और camelCase में कब क्या चुनें?",
      "answer": "Python, SQL, Rust और Ruby में snake_case चुनें; JavaScript, TypeScript और Java में camelCase अपनाएं।"
    },
    {
      "id": "snk-faq-7",
      "question": "संख्या को अपना अलग अंडरस्कोर क्यों मिला?",
      "answer": "स्पेस या हाइफ़न के बाद आए अंक (\"utf-8\") अलग सेगमेंट बनते हैं (\"utf_8\"), जबकि अक्षरों से जुड़े अंक (\"base64\") साथ रहते हैं।"
    },
    {
      "id": "snk-faq-8",
      "question": "एनवायरनमेंट वेरिएबल नाम कैसे बनाएं?",
      "answer": "पहले यहाँ snake_case बनाएं और फिर पूरे टेक्स्ट को बड़े अक्षरों में बदल दें, क्योंकि POSIX शेल में हाइफ़न नहीं चलते।"
    }
  ],
  "guide": {
    "title": "टेक्स्ट को snake_case में कैसे बदलें",
    "description": "Python, SQL और .env में snake_case का उपयोग, संख्याओं के नियम और camelCase से तुलना।"
  },
  "ui": {
    "placeholder": "हेडर या वाक्यांश हर पंक्ति में पेस्ट करें",
    "outputPlaceholder": "snake_case परिणाम यहाँ दिखेगा",
    "sampleText": "Order Created Date\nuserFirstName\nmax-retry-count",
    "handoff": {
      "msg": "एक्सेंट अक्षर बने रहते हैं; सख्त ASCII कॉलम के लिए पहले उन्हें हटा दें।",
      "siblings": {
        "remove-accents": "एक्सेंट हटाएं"
      }
    }
  }
};
