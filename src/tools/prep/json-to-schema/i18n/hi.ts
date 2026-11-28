import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "JSON से JSON Schema जनरेटर",
  "seoTitle": "JSON उदाहरण से JSON Schema जनरेटर ऑनलाइन",
  "description": "किसी एक JSON उदाहरण में मौजूद डेटा प्रकारों से JSON Schema ड्राफ्ट बनाएं। फ़ील्ड को required चिह्नित नहीं करता और ब्राउज़र में चलता है।",
  "tagline": "उदाहरण के वास्तविक डेटा प्रकार, बिना मनमाने required अनुमान के।",
  "craft": {
    "solves": "अतिरिक्त कॉमा या स्मार्ट कोट्स आने पर JSON.parse के अक्षर स्थान गिनने की बजाय तुरंत सुधार विकल्प मिलता है।"
  },
  "citation": {
    "problem": "बिना JSON अपलोड किए एक उदाहरण से स्थानीय स्तर पर JSON Schema ड्राफ्ट तैयार करने के लिए।",
    "nonGoal": "फ़ील्ड को अनिवार्य (required) घोषित करना या डेटा AI को भेजना।"
  },
  "guide": {
    "title": "एक JSON उदाहरण स्कीमा के लिए क्या बता सकता है",
    "description": "जानें कि JSON उदाहरण से स्कीमा के प्रकार कैसे निकलते हैं और यह क्यों required या व्यक्तिगत फ़ॉर्मेट का अनुमान नहीं लगाता।"
  },
  "ui": {
    "displayName": "JSON से JSON Schema",
    "inputLabel": "JSON इनपुट",
    "placeholder": "यहाँ एक उदाहरण JSON पेस्ट करें",
    "moreAboutHeading": "JSON से JSON Schema कैसे काम करता है",
    "insight": "स्कीमा केवल इस उदाहरण में दिखे JSON डेटा प्रकारों को रिकॉर्ड करता है। स्ट्रिंग केवल string रहती है: टूल नाम, ईमेल या required होने का अनुमान नहीं लगाता।",
    "technical": [
      {
        "term": "इनपुट",
        "detail": "एक JSON मान"
      },
      {
        "term": "प्रकार (Types)",
        "detail": "string, number, integer, boolean, null, object, array"
      },
      {
        "term": "अनुमानित नहीं",
        "detail": "required, format, enum या additionalProperties"
      },
      {
        "term": "खाली ऐरे",
        "detail": "बिना items स्कीमा वाला type array"
      }
    ]
  },
  "knowledge": {
    "summary": "एक JSON उदाहरण के प्रकारों से बिना अनुमानित फ़ॉर्मेट या required फ़ील्ड के JSON Schema ड्राफ्ट बनाता है।",
    "useCases": [
      "किसी API रिस्पॉन्स उदाहरण से तुरंत स्कीमा ड्राफ्ट बनाना।",
      "जाँच लिखने से पहले मिनीफाइड JSON का आकार देखना।",
      "ऑब्जेक्ट में string, integer और boolean प्रकारों की पुष्टि करना।"
    ],
    "mistakes": [
      "ड्राफ्ट परिणाम को पूरा अंतिम अनुबंध समझ लेना।",
      "सामान्य स्ट्रिंग से व्यक्ति-नाम या ईमेल फ़ॉर्मेट की उम्मीद करना।",
      "सैंपल में की होने भर से उसे required मान लेना।"
    ]
  },
  "faqs": [
    {
      "id": "jts-faq-1",
      "question": "JSON से JSON Schema क्या अनुमान लगाता है?",
      "answer": "केवल उदाहरण के JSON प्रकार: टेक्स्ट string है, पूर्ण संख्या integer है, दशमलव number है और true/false boolean है। खाली ऐरे में items नहीं होता।"
    },
    {
      "id": "jts-faq-2",
      "question": "क्या name फ़ील्ड को व्यक्ति के नाम के रूप में चिह्नित किया जाएगा?",
      "answer": "नहीं। \"Atharva\" से केवल यह दिखता है कि मान string है; कोई format, enum या विवरण नहीं जुड़ता।"
    },
    {
      "id": "jts-faq-3",
      "question": "क्या फ़ील्ड को required चिह्नित किया जाता है?",
      "answer": "नहीं। एक उदाहरण यह साबित नहीं कर सकता कि कोई फ़ील्ड हमेशा मौजूद रहेगा, इसलिए required खाली रहता है।"
    },
    {
      "id": "jts-faq-4",
      "question": "क्या यह मेरा JSON किसी सर्वर या AI मॉडल को भेजता है?",
      "answer": "नहीं। पूरा स्कीमा आपके ब्राउज़र में ही बनता है और किसी AI को नहीं भेजा जाता।"
    }
  ]
};
