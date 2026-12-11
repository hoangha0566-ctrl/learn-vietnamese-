/*
 * DỮ LIỆU NỘI DUNG — sửa nội dung ở đây, không cần sửa code.
 * "answer" có thể là một chuỗi hoặc một mảng nhiều đáp án đúng, ví dụ ["đi", "đeo"].
 * "readings": bài đọc; [[động từ]] được tô màu, các từ trong "glossary" tự được gạch chân để chạm xem nghĩa.
 * "free": bài tự luận; "lexicon" = món đồ + động từ đúng, "recommend" ("a|b" = một trong các món), "avoid" = món không hợp tình huống.
 * "alt" (thẻ flashcard, món đồ trong game): các động từ khác cũng đúng.
 * Phần bên phải dấu "=" là JSON thuần (có thể copy sang file .json).
 * Dùng .js thay vì .json để trang chạy được cả khi mở trực tiếp file index.html
 * (trình duyệt chặn fetch() file .json khi mở bằng file://).
 */
window.APP_DATA = {
  "flashcards": [
    { "word": "áo",       "emoji": "👕", "en": "shirt, top",               "verb": "mặc",  "example": "Áo này đẹp quá!",                    "exampleEn": "This top is so pretty!" },
    { "word": "áo khoác", "emoji": "🧥", "en": "coat, jacket",             "verb": "mặc",  "example": "Trời lạnh, mặc áo khoác vào.",       "exampleEn": "It's cold, put your coat on." },
    { "word": "áo cộc",   "emoji": "👕", "en": "short-sleeved top",        "verb": "mặc",  "example": "Mùa hè, tôi hay mặc áo cộc.",        "exampleEn": "In summer I often wear short sleeves." },
    { "word": "quần",     "emoji": "👖", "en": "trousers, pants",          "verb": "mặc",  "example": "Tôi mới mua một cái quần.",          "exampleEn": "I just bought a pair of trousers." },
    { "word": "quần dài", "emoji": "👖", "en": "long trousers",            "verb": "mặc",  "example": "Đi làm, anh ấy mặc quần dài.",       "exampleEn": "He wears long trousers to work." },
    { "word": "quần đùi", "emoji": "🩳", "en": "shorts",                   "verb": "mặc",  "example": "Ở nhà, em mặc quần đùi cho mát.",    "exampleEn": "At home I wear shorts to stay cool." },
    { "word": "váy",      "emoji": "👗", "en": "skirt, dress",             "verb": "mặc",  "example": "Mẹ mặc váy hoa.",                    "exampleEn": "Mum is wearing a floral dress." },
    { "word": "mũ",       "emoji": "🧢", "en": "cap, hat",                 "verb": "đội",  "example": "Anh ấy đội mũ lưỡi trai.",           "exampleEn": "He is wearing a baseball cap." },
    { "word": "nón",      "emoji": "👒", "en": "hat (conical, wide brim)", "verb": "đội",  "example": "Bà đội nón lá đi chợ.",              "exampleEn": "Grandma wears a conical hat to the market." },
    { "word": "khăn",     "emoji": "🧣", "en": "scarf",                    "verb": "quàng","example": "Trời lạnh, quàng khăn vào nhé.",     "exampleEn": "It's cold, put a scarf on." },
    { "word": "cà vạt",   "emoji": "👔", "en": "necktie",                  "verb": "thắt", "example": "Bố thắt cà vạt đi làm.",             "exampleEn": "Dad wears a tie to work." },
    { "word": "giày",     "emoji": "👟", "en": "shoes",                    "verb": "đi",   "example": "Cởi giày ra trước khi vào nhà.",     "exampleEn": "Take your shoes off before going inside." },
    { "word": "tất",      "emoji": "🧦", "en": "socks",                    "verb": "đi",   "example": "Em đi tất trước khi đi giày.",       "exampleEn": "I put on socks before shoes." },
    { "word": "găng tay", "emoji": "🧤", "en": "gloves",                   "verb": "đi", "alt": ["đeo"], "example": "Mùa đông, tôi đi găng tay.",         "exampleEn": "In winter I wear gloves." },
    { "word": "đồng hồ",  "emoji": "⌚", "en": "watch",                    "verb": "đeo",  "example": "Cô ấy đeo đồng hồ đẹp lắm.",         "exampleEn": "She wears a very nice watch." },
    { "word": "kính",     "emoji": "👓", "en": "glasses",                  "verb": "đeo",  "example": "Bạn ấy đeo kính để đọc sách.",       "exampleEn": "He wears glasses to read." },
    { "word": "nhẫn",     "emoji": "💍", "en": "ring",                     "verb": "đeo",  "example": "Chị ấy đeo nhẫn cưới.",              "exampleEn": "She wears a wedding ring." },
    { "word": "vòng cổ",  "emoji": "💎", "en": "necklace",                 "verb": "đeo",  "example": "Cô dâu đeo vòng cổ ngọc trai.",      "exampleEn": "The bride is wearing a pearl necklace." },
    { "word": "vòng tay", "emoji": "📿", "en": "bracelet",                 "verb": "đeo",  "example": "Em bé đeo vòng tay bạc.",            "exampleEn": "The baby wears a silver bracelet." }
  ],

  "verbs": [
    { "verb": "mặc",   "color": "#3b82f6", "en": "to wear (clothes)",                 "tip": "Đồ mặc lên người: quần, áo, váy.",
      "items": [ { "name": "quần", "emoji": "👖" }, { "name": "áo", "emoji": "👕" }, { "name": "váy", "emoji": "👗" } ],
      "example": "Mẹ mặc váy hoa.", "exampleEn": "Mum is wearing a floral dress." },
    { "verb": "đội",   "color": "#10b981", "en": "to wear (on the head)",             "tip": "Đồ đội trên đầu.",
      "items": [ { "name": "mũ", "emoji": "🧢" }, { "name": "nón", "emoji": "👒" } ],
      "example": "Anh ấy đội mũ rộng vành.", "exampleEn": "He is wearing a wide-brimmed hat." },
    { "verb": "đi",    "color": "#f59e0b", "en": "to put on (shoes, socks, gloves)",  "tip": "Đồ xỏ vào chân, vào tay. Găng tay: “đi” hoặc “đeo” đều được.",
      "items": [ { "name": "giày", "emoji": "👟" }, { "name": "tất", "emoji": "🧦" }, { "name": "găng tay", "emoji": "🧤" } ],
      "example": "Em đi tất trước khi đi giày.", "exampleEn": "I put on socks before shoes." },
    { "verb": "đeo",   "color": "#8b5cf6", "en": "to wear (accessories)",             "tip": "Phụ kiện: đồng hồ, kính, nhẫn…",
      "items": [ { "name": "đồng hồ", "emoji": "⌚" }, { "name": "kính", "emoji": "👓" }, { "name": "nhẫn", "emoji": "💍" }, { "name": "vòng cổ", "emoji": "💎" }, { "name": "vòng tay", "emoji": "📿" }, { "name": "găng tay", "emoji": "🧤" } ],
      "example": "Cô ấy đeo kính.", "exampleEn": "She wears glasses." },
    { "verb": "quàng", "color": "#ef4444", "en": "to put on (scarf)",                 "tip": "Vòng quanh cổ.",
      "items": [ { "name": "khăn", "emoji": "🧣" } ],
      "example": "Trời lạnh, quàng khăn vào nhé.", "exampleEn": "It's cold, put a scarf on." },
    { "verb": "thắt",  "color": "#ec4899", "en": "to wear (necktie)",                 "tip": "Thắt nút cà vạt.",
      "items": [ { "name": "cà vạt", "emoji": "👔" } ],
      "example": "Anh ấy thắt cà vạt đỏ.", "exampleEn": "He is wearing a red tie." },
    { "verb": "cởi",   "color": "#64748b", "en": "to take off",                       "tip": "Bỏ đồ ra khỏi người — dùng cho hầu hết các món.",
      "items": [ { "name": "áo", "emoji": "👕" }, { "name": "mũ", "emoji": "🧢" }, { "name": "giày", "emoji": "👟" }, { "name": "…", "emoji": "" } ],
      "example": "Trước khi vào nhà, cởi giày ra.", "exampleEn": "Take your shoes off before going inside." }
  ],

  "verbNote": "Chú ý: <b>“đi”</b> trong bài này nghĩa là <b>mang / xỏ</b> (giày, tất, găng tay), <u>không phải</u> “đi bộ”. Giày, tất dùng <b>“đi”</b>, không dùng “đeo”. Riêng <b>găng tay</b> thì dùng <b>“đi”</b> hoặc <b>“đeo”</b> đều được.",

  "exercises": {
    "fill": {
      "title": "Bài 1 · Điền động từ",
      "instruction": "Chọn động từ đúng cho mỗi chỗ trống.",
      "items": [
        { "text": "Trời lạnh, bạn nhớ ___ khăn quàng vào nhé.",        "answer": "quàng" },
        { "text": "Nắng quá, anh ấy ___ mũ rộng vành.",                 "answer": "đội" },
        { "text": "Trước khi vào nhà, hãy ___ giày ra.",                "answer": "cởi" },
        { "text": "Cô ấy ___ đồng hồ đẹp lắm.",                         "answer": "đeo" },
        { "text": "Hôm nay tôi phải ___ cà vạt vì có cuộc họp.",        "answer": "thắt" },
        { "text": "Em ___ tất trước khi đi giày.",                      "answer": "đi" },
        { "text": "Hôm nay trời nóng, tôi ___ áo sơ mi ngắn tay.",      "answer": "mặc" }
      ]
    },
    "match": {
      "title": "Bài 2 · Ghép cột",
      "instruction": "Chọn động từ đi với từng món đồ.",
      "items": [
        { "item": "áo khoác", "emoji": "🧥", "answer": "mặc" },
        { "item": "mũ",       "emoji": "🧢", "answer": "đội" },
        { "item": "giày",     "emoji": "👟", "answer": "đi" },
        { "item": "kính",     "emoji": "👓", "answer": "đeo" },
        { "item": "khăn",     "emoji": "🧣", "answer": "quàng" },
        { "item": "cà vạt",   "emoji": "👔", "answer": "thắt" },
        { "item": "đồng hồ",  "emoji": "⌚", "answer": "đeo" },
        { "item": "tất",      "emoji": "🧦", "answer": "đi" },
        { "item": "váy",      "emoji": "👗", "answer": "mặc" },
        { "item": "nón",      "emoji": "👒", "answer": "đội" },
        { "item": "vòng cổ",  "emoji": "💎", "answer": "đeo" },
        { "item": "vòng tay", "emoji": "📿", "answer": "đeo" }
      ]
    },
    "picture": {
      "title": "Bài 3 · Nhìn hình, chọn động từ",
      "instruction": "Nhìn hình và chọn động từ. Tên món đồ sẽ hiện sau khi kiểm tra.",
      "items": [
        { "emoji": "🧥", "item": "áo khoác",      "answer": "mặc" },
        { "emoji": "🧢", "item": "mũ lưỡi trai",  "answer": "đội" },
        { "emoji": "🧤", "item": "găng tay",      "answer": ["đi", "đeo"] },
        { "emoji": "⌚", "item": "đồng hồ",       "answer": "đeo" },
        { "emoji": "🧣", "item": "khăn",          "answer": "quàng" },
        { "emoji": "👔", "item": "cà vạt",        "answer": "thắt" },
        { "emoji": "👟", "item": "giày",          "answer": "đi" },
        { "emoji": "👓", "item": "kính",          "answer": "đeo" }
      ]
    },
    "free": {
      "title": "Bài 8 · Trả lời câu hỏi",
      "level": "Tự luận",
      "instruction": "Viết 2–4 câu trả lời. Bấm Kiểm tra: app xem bạn dùng động từ đi với từng món đồ có đúng không, và gợi ý thêm. · Write 2–4 sentences. Press Check to see if each verb fits its item.",
      "lexicon": [
        {
          "item": "áo khoác",
          "verbs": [
            "mặc"
          ],
          "alias": [
            "áo choàng"
          ]
        },
        {
          "item": "áo len",
          "verbs": [
            "mặc"
          ]
        },
        {
          "item": "áo cộc",
          "verbs": [
            "mặc"
          ],
          "alias": [
            "áo ngắn tay"
          ]
        },
        {
          "item": "áo phông",
          "verbs": [
            "mặc"
          ],
          "alias": [
            "áo thun"
          ]
        },
        {
          "item": "áo sơ mi",
          "verbs": [
            "mặc"
          ]
        },
        {
          "item": "áo mưa",
          "verbs": [
            "mặc"
          ]
        },
        {
          "item": "áo dài",
          "verbs": [
            "mặc"
          ]
        },
        {
          "item": "áo ấm",
          "verbs": [
            "mặc"
          ]
        },
        {
          "item": "áo",
          "verbs": [
            "mặc"
          ]
        },
        {
          "item": "quần dài",
          "verbs": [
            "mặc"
          ]
        },
        {
          "item": "quần đùi",
          "verbs": [
            "mặc"
          ],
          "alias": [
            "quần short",
            "quần sooc"
          ]
        },
        {
          "item": "quần bò",
          "verbs": [
            "mặc"
          ],
          "alias": [
            "quần jean",
            "quần jeans"
          ]
        },
        {
          "item": "quần",
          "verbs": [
            "mặc"
          ]
        },
        {
          "item": "váy",
          "verbs": [
            "mặc"
          ],
          "alias": [
            "đầm"
          ]
        },
        {
          "item": "com-lê",
          "verbs": [
            "mặc"
          ],
          "alias": [
            "com lê",
            "vest"
          ]
        },
        {
          "item": "đồ bơi",
          "verbs": [
            "mặc"
          ]
        },
        {
          "item": "mũ len",
          "verbs": [
            "đội"
          ]
        },
        {
          "item": "mũ lưỡi trai",
          "verbs": [
            "đội"
          ]
        },
        {
          "item": "mũ bảo hiểm",
          "verbs": [
            "đội"
          ]
        },
        {
          "item": "mũ rộng vành",
          "verbs": [
            "đội"
          ]
        },
        {
          "item": "mũ",
          "verbs": [
            "đội"
          ]
        },
        {
          "item": "nón lá",
          "verbs": [
            "đội"
          ]
        },
        {
          "item": "nón",
          "verbs": [
            "đội"
          ]
        },
        {
          "item": "giày",
          "verbs": [
            "đi"
          ],
          "alias": [
            "giầy",
            "giày cao gót",
            "giày thể thao"
          ]
        },
        {
          "item": "dép",
          "verbs": [
            "đi"
          ]
        },
        {
          "item": "ủng",
          "verbs": [
            "đi"
          ]
        },
        {
          "item": "tất",
          "verbs": [
            "đi"
          ],
          "alias": [
            "vớ"
          ]
        },
        {
          "item": "găng tay",
          "verbs": [
            "đi",
            "đeo"
          ],
          "alias": [
            "bao tay"
          ]
        },
        {
          "item": "đồng hồ",
          "verbs": [
            "đeo"
          ]
        },
        {
          "item": "kính râm",
          "verbs": [
            "đeo"
          ]
        },
        {
          "item": "kính",
          "verbs": [
            "đeo"
          ]
        },
        {
          "item": "nhẫn",
          "verbs": [
            "đeo"
          ]
        },
        {
          "item": "vòng cổ",
          "verbs": [
            "đeo"
          ]
        },
        {
          "item": "vòng tay",
          "verbs": [
            "đeo"
          ]
        },
        {
          "item": "khẩu trang",
          "verbs": [
            "đeo"
          ]
        },
        {
          "item": "bông tai",
          "verbs": [
            "đeo"
          ],
          "alias": [
            "khuyên tai"
          ]
        },
        {
          "item": "khăn",
          "verbs": [
            "quàng"
          ],
          "alias": [
            "khăn quàng",
            "khăn quàng cổ",
            "khăn len"
          ]
        },
        {
          "item": "cà vạt",
          "verbs": [
            "thắt"
          ]
        },
        {
          "item": "thắt lưng",
          "verbs": [
            "thắt",
            "đeo"
          ],
          "alias": [
            "dây lưng"
          ]
        }
      ],
      "prompts": [
        {
          "q": "Khi trời rất lạnh (-10°C), bạn mặc những gì?",
          "qEn": "When it is very cold (-10°C), what do you wear?",
          "recommend": [
            "áo khoác|áo len|áo ấm",
            "quần dài|quần bò",
            "khăn",
            "mũ len|mũ",
            "găng tay",
            "tất",
            "giày|ủng"
          ],
          "avoid": [
            "áo cộc",
            "quần đùi",
            "dép",
            "đồ bơi"
          ],
          "sample": "Khi trời rất lạnh, tôi mặc áo len và một chiếc áo khoác dày. Tôi mặc quần dài, quàng khăn và đội mũ len. Tôi đi găng tay, đi tất và đi giày."
        },
        {
          "q": "Khi trời rất nóng (38°C), bạn mặc những gì?",
          "qEn": "When it is very hot (38°C), what do you wear?",
          "recommend": [
            "áo cộc|áo phông|áo sơ mi|váy",
            "quần đùi|váy|quần",
            "nón|mũ",
            "dép|giày",
            "kính râm"
          ],
          "avoid": [
            "áo khoác",
            "áo len",
            "áo ấm",
            "khăn",
            "mũ len",
            "găng tay",
            "ủng"
          ],
          "sample": "Khi trời rất nóng, tôi mặc áo phông và quần đùi. Tôi đội nón, đeo kính râm và đi dép. Tôi không mặc áo khoác."
        },
        {
          "q": "Bạn đi dự đám cưới của bạn thân. Bạn mặc và đeo những gì?",
          "qEn": "You are going to your best friend's wedding. What do you wear?",
          "recommend": [
            "áo sơ mi|váy|áo dài|com-lê",
            "giày",
            "đồng hồ|vòng cổ|vòng tay|nhẫn|bông tai"
          ],
          "avoid": [
            "quần đùi",
            "dép",
            "đồ bơi",
            "áo mưa"
          ],
          "sample": "Tôi mặc một chiếc váy đỏ và đi giày cao gót. Tôi đeo vòng cổ, đeo vòng tay và đeo nhẫn. Nếu là con trai, tôi mặc com-lê, thắt cà vạt và đeo đồng hồ."
        },
        {
          "q": "Trời mưa to, bạn phải đi học bằng xe máy. Bạn mặc, đội, đi những gì?",
          "qEn": "It is raining hard and you ride a motorbike to school. What do you wear?",
          "recommend": [
            "áo mưa",
            "mũ bảo hiểm|mũ",
            "ủng|dép|giày"
          ],
          "avoid": [
            "kính râm",
            "đồ bơi"
          ],
          "sample": "Tôi mặc áo mưa, đội mũ bảo hiểm và đi ủng. Tôi cũng đeo khẩu trang."
        }
      ]
    },
    "readings": [
      {
        "title": "Bài 5 · Bài đọc A1",
        "level": "A1",
        "instruction": "Đọc đoạn văn, rồi trả lời câu hỏi. Chạm vào từ được gạch chân để xem nghĩa. · Read the text, then answer. Tap an underlined word to see its meaning.",
        "passage": {
          "heading": "Sáng nay của Mai",
          "headingEn": "Mai's morning",
          "paragraphs": [
            "Hôm nay trời lạnh. Mai dậy lúc 6 giờ. Mai [[mặc]] áo len màu xanh và quần dài màu đen. Mai [[quàng]] khăn đỏ và [[đội]] mũ len. Mai [[đi]] tất trắng và [[đi]] giày. Mai [[đeo]] đồng hồ. Mai không [[đeo]] kính.",
            "Đến lớp học, Mai [[cởi]] mũ ra. Lớp học ấm. Mai vui."
          ],
          "glossary": [
            {
              "word": "hôm nay",
              "en": "today"
            },
            {
              "word": "trời",
              "en": "weather, sky"
            },
            {
              "word": "lạnh",
              "en": "cold"
            },
            {
              "word": "dậy",
              "en": "to get up"
            },
            {
              "word": "giờ",
              "en": "o'clock"
            },
            {
              "word": "áo len",
              "en": "sweater"
            },
            {
              "word": "màu xanh",
              "en": "blue / green"
            },
            {
              "word": "quần dài",
              "en": "long trousers"
            },
            {
              "word": "màu đen",
              "en": "black"
            },
            {
              "word": "khăn",
              "en": "scarf"
            },
            {
              "word": "đỏ",
              "en": "red"
            },
            {
              "word": "mũ len",
              "en": "woolly hat"
            },
            {
              "word": "tất",
              "en": "socks"
            },
            {
              "word": "trắng",
              "en": "white"
            },
            {
              "word": "giày",
              "en": "shoes"
            },
            {
              "word": "đồng hồ",
              "en": "watch"
            },
            {
              "word": "không",
              "en": "not"
            },
            {
              "word": "kính",
              "en": "glasses"
            },
            {
              "word": "đến",
              "en": "to arrive at"
            },
            {
              "word": "lớp học",
              "en": "classroom"
            },
            {
              "word": "mũ",
              "en": "hat"
            },
            {
              "word": "ấm",
              "en": "warm"
            },
            {
              "word": "vui",
              "en": "happy"
            }
          ]
        },
        "items": [
          {
            "text": "Hôm nay trời thế nào?",
            "options": [
              "lạnh",
              "nóng",
              "mưa"
            ],
            "answer": "lạnh"
          },
          {
            "text": "Áo len của Mai màu gì?",
            "options": [
              "màu đen",
              "màu xanh",
              "màu đỏ"
            ],
            "answer": "màu xanh"
          },
          {
            "text": "Mai ___ khăn đỏ.",
            "options": [
              "đội",
              "quàng",
              "đi"
            ],
            "answer": "quàng"
          },
          {
            "text": "Mai ___ tất trắng.",
            "options": [
              "đi",
              "mặc",
              "quàng"
            ],
            "answer": "đi"
          },
          {
            "text": "Đúng hay sai: Mai đeo kính.",
            "options": [
              "Đúng",
              "Sai"
            ],
            "answer": "Sai"
          },
          {
            "text": "Đến lớp học, Mai cởi gì ra?",
            "options": [
              "giày",
              "khăn",
              "mũ"
            ],
            "answer": "mũ"
          }
        ]
      },
      {
        "title": "Bài 6 · Bài đọc A2",
        "level": "A2",
        "instruction": "Đọc đoạn văn, rồi trả lời câu hỏi. Chạm vào từ được gạch chân để xem nghĩa. · Read the text, then answer. Tap an underlined word to see its meaning.",
        "passage": {
          "heading": "Chuyến đi Đà Lạt",
          "headingEn": "A trip to Đà Lạt",
          "paragraphs": [
            "Tuần trước, Nam và chị gái đi du lịch Đà Lạt. Ở TP. Hồ Chí Minh trời rất nóng, nên lúc ra sân bay, Nam chỉ [[mặc]] áo cộc, quần đùi và [[đi]] dép. Chị Lan thì mang theo một chiếc va li to.",
            "Khi đến Đà Lạt, Nam thấy rất lạnh vì buổi tối chỉ khoảng 14 độ. Chị Lan cười và mở va li. Trong va li có áo khoác, khăn, mũ len và găng tay cho cả hai người. Nam [[mặc]] áo khoác ngay, [[quàng]] khăn và [[đội]] mũ len. Anh cũng [[cởi]] dép ra, [[đi]] tất và [[đi]] giày.",
            "Ngày hôm sau, trời nắng đẹp. Hai chị em đi bộ quanh hồ Xuân Hương. Buổi trưa hơi nóng, nên Nam [[cởi]] áo khoác ra và [[đeo]] kính râm. Nam nói: “Lần sau đi Đà Lạt, em sẽ tự mang áo ấm!”"
          ],
          "glossary": [
            {
              "word": "tuần trước",
              "en": "last week"
            },
            {
              "word": "chị gái",
              "en": "older sister"
            },
            {
              "word": "du lịch",
              "en": "to travel"
            },
            {
              "word": "nóng",
              "en": "hot"
            },
            {
              "word": "sân bay",
              "en": "airport"
            },
            {
              "word": "áo cộc",
              "en": "T-shirt"
            },
            {
              "word": "quần đùi",
              "en": "shorts"
            },
            {
              "word": "dép",
              "en": "sandals"
            },
            {
              "word": "mang theo",
              "en": "to bring along"
            },
            {
              "word": "va li",
              "en": "suitcase"
            },
            {
              "word": "lạnh",
              "en": "cold"
            },
            {
              "word": "buổi tối",
              "en": "evening"
            },
            {
              "word": "độ",
              "en": "degree (temperature)"
            },
            {
              "word": "cười",
              "en": "to laugh, smile"
            },
            {
              "word": "mở",
              "en": "to open"
            },
            {
              "word": "áo khoác",
              "en": "coat, jacket"
            },
            {
              "word": "khăn",
              "en": "scarf"
            },
            {
              "word": "mũ len",
              "en": "woolly hat"
            },
            {
              "word": "găng tay",
              "en": "gloves"
            },
            {
              "word": "ngay",
              "en": "right away"
            },
            {
              "word": "tất",
              "en": "socks"
            },
            {
              "word": "giày",
              "en": "shoes"
            },
            {
              "word": "ngày hôm sau",
              "en": "the next day"
            },
            {
              "word": "nắng",
              "en": "sunny"
            },
            {
              "word": "đi bộ",
              "en": "to walk"
            },
            {
              "word": "hồ",
              "en": "lake"
            },
            {
              "word": "buổi trưa",
              "en": "noon, midday"
            },
            {
              "word": "kính râm",
              "en": "sunglasses"
            },
            {
              "word": "lần sau",
              "en": "next time"
            },
            {
              "word": "tự",
              "en": "by oneself"
            },
            {
              "word": "áo ấm",
              "en": "warm clothes"
            }
          ]
        },
        "items": [
          {
            "text": "Khi ra sân bay, Nam mặc gì?",
            "options": [
              "Áo khoác và quần dài.",
              "Áo cộc và quần đùi.",
              "Áo len và quần dài."
            ],
            "answer": "Áo cộc và quần đùi."
          },
          {
            "text": "Vì sao Nam thấy lạnh ở Đà Lạt?",
            "options": [
              "Vì trời mưa to.",
              "Vì Nam bị ốm.",
              "Vì buổi tối chỉ khoảng 14 độ."
            ],
            "answer": "Vì buổi tối chỉ khoảng 14 độ."
          },
          {
            "text": "Ai mang áo ấm cho Nam?",
            "options": [
              "Chị Lan",
              "Nam tự mang",
              "Mẹ của Nam"
            ],
            "answer": "Chị Lan"
          },
          {
            "text": "Nam ___ dép ra và đi giày.",
            "options": [
              "đeo",
              "cởi",
              "mặc"
            ],
            "answer": "cởi"
          },
          {
            "text": "Buổi trưa, Nam ___ kính râm.",
            "options": [
              "đội",
              "quàng",
              "đeo"
            ],
            "answer": "đeo"
          },
          {
            "text": "Đúng hay sai: Buổi trưa, Nam mặc thêm áo khoác.",
            "options": [
              "Đúng",
              "Sai",
              "Bài đọc không nói"
            ],
            "answer": "Sai"
          }
        ]
      },
      {
        "title": "Bài 7 · Bài đọc B1",
        "instruction": "Đọc đoạn văn, rồi trả lời câu hỏi. Chạm vào từ được gạch chân để xem nghĩa. · Read the text, then answer. Tap an underlined word to see its meaning.",
        "passage": {
          "heading": "Một ngày mùa đông ở Hà Nội",
          "paragraphs": [
            "Hà Nội vào tháng Mười Hai thường rất lạnh, có hôm nhiệt độ chỉ khoảng mười độ. Sáng nay, Lan dậy muộn nên phải chuẩn bị thật nhanh để đi làm. Trước khi ra khỏi nhà, cô [[mặc]] một chiếc áo len dày, [[mặc]] thêm áo khoác bên ngoài và [[quàng]] chiếc khăn đỏ mà mẹ đan cho.",
            "Vì đi làm bằng xe máy, Lan còn [[đội]] mũ bảo hiểm, [[đeo]] khẩu trang và [[đi]] găng tay cho đỡ lạnh. Cô định [[đi]] đôi giày cao gót mới, nhưng trời mưa phùn, đường trơn, nên cô đổi sang đôi giày thể thao cho an toàn.",
            "Đến công ty, Lan [[cởi]] áo khoác và treo lên móc. Hôm nay có cuộc họp với khách hàng nước ngoài, nên anh Minh, đồng nghiệp của cô, [[mặc]] com-lê và [[thắt]] cà vạt rất chỉnh tề. Lan cười: “Hôm nay anh trông như chú rể ấy!”",
            "Buổi chiều, trời bỗng có nắng. Văn phòng đông người nên khá nóng. Lan [[cởi]] khăn ra, còn anh Minh cũng nới lỏng cà vạt. Cuối ngày, trước khi về, Lan lại [[mặc]] áo khoác, [[quàng]] khăn và [[đeo]] găng tay vào. Cô nghĩ: “Thời tiết Hà Nội mùa này thay đổi nhanh thật!”"
          ],
          "glossary": [
            {
              "word": "tháng Mười Hai",
              "en": "December"
            },
            {
              "word": "nhiệt độ",
              "en": "temperature"
            },
            {
              "word": "độ",
              "en": "degree"
            },
            {
              "word": "dậy muộn",
              "en": "to get up late"
            },
            {
              "word": "chuẩn bị",
              "en": "to get ready"
            },
            {
              "word": "đi làm",
              "en": "to go to work"
            },
            {
              "word": "áo len",
              "en": "sweater"
            },
            {
              "word": "áo khoác",
              "en": "coat, jacket"
            },
            {
              "word": "đan",
              "en": "to knit"
            },
            {
              "word": "khăn",
              "en": "scarf"
            },
            {
              "word": "xe máy",
              "en": "motorbike"
            },
            {
              "word": "mũ bảo hiểm",
              "en": "helmet"
            },
            {
              "word": "khẩu trang",
              "en": "face mask"
            },
            {
              "word": "găng tay",
              "en": "gloves"
            },
            {
              "word": "đỡ lạnh",
              "en": "less cold"
            },
            {
              "word": "giày cao gót",
              "en": "high heels"
            },
            {
              "word": "mưa phùn",
              "en": "drizzle"
            },
            {
              "word": "trơn",
              "en": "slippery"
            },
            {
              "word": "giày thể thao",
              "en": "trainers, sneakers"
            },
            {
              "word": "an toàn",
              "en": "safe"
            },
            {
              "word": "treo",
              "en": "to hang"
            },
            {
              "word": "móc",
              "en": "hook"
            },
            {
              "word": "cuộc họp",
              "en": "meeting"
            },
            {
              "word": "khách hàng",
              "en": "client, customer"
            },
            {
              "word": "đồng nghiệp",
              "en": "colleague"
            },
            {
              "word": "com-lê",
              "en": "suit"
            },
            {
              "word": "cà vạt",
              "en": "necktie"
            },
            {
              "word": "chỉnh tề",
              "en": "neatly dressed"
            },
            {
              "word": "chú rể",
              "en": "bridegroom"
            },
            {
              "word": "bỗng",
              "en": "suddenly"
            },
            {
              "word": "nắng",
              "en": "sunny, sunshine"
            },
            {
              "word": "văn phòng",
              "en": "office"
            },
            {
              "word": "nới lỏng",
              "en": "to loosen"
            },
            {
              "word": "thời tiết",
              "en": "weather"
            },
            {
              "word": "thay đổi",
              "en": "to change"
            }
          ]
        },
        "items": [
          {
            "text": "Vì sao sáng nay Lan phải chuẩn bị thật nhanh?",
            "options": [
              "Vì cô dậy muộn.",
              "Vì trời mưa phùn.",
              "Vì cô có cuộc họp sớm."
            ],
            "answer": "Vì cô dậy muộn."
          },
          {
            "text": "Ai đã đan chiếc khăn đỏ cho Lan?",
            "options": [
              "Anh Minh",
              "Mẹ của Lan",
              "Lan tự đan"
            ],
            "answer": "Mẹ của Lan"
          },
          {
            "text": "Vì sao Lan không đi đôi giày cao gót mới?",
            "options": [
              "Vì giày bị hỏng.",
              "Vì đường trơn do mưa phùn.",
              "Vì công ty không cho phép."
            ],
            "answer": "Vì đường trơn do mưa phùn."
          },
          {
            "text": "Khi đi xe máy, Lan ___ khẩu trang.",
            "options": [
              "mặc",
              "quàng",
              "đeo"
            ],
            "answer": "đeo"
          },
          {
            "text": "Vì sao anh Minh mặc com-lê và thắt cà vạt?",
            "options": [
              "Vì hôm nay là đám cưới của anh.",
              "Vì có cuộc họp với khách hàng nước ngoài.",
              "Vì trời lạnh."
            ],
            "answer": "Vì có cuộc họp với khách hàng nước ngoài."
          },
          {
            "text": "Buổi chiều văn phòng nóng, Lan ___ khăn ra.",
            "options": [
              "cởi",
              "thắt",
              "đội"
            ],
            "answer": "cởi"
          },
          {
            "text": "Đúng hay sai: Cuối ngày, Lan mặc áo khoác và đeo găng tay trước khi về.",
            "options": [
              "Đúng",
              "Sai",
              "Bài đọc không nói"
            ],
            "answer": "Đúng"
          }
        ],
        "level": "B1"
      }
    ],
    "mcq": {
      "title": "Bài 4 · Trắc nghiệm",
      "instruction": "Chọn một đáp án. Kết quả hiện ngay sau mỗi câu.",
      "items": [
        { "text": "Bạn ấy ___ kính để đọc sách.",          "options": ["đeo", "đội", "mặc"],   "answer": "đeo" },
        { "text": "Trước khi ngủ, em ___ áo khoác ra.",    "options": ["đội", "cởi", "thắt"],  "answer": "cởi" },
        { "text": "Anh ấy ___ cà vạt đỏ đi làm.",          "options": ["quàng", "thắt", "đi"], "answer": "thắt" },
        { "text": "Hôm nay lạnh, tôi ___ găng tay.",       "options": ["đi", "đeo", "cởi"],    "answer": ["đi", "đeo"], "note": "“đi găng tay” và “đeo găng tay” đều đúng." },
        { "text": "Mẹ ___ chiếc váy hoa rất đẹp.",         "options": ["mặc", "đội", "quàng"], "answer": "mặc" },
        { "text": "Cô bé ___ mũ len đỏ trong trời tuyết.", "options": ["thắt", "đội", "đi"],   "answer": "đội" }
      ]
    }
  },

  "animation": {
    "parts": [
      {
        "title": "Buổi sáng mùa đông", "titleEn": "A winter morning",
        "scene": "A", "mode": "warmth", "temp": "5°C",
        "startWorn": [],
        "steps": [
          { "do": "none", "vi": "Sáng nay trời rất lạnh, chỉ có 5 độ. Nam run cầm cập.", "en": "It is very cold this morning, only 5°C. Nam is shivering." },
          { "do": "wear", "item": "quanDai", "vi": "Đầu tiên, Nam [[mặc]] quần dài.", "en": "First, Nam puts on long pants." },
          { "do": "wear", "item": "aoKhoac", "vi": "Sau đó, Nam [[mặc]] áo khoác.", "en": "Then he puts on a coat." },
          { "do": "wear", "item": "tat", "vi": "Nam [[đi]] tất cho ấm chân.", "en": "He puts on socks to keep his feet warm." },
          { "do": "wear", "item": "giay", "vi": "Rồi Nam [[đi]] giày.", "en": "Then he puts on his shoes." },
          { "do": "wear", "item": "khan", "vi": "Nam [[quàng]] khăn quanh cổ.", "en": "He wraps a scarf around his neck." },
          { "do": "wear", "item": "mu", "vi": "Nam [[đội]] mũ len.", "en": "He puts on a woolly hat." },
          { "do": "wear", "item": "gangTay", "verb": "đi", "vi": "Tay lạnh quá, Nam [[đi]] găng tay.", "en": "His hands are cold, so he puts on gloves.", "note": "Cũng có thể nói: [[đeo]] găng tay. · You can also say “đeo găng tay”." },
          { "do": "wear", "item": "dongHo", "vi": "Nam [[đeo]] đồng hồ để xem giờ.", "en": "He puts on a watch to check the time." },
          { "do": "wear", "item": "kinh", "vi": "Cuối cùng, Nam [[đeo]] kính.", "en": "Finally, he puts on his glasses." },
          { "do": "none", "vi": "Ấm quá! Nam sẵn sàng đi học rồi.", "en": "So warm! Nam is ready to go to school." }
        ]
      },
      {
        "title": "Buổi trưa nắng nóng", "titleEn": "A hot afternoon",
        "scene": "B", "mode": "cool", "temp": "35°C",
        "startWorn": ["aoKhoac", "quanDai", "khan", "mu", "gangTay", "tat", "giay", "dongHo", "kinh"],
        "steps": [
          { "do": "none", "vi": "Buổi trưa, trời nắng to, 35 độ. Nam nóng quá!", "en": "At noon the sun is strong, 35°C. Nam is so hot!" },
          { "do": "remove", "item": "gangTay", "vi": "Nam [[cởi]] găng tay ra.", "en": "Nam takes off his gloves." },
          { "do": "remove", "item": "mu", "vi": "Nam [[cởi]] mũ len ra.", "en": "He takes off his woolly hat." },
          { "do": "remove", "item": "khan", "vi": "Nam [[cởi]] khăn ra.", "en": "He takes off his scarf." },
          { "do": "remove", "item": "aoKhoac", "vi": "Nam [[cởi]] áo khoác ra.", "en": "He takes off his coat." },
          { "do": "remove", "item": "giay", "vi": "Nam [[cởi]] giày ra.", "en": "He takes off his shoes." },
          { "do": "remove", "item": "tat", "vi": "Nam [[cởi]] tất ra.", "en": "He takes off his socks." },
          { "do": "remove", "item": "quanDai", "vi": "Nam [[cởi]] quần dài ra.", "en": "He takes off his long pants." },
          { "do": "wear", "item": "quanDui", "vi": "Bây giờ, Nam [[mặc]] quần đùi.", "en": "Now Nam puts on shorts." },
          { "do": "wear", "item": "aoCoc", "vi": "Nam [[mặc]] áo cộc.", "en": "He puts on a T-shirt." },
          { "do": "none", "vi": "Nam vẫn [[đeo]] kính và đồng hồ, vì chúng không làm nóng.", "en": "Nam still wears his glasses and watch, because they don't make him hot." },
          { "do": "none", "vi": "Mát quá! Nam đi chơi thôi.", "en": "So cool! Time to go out and play." }
        ]
      },
      {
        "title": "Buổi chiều đi họp", "titleEn": "An afternoon meeting",
        "scene": "B", "mode": "fixed", "temp": "28°C",
        "startWorn": ["quanDai", "aoCoc", "tat", "giay", "dongHo", "kinh"],
        "steps": [
          { "do": "none", "vi": "Buổi chiều, Nam đi họp. Nam [[mặc]] quần dài và [[đi]] giày.", "en": "In the afternoon, Nam goes to a meeting. He wears long pants and shoes." },
          { "do": "wear", "item": "caVat", "vi": "Trước khi họp, Nam [[thắt]] cà vạt.", "en": "Before the meeting, he puts on (ties) a necktie." },
          { "do": "none", "vi": "Trông Nam rất lịch sự!", "en": "Nam looks very smart!" },
          { "do": "remove", "item": "caVat", "vi": "Họp xong, Nam [[cởi]] cà vạt ra.", "en": "After the meeting, he takes off his tie." },
          { "do": "remove", "item": "giay", "vi": "Về đến nhà, Nam [[cởi]] giày ra.", "en": "When he gets home, he takes off his shoes." },
          { "do": "none", "vi": "Hết một ngày rồi. Nam nghỉ ngơi thôi!", "en": "The day is over. Time for Nam to rest!" }
        ]
      }
    ]
  },
  "game": {
    "verbs": ["mặc", "đội", "đi", "đeo", "quàng", "thắt", "cởi"],
    "items": {
      "aoKhoac": { "name": "áo khoác", "en": "coat",        "emoji": "🧥", "verb": "mặc" },
      "quanDai": { "name": "quần dài", "en": "long pants",  "emoji": "👖", "verb": "mặc" },
      "khan":    { "name": "khăn",     "en": "scarf",       "emoji": "🧣", "verb": "quàng" },
      "mu":      { "name": "mũ len",   "en": "woolly hat",  "emoji": "🧢", "verb": "đội" },
      "gangTay": { "name": "găng tay", "en": "gloves",      "emoji": "🧤", "verb": "đi", "alt": ["đeo"] },
      "tat":     { "name": "tất",      "en": "socks",       "emoji": "🧦", "verb": "đi" },
      "giay":    { "name": "giày",     "en": "shoes",       "emoji": "👟", "verb": "đi" },
      "dongHo":  { "name": "đồng hồ",  "en": "watch",       "emoji": "⌚", "verb": "đeo" },
      "kinh":    { "name": "kính",     "en": "glasses",     "emoji": "👓", "verb": "đeo" },
      "quanDui": { "name": "quần đùi", "en": "shorts",      "emoji": "🩳", "verb": "mặc" },
      "aoCoc":   { "name": "áo cộc",   "en": "T-shirt",     "emoji": "👕", "verb": "mặc" },
      "caVat":   { "name": "cà vạt",   "en": "necktie",     "emoji": "👔", "verb": "thắt" }
    },
    "scenes": {
      "A": {
        "title": "Màn A · Mùa đông",
        "meter": "🌡️ Độ ấm",
        "intro": "Tuyết rơi, bạn Nam đang <b>rất lạnh</b> 🥶. Hãy mặc đồ cho Nam đến khi <b>độ ấm đạt 100%</b>.",
        "startWorn": [],
        "items": [
          { "id": "aoKhoac", "points": 20 },
          { "id": "quanDai", "points": 20 },
          { "id": "khan",    "points": 15 },
          { "id": "mu",      "points": 15 },
          { "id": "gangTay", "points": 10 },
          { "id": "tat",     "points": 10 },
          { "id": "giay",    "points": 10 },
          { "id": "dongHo",  "points": 0 },
          { "id": "kinh",    "points": 0 }
        ],
        "winEmoji": "😊",
        "winTitle": "Ấm rồi!",
        "winText": "Bạn đã mặc đủ đồ cho Nam."
      },
      "B": {
        "title": "Màn B · Mùa hè",
        "meter": "🍃 Độ mát",
        "intro": "Nắng gắt mà Nam vẫn mặc đồ mùa đông, <b>nóng quá</b> 🥵! Bước 1: <b>cởi</b> hết đồ ấm. Bước 2: <b>mặc</b> đồ mát.",
        "hint": "💡 <b>Quần đùi</b> và <b>áo cộc</b> là đồ mát cho mùa hè. Áo khoác, khăn, mũ len… là đồ ấm — mùa hè không mặc.",
        "startWorn": ["aoKhoac", "quanDai", "khan", "mu", "gangTay", "tat", "giay"],
        "removeItems": ["aoKhoac", "quanDai", "khan", "mu", "gangTay", "tat", "giay"],
        "wearItems": ["quanDui", "aoCoc"],
        "winEmoji": "😎",
        "winTitle": "Mát rồi!",
        "winText": "Bạn đã cởi hết đồ ấm và mặc quần đùi, áo cộc.",
        "bonus": {
          "question": "Câu hỏi phụ: Tại sao mùa hè không đội mũ len?",
          "options": [
            { "text": "Vì mũ len giữ ấm, trời nóng đội vào sẽ càng nóng hơn.", "correct": true },
            { "text": "Vì mũ len chỉ dùng để đeo, không dùng để đội.", "correct": false },
            { "text": "Vì mùa hè không được đội bất cứ thứ gì.", "correct": false }
          ],
          "explain": "Mũ len là đồ ấm cho mùa đông. Mùa hè nắng, nên <b>đội nón</b> hoặc <b>mũ rộng vành</b> để che nắng."
        }
      }
    }
  }
};
