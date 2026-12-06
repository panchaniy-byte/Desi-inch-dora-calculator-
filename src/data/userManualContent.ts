import type { MeasurementParts } from '../utils/inchDoraMath';

/**
 * Editable FAQ User Manual Content Schema (11 Topics)
 * ---------------------------------------------------------------------------
 * This file is completely separated from calculator math and UI logic.
 * Each of the 11 FAQ topics contains separate `hindiBlocks` (displayed first)
 * and `gujaratiBlocks` (displayed below).
 *
 * Supported block types:
 *  - 'placeholder'
 *  - 'heading'
 *  - 'subheading'
 *  - 'paragraph'
 *  - 'numberedList'
 *  - 'bulletList'
 *  - 'table'
 *  - 'measurementExample'
 *  - 'image'
 */

export type ManualBlock =
  | {
      type: 'placeholder';
      text: string;
    }
  | {
      type: 'heading';
      text: string;
    }
  | {
      type: 'subheading';
      text: string;
    }
  | {
      type: 'paragraph';
      text: string;
    }
  | {
      type: 'numberedList';
      items: string[];
    }
  | {
      type: 'bulletList';
      items: string[];
    }
  | {
      type: 'table';
      headers: string[];
      rows: string[][];
    }
  | {
      type: 'measurementExample';
      items: Array<{
        parts: MeasurementParts;
        description: string;
        unitsNote?: string;
      }>;
    }
  | {
      type: 'image';
      src: string;
      alt: string;
      caption?: string;
    };

export type FaqIconName =
  | 'info'
  | 'ruler'
  | 'keyboard'
  | 'grid'
  | 'plus'
  | 'minus'
  | 'multiply'
  | 'divide'
  | 'result'
  | 'alert'
  | 'target';

export interface UserManualTopic {
  id: number;
  label: string;
  hindiTitle: string;
  gujaratiTitle: string;
  icon: FaqIconName;
  hindiBlocks: ManualBlock[];
  gujaratiBlocks: ManualBlock[];
}

