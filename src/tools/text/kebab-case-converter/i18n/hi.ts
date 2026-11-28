import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "hi",
  "slug": "kebab-case-converter",
  "name": "kebab-case कन्वर्टर",
  "seoTitle": "ऑनलाइन टेक्स्ट को kebab-case में बदलें",
  "description": "CSS क्लास, HTML ID, फाइल नाम और कमांड-लाइन फ्लैग के लिए किसी भी टेक्स्ट को ब्राउज़र में छोटे अक्षरों वाले kebab-case में बदलें।",
  "tagline": "हाइफ़न से जुड़े छोटे अक्षरों में तेज़ फ़ॉर्मेटिंग।",
  "knowledge": {
    "primaryConcepts": [
      "kebab-case"
    ],
    "realWorldUseCases": [
      "CSS क्लास नाम और HTML एट्रिब्यूट एकरूप बनाना",
      "फ़ाइल नाम और CLI फ़्लैग बिना स्पेस तैयार करना",
      "camelCase या snake_case को हाइफ़न रूप में बदलना",
      "गलत डबल हाइफ़न वाले स्लग साफ़ करना"
    ],
    "commonMistakes": [
      "JS या Python वेरिएबल में हाइफ़न का उपयोग करना (जहाँ यह घटाव का चिह्न है)",
      "यह सोचना कि kebab-case एक्सेंट चिह्न भी हटा देगा"
    ]
  },
  "faqs": [
    {
      "id": "kbb-faq-1",
      "question": "kebab-case क्या है?",
      "answer": "यह सभी अक्षरों को छोटे रूप में लिखकर शब्दों को हाइफ़न (-) से जोड़ता है, जैसे \"user-profile-image\"। यह CSS और URL में आम है।"
    },
    {
      "id": "kbb-faq-2",
      "question": "URL के लिए kebab-case बेहतर क्यों है?",
      "answer": "सर्च इंजन हाइफ़न को शब्द विभाजक मानते हैं और छोटे अक्षर सर्वर पर केस संवेदनशील त्रुटियां रोकते हैं।"
    },
    {
      "id": "kbb-faq-3",
      "question": "क्या इसे कोड वेरिएबल में इस्तेमाल कर सकते हैं?",
      "answer": "ज़्यादातर भाषाओं में नहीं, क्योंकि हाइफ़न घटाव माना जाता है। कोड में camelCase या snake_case का उपयोग करें।"
    },
    {
      "id": "kbb-faq-4",
      "question": "विराम चिह्न और कई शब्द कैसे संभाले जाते हैं?",
      "answer": "स्पेस, अंडरस्कोर और camelCase बदलावों पर शब्द टूटते हैं और फालतू चिह्न हटकर हर पंक्ति अलग कन्वर्ट होती है।"
    },
    {
      "id": "kbb-faq-5",
      "question": "kebab-case और Slugify में क्या अंतर है?",
      "answer": "kebab-case एक्सेंट अक्षर बनाए रखता है जबकि Slugify उन्हें सादे ASCII अक्षरों में बदल देता है।"
    },
    {
      "id": "kbb-faq-6",
      "question": "क्या इससे सुरक्षित CSS क्लास नाम बनते हैं?",
      "answer": "हाँ, \"Primary Button Large\" से \"primary-button-large\" बनता है। बस ध्यान रखें कि नाम अंक से शुरू न हो।"
    },
    {
      "id": "kbb-faq-7",
      "question": "परिणाम में विशेष अक्षर क्यों बचे रहे?",
      "answer": "CSS और आधुनिक फ़ाइलों में यूनिकोड अक्षर मान्य हैं। शुद्ध ASCII वेब पते के लिए एक्सेंट हटाएं टूल चलाएं।"
    },
    {
      "id": "kbb-faq-8",
      "question": "क्या दोहरे हाइफ़न बन सकते हैं?",
      "answer": "नहीं, लगातार स्पेस या चिह्न हमेशा एक ही हाइफ़न में बदलते हैं और सिरों पर हाइफ़न नहीं छूटता।"
    }
  ],
  "guide": {
    "title": "टेक्स्ट को kebab-case में कैसे बदलें",
    "description": "kebab-case का उपयोग CSS, HTML और URL में कैसे होता है और अन्य नामकरण शैलियों से अंतर।"
  },
  "ui": {
    "placeholder": "CSS क्लास या वाक्यांश हर पंक्ति में पेस्ट करें",
    "outputPlaceholder": "kebab-case आउटपुट यहाँ दिखेगा",
    "sampleText": "Primary Button Large\nnav_menu_item\nheroBannerTitle",
    "handoff": {
      "msg": "मात्रा/एक्सेंट वाले अक्षर वैसे ही रहते हैं, जो शुद्ध ASCII आइडेंटिफ़ायर में नहीं चलते।",
      "siblings": {
        "remove-accents": "एक्सेंट हटाएं"
      }
    }
  }
};