export const userManualTopics: UserManualTopic[] = [
  {
    id: 1,
    label: '1. परिचय (પરિચય)',
    hindiTitle: '1. परिचय',
    gujaratiTitle: 'પરિચય',
    icon: 'info',
    hindiBlocks: [
      {
        type: 'paragraph',
        text: 'यह INCH-DORA / INCH-AANI CALCULATOR माप की गणना को आसान और तेज बनाने के लिए बनाया गया है। इसकी मदद से आप माप से संबंधित गणनाएं कर सकते हैं। इसमें दिए गए बटनों से जोड़, घटाव, गुणा और भाग कर सकते हैं। इस ऐप का उद्देश्य समय बचाना और गणना में होने वाली गलतियों को कम करना है।',
      },
    ],
    gujaratiBlocks: [
      {
        type: 'paragraph',
        text: 'આ INCH-DORA / INCH-AANI CALCULATOR ખાસ માપની ગણતરી સરળ અને ઝડપી બનાવવા માટે બનાવવામાં આવ્યું છે. આ કેલ્ક્યુલેટર દ્વારા તમે માપને લગતી ગણતરીઓ કરી શકો છો. તેમાં ઉપલબ્ધ બટનોનો ઉપયોગ કરીને સરવાળો, બાદબાકી, ગુણાકાર અને ભાગાકાર કરી શકો છો. આ એપ્લિકેશનનો હેતુ સમય બચાવવો અને ગણતરીમાં થતી ભૂલો ઘટાડવાનો છે.',
      },
    ],
  },
  {
    id: 2,
    label: '2. माप की जानकारी (માપની માહિતી)',
    hindiTitle: '2. माप की जानकारी',
    gujaratiTitle: 'માપની માહિતી',
    icon: 'ruler',
    hindiBlocks: [
      {
        type: 'paragraph',
        text: 'इस कैलकुलेटर में Inch, Dora और Aani जैसे माप के विकल्प दिए गए हैं। प्रत्येक विकल्प का उपयोग माप की गणना के लिए किया जाता है। अपनी आवश्यकता के अनुसार सही माप विकल्प चुनें। कैलकुलेटर में दिखाई देने वाली गणना और परिणाम को ऐप के मौजूदा माप के नियमों के अनुसार समझें।',
      },
    ],
    gujaratiBlocks: [
      {
        type: 'paragraph',
        text: 'આ કેલ્ક્યુલેટરમાં Inch, Dora અને Aani જેવા માપના વિકલ્પો આપવામાં આવ્યા છે. દરેક વિકલ્પનો ઉપયોગ માપની ગણતરી માટે થાય છે. તમારી જરૂરિયાત પ્રમાણે યોગ્ય માપનો વિકલ્પ પસંદ કરો. કેલ્ક્યુલેટરમાં દર્શાવવામાં આવતી ગણતરી અને પરિણામ એપ્લિકેશનના હાલના માપના નિયમો પ્રમાણે સમજવા.',
      },
    ],
  },
  {
    id: 3,
    label: '3. माप कैसे दर्ज करें? (માપ કેવી રીતે દાખલ કરવું?)',
    hindiTitle: '3. माप कैसे दर्ज करें?',
    gujaratiTitle: 'માપ કેવી રીતે દાખલ કરવું?',
    icon: 'keyboard',
    hindiBlocks: [
      {
        type: 'subheading',
        text: 'कैलकुलेटर में माप दर्ज करने का सही तरीका:',
      },
      {
        type: 'numberedList',
        items: [
          'सबसे पहले जितने इंच का माप दर्ज करना है, उतना नंबर लिखें।',
          'इसके बाद DORA (दोरा) बटन दबाएं।',
          'अब दोरा के अंक दर्ज करना शुरू करें।',
          'यदि आपको आधा दोरा दर्ज करना है, तो आधा दोरा (½ DORA) बटन दबाएं।',
          'इस तरह आपका पूरा माप दर्ज हो जाएगा।',
        ],
      },
      {
        type: 'subheading',
        text: 'उदाहरण:',
      },
      {
        type: 'paragraph',
        text: 'अगर आपको 12 इंच 2 दोरा दर्ज करना है:',
      },
      {
        type: 'bulletList',
        items: [
          'पहले 12 लिखें।',
          'फिर DORA बटन दबाएं।',
          'अब 2 लिखें।',
        ],
      },
      {
        type: 'paragraph',
        text: 'अगर आपको 12 इंच आधा दोरा दर्ज करना है:',
      },
      {
        type: 'bulletList',
        items: [
          'पहले 12 लिखें।',
          'फिर DORA बटन दबाएं।',
          'फिर आधा दोरा (½ DORA) बटन दबाएं।',
        ],
      },
    ],
    gujaratiBlocks: [
      {
        type: 'subheading',
        text: 'કેલ્ક્યુલેટરમાં માપ દાખલ કરવાની સાચી રીત:',
      },
      {
        type: 'numberedList',
        items: [
          'સૌથી પહેલાં જેટલા ઇંચનું માપ દાખલ કરવું હોય તેટલા નંબર લખો.',
          'ત્યારબાદ DORA (દોરા) બટન દબાવો.',
          'હવે દોરાના આંકડા લખવાનું શરૂ કરો.',
          'જો તમારે અડધો દોરો દાખલ કરવો હોય, તો અડધા દોરાનું (½ DORA) બટન દબાવો.',
          'આ રીતે તમારું સંપૂર્ણ માપ દાખલ થઈ જશે.',
        ],
      },
      {
        type: 'subheading',
        text: 'ઉદાહરણ:',
      },
      {
        type: 'paragraph',
        text: 'જો તમારે 12 ઇંચ 2 દોરા દાખલ કરવા હોય:',
      },
      {
        type: 'bulletList',
        items: [
          'પહેલાં 12 લખો.',
          'ત્યારબાદ DORA બટન દબાવો.',
          'હવે 2 લખો.',
        ],
      },
      {
        type: 'paragraph',
        text: 'જો તમારે 12 ઇંચ અડધો દોરો દાખલ કરવો હોય:',
      },
      {
        type: 'bulletList',
        items: [
          'પહેલાં 12 લખો.',
          'ત્યારબાદ DORA બટન દબાવો.',
          'પછી અડધા દોરાનું (½ DORA) બટન દબાવો.',
        ],
      },
    ],
  },
  {
    id: 4,
    label: '4. कैलकुलेटर के बटनों की जानकारी (કેલ્ક્યુલેટરના બટનોની માહિતી)',
    hindiTitle: '4. कैलकुलेटर के बटनों की जानकारी',
    gujaratiTitle: 'કેલ્ક્યુલેટરના બટનોની માહિતી',
    icon: 'grid',
    hindiBlocks: [
      {
        type: 'paragraph',
        text: 'कैलकुलेटर में अलग-अलग बटन दिए गए हैं। प्रत्येक बटन का अपना कार्य है।',
      },
      {
        type: 'bulletList',
        items: [
          '0 से 9: अंक दर्ज करने के लिए।',
          '+ : जोड़ करने के लिए।',
          '− : घटाव करने के लिए।',
          '× : गुणा करने के लिए।',
          '÷ : भाग करने के लिए।',
          '= : अंतिम परिणाम देखने के लिए।',
          'C या Clear: दर्ज की गई गणना साफ करने के लिए।',
          'Dora: Dora से संबंधित गणना का मोड चुनने के लिए।',
        ],
      },
      {
        type: 'paragraph',
        text: 'नोट: सभी बटन ऐप के मौजूदा कार्य के अनुसार ही काम करने चाहिए।',
      },
    ],
    gujaratiBlocks: [
      {
        type: 'paragraph',
        text: 'કેલ્ક્યુલેટરમાં અલગ અલગ બટનો આપવામાં આવ્યા છે. દરેક બટનનું પોતાનું કાર્ય છે.',
      },
      {
        type: 'bulletList',
        items: [
          '0 થી 9: આંકડા દાખલ કરવા માટે.',
          '+ : સરવાળો કરવા માટે.',
          '− : બાદબાકી કરવા માટે.',
          '× : ગુણાકાર કરવા માટે.',
          '÷ : ભાગાકાર કરવા માટે.',
          '= : ગણતરીનું અંતિમ પરિણામ મેળવવા માટે.',
          'C અથવા Clear: દાખલ કરેલી ગણતરી સાફ કરવા માટે.',
          'Dora: Dora સંબંધિત ગણતરી માટેનો મોડ પસંદ કરવા માટે.',
        ],
      },
      {
        type: 'paragraph',
        text: 'નોંધ: દરેક બટન એપ્લિકેશનના હાલના કાર્ય પ્રમાણે જ કામ કરવું જોઈએ.',
      },
    ],
  },
  {
    id: 5,
    label: '5. जोड़ कैसे करें? (સરવાળો કેવી રીતે કરવો?)',
    hindiTitle: '5. जोड़ कैसे करें?',
    gujaratiTitle: 'સરવાળો કેવી રીતે કરવો?',
    icon: 'plus',
    hindiBlocks: [
      {
        type: 'paragraph',
        text: 'दो या दो से अधिक माप को जोड़ने के लिए पहले पहला माप दर्ज करें। इसके बाद (+) बटन दबाएं और दूसरा माप दर्ज करें। अब (=) बटन दबाने पर आपको जोड़ का परिणाम मिल जाएगा।',
      },
      {
        type: 'subheading',
        text: 'उदाहरण:',
      },
      {
        type: 'paragraph',
        text: '10 + 5 = 15',
      },
    ],
    gujaratiBlocks: [
      {
        type: 'paragraph',
        text: 'બે અથવા વધુ માપનો સરવાળો કરવા માટે પહેલા પહેલું માપ દાખલ કરો. ત્યારબાદ (+) બટન દબાવો અને બીજું માપ દાખલ કરો. હવે (=) બટન દબાવતા તમને સરવાળાનું પરિણામ મળશે.',
      },
      {
        type: 'subheading',
        text: 'ઉદાહરણ:',
      },
      {
        type: 'paragraph',
        text: '10 + 5 = 15',
      },
    ],
  },
  {
    id: 6,
    label: '6. घटाव कैसे करें? (બાદબાકી કેવી રીતે કરવી?)',
    hindiTitle: '6. घटाव कैसे करें?',
    gujaratiTitle: 'બાદબાકી કેવી રીતે કરવી?',
    icon: 'minus',
    hindiBlocks: [
      {
        type: 'paragraph',
        text: 'एक माप में से दूसरा माप घटाने के लिए पहले बड़ा माप दर्ज करें। इसके बाद (−) बटन दबाएं और दूसरा माप दर्ज करें। अब (=) बटन दबाएं। आपको घटाव का परिणाम मिल जाएगा।',
      },
      {
        type: 'subheading',
        text: 'उदाहरण:',
      },
      {
        type: 'paragraph',
        text: '10 − 5 = 5',
      },
    ],
    gujaratiBlocks: [
      {
        type: 'paragraph',
        text: 'એક માપમાંથી બીજું માપ બાદ કરવા માટે પહેલા મોટું માપ દાખલ કરો. ત્યારબાદ (−) બટન દબાવો અને બીજું માપ દાખલ કરો. હવે (=) બટન દબાવો. તમને બાદબાકીનું પરિણામ મળશે.',
      },
      {
        type: 'subheading',
        text: 'ઉદાહરણ:',
      },
      {
        type: 'paragraph',
        text: '10 − 5 = 5',
      },
    ],
  },
  {
    id: 7,
    label: '7. गुणा कैसे करें? (ગુણાકાર કેવી રીતે કરવો?)',
    hindiTitle: '7. गुणा कैसे करें?',
    gujaratiTitle: 'ગુણાકાર કેવી રીતે કરવો?',
    icon: 'multiply',
    hindiBlocks: [
      {
        type: 'paragraph',
        text: 'किसी माप को दूसरी संख्या से गुणा करने के लिए पहले माप दर्ज करें। इसके बाद (×) बटन दबाएं और दूसरी संख्या दर्ज करें। अब (=) बटन दबाएं।',
      },
      {
        type: 'subheading',
        text: 'उदाहरण:',
      },
      {
        type: 'paragraph',
        text: '10 × 5 = 50',
      },
    ],
    gujaratiBlocks: [
      {
        type: 'paragraph',
        text: 'કોઈ માપને બીજી સંખ્યા સાથે ગુણાકાર કરવા માટે પહેલા માપ દાખલ કરો. ત્યારબાદ (×) બટન દબાવો અને બીજી સંખ્યા દાખલ કરો. હવે (=) બટન દબાવો.',
      },
      {
        type: 'subheading',
        text: 'ઉદાહરણ:',
      },
      {
        type: 'paragraph',
        text: '10 × 5 = 50',
      },
    ],
  },
  {
    id: 8,
    label: '8. भाग कैसे करें? (ભાગાકાર કેવી રીતે કરવો?)',
    hindiTitle: '8. भाग कैसे करें?',
    gujaratiTitle: 'ભાગાકાર કેવી રીતે કરવો?',
    icon: 'divide',
    hindiBlocks: [
      {
        type: 'paragraph',
        text: 'किसी संख्या को दूसरी संख्या से भाग देने के लिए पहले संख्या दर्ज करें। इसके बाद (÷) बटन दबाएं और भाग देने वाली संख्या दर्ज करें। अब (=) बटन दबाएं।',
      },
      {
        type: 'subheading',
        text: 'उदाहरण:',
      },
      {
        type: 'paragraph',
        text: '20 ÷ 5 = 4',
      },
      {
        type: 'paragraph',
        text: 'नोट: शून्य (0) से भाग नहीं किया जा सकता।',
      },
    ],
    gujaratiBlocks: [
      {
        type: 'paragraph',
        text: 'કોઈ સંખ્યાને બીજી સંખ્યાથી ભાગવા માટે પહેલા સંખ્યા દાખલ કરો. ત્યારબાદ (÷) બટન દબાવો અને ભાગ આપનારી સંખ્યા દાખલ કરો. હવે (=) બટન દબાવો.',
      },
      {
        type: 'subheading',
        text: 'ઉદાહરણ:',
      },
      {
        type: 'paragraph',
        text: '20 ÷ 5 = 4',
      },
      {
        type: 'paragraph',
        text: 'નોંધ: શૂન્ય (0) વડે ભાગાકાર કરી શકાતો નથી.',
      },
    ],
  },
  {
    id: 9,
    label: '9. परिणाम कैसे समझें? (પરિણામ કેવી રીતે સમજવું?)',
    hindiTitle: '9. परिणाम कैसे समझें?',
    gujaratiTitle: 'પરિણામ કેવી રીતે સમજવું?',
    icon: 'result',
    hindiBlocks: [
      {
        type: 'paragraph',
        text: 'गणना पूरी होने के बाद स्क्रीन पर परिणाम दिखाई देगा। परिणाम में दिए गए अंकों और माप की इकाई को ध्यान से पढ़ें। यदि गणना में कोई गलती दिखाई दे तो दोबारा गणना करें। Inch, Dora और Aani से संबंधित परिणाम को कैलकुलेटर के मौजूदा नियमों के अनुसार समझें।',
      },
    ],
    gujaratiBlocks: [
      {
        type: 'paragraph',
        text: 'ગણતરી પૂર્ણ થયા પછી સ્ક્રીન પર પરિણામ દેખાશે. પરિણામમાં દર્શાવેલા આંકડા અને માપના એકમને ધ્યાનથી વાંચો. જો ગણતરીમાં કોઈ ભૂલ જણાય તો ફરીથી ગણતરી કરો. Inch, Dora અને Aani સંબંધિત પરિણામને કેલ્ક્યુલેટરના હાલના નિયમો પ્રમાણે સમજો.',
      },
    ],
  },
  {
    id: 10,
    label: '10. महत्वपूर्ण निर्देश (મહત્વપૂર્ણ સૂચનાઓ)',
    hindiTitle: '10. महत्वपूर्ण निर्देश',
    gujaratiTitle: 'મહત્વપૂર્ણ સૂચનાઓ',
    icon: 'alert',
    hindiBlocks: [
      {
        type: 'numberedList',
        items: [
          'गणना शुरू करने से पहले सही मोड चुनें।',
          'माप दर्ज करते समय सावधानी रखें।',
          'जोड़, घटाव, गुणा और भाग के लिए सही बटन का उपयोग करें।',
          'अंतिम परिणाम प्राप्त करने के लिए (=) बटन दबाएं।',
          'Dora मोड चुनते समय ऐप के मौजूदा नियमों का पालन करें।',
          'गलत गणना होने पर Clear बटन का उपयोग करके दोबारा शुरुआत करें।',
          'परिणाम का उपयोग करने से पहले एक बार जांच लें।',
        ],
      },
    ],
    gujaratiBlocks: [
      {
        type: 'numberedList',
        items: [
          'ગણતરી શરૂ કરતા પહેલાં યોગ્ય મોડ પસંદ કરો.',
          'માપ દાખલ કરતી વખતે ધ્યાન રાખો.',
          'સરવાળો, બાદબાકી, ગુણાકાર અને ભાગાકાર માટે યોગ્ય બટનનો ઉપયોગ કરો.',
          'અંતિમ પરિણામ મેળવવા માટે (=) બટન દબાવો.',
          'Dora મોડ પસંદ કરતી વખતે એપ્લિકેશનના હાલના નિયમોનું પાલન કરો.',
          'ખોટી ગણતરી થાય તો Clear બટનનો ઉપયોગ કરીને ફરીથી શરૂઆત કરો.',
          'પરિણામનો ઉપયોગ કરતા પહેલાં તેને એકવાર તપાસી લો.',
        ],
      },
    ],
  },
  {
    id: 11,
    label: '11. हमारा उद्देश्य (અમારો હેતુ)',
    hindiTitle: '11. हमारा उद्देश्य',
    gujaratiTitle: 'અમારો હેતુ',
    icon: 'target',
    hindiBlocks: [{ type: 'placeholder', text: 'USER MANUAL CONTENT WILL BE ADDED' }],
    gujaratiBlocks: [{ type: 'placeholder', text: 'USER MANUAL CONTENT WILL BE ADDED' }],
  },
];

export const customerSupportContent = {
  heading: 'CUSTOMER SUPPORT',
  hindiMessage:
    'किसी भी सहायता, सुझाव या जानकारी के लिए हमसे संपर्क करें। हमें आपकी सहायता करके खुशी होगी।',
  gujaratiMessage:
    'કોઈપણ મદદ, સૂચન અથવા માહિતી માટે અમારો સંપર્ક કરો. તમને મદદ કરીને અમને આનંદ થશે.',
  contactPerson: 'YASH PATEL',
  mobileNumber: '9664851027',
  businessName: 'MANAS ENTERPRISE',
  address: 'PANCHASAR ROAD, MORBI, GUJARAT, INDIA',
};
