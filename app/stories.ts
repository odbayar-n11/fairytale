// All fairytales live here. To add one, copy a block below and change it.
//
// - id:      any unique short name
// - title:   Korean title
// - image:   put the picture in /public/stories/ and write "/stories/<file name>"
//            (or null for a coloured cover with the first letter)
// - content: the Korean story. Use new lines for paragraphs.
// - pages:   (optional) one picture per line of content, shown as a picture book in Унших
// - words:   every word you want to be clickable, written exactly as in the story
//            (punctuation like . , ! ? is ignored), with its Mongolian meaning

export type StoryQuestion = {
  text: string
  choices: string[]
  answer: number
}

export type Story = {
  id: string
  title: string
  image: string | null
  content: string
  pages?: string[]
  questions?: StoryQuestion[]
  words: { word: string; meaning: string }[]
}

export const stories: Story[] = [
  {
    id: "haenim-dalnim",
    title: "해님 달님",
    image: "/stories/haenim-dalnim.webp",
    pages: Array.from({ length: 10 }, (_, i) => `/stories/haenim-dalnim/${String(i + 1).padStart(2, "0")}.png`),
    content: `옛날 옛적에 어머니와 오누이가 행복하게 살았어요.
어느 날 어머니는 떡을 가지고 집으로 돌아오고 있었어요.
산속에서 호랑이가 나타나 어머니를 잡아먹었어요.
호랑이는 어머니의 옷을 입고 오누이의 집으로 갔어요.
호랑이를 알아본 오누이는 나무 위로 도망쳤어요.
호랑이가 나무를 올라오자 오누이는 하늘에 기도했어요.
그러자 하늘에서 튼튼한 동아줄이 내려왔어요.
오누이는 동아줄을 타고 하늘로 올라갔어요.
호랑이는 썩은 동아줄을 타다가 땅으로 떨어졌어요.
오빠는 달이 되고 여동생은 해가 되었어요.`,
    questions: [
      {
  text: "어머니는 집으로 돌아올 때 무엇을 가지고 있었나요?",
  choices: ["떡", "신발", "도끼", "호박씨"],
  answer: 0,
},
{
  text: "호랑이는 오누이의 집에 갈 때 누구의 옷을 입었나요?",
  choices: ["오빠의 옷", "어머니의 옷", "여동생의 옷", "새 옷"],
  answer: 1,
},
{
  text: "오누이는 호랑이를 피해 어디로 도망쳤나요?",
  choices: ["마을", "집 안", "나무 위", "연못"],
  answer: 2,
},
{
  text: "하늘에서 무엇이 내려왔나요?",
  choices: ["튼튼한 동아줄", "사다리", "나뭇가지", "다리"],
  answer: 0,
},
{
  text: "이야기 끝에 여동생은 무엇이 되었나요?",
  choices: ["달", "별", "해", "구름"],
  answer: 2,
},
    ],
    words: [
      { word: "옛날", meaning: "эрт урьд" },
      { word: "옛적에", meaning: "эрт цагт" },
      { word: "어머니와", meaning: "ээж болон" },
      { word: "오누이가", meaning: "ах дүү хоёр (нь)" },
      { word: "행복하게", meaning: "аз жаргалтай" },
      { word: "살았어요", meaning: "амьдарч байсан" },
      { word: "어느", meaning: "нэгэн" },
      { word: "날", meaning: "өдөр" },
      { word: "어머니는", meaning: "ээж нь" },
      { word: "떡을", meaning: "тток (будааны боов)-ыг" },
      { word: "가지고", meaning: "авч, барьж" },
      { word: "집으로", meaning: "гэр лүү" },
      { word: "돌아오고", meaning: "буцаж ирж" },
      { word: "있었어요", meaning: "байсан" },
      { word: "산속에서", meaning: "уулын дотор, уулан дунд" },
      { word: "호랑이가", meaning: "бар (нь)" },
      { word: "나타나", meaning: "гарч ирээд" },
      { word: "어머니를", meaning: "ээжийг" },
      { word: "잡아먹었어요", meaning: "барьж идсэн" },
      { word: "호랑이는", meaning: "бар бол" },
      { word: "어머니의", meaning: "ээжийн" },
      { word: "옷을", meaning: "хувцсыг" },
      { word: "입고", meaning: "өмсөөд" },
      { word: "오누이의", meaning: "ах дүү хоёрын" },
      { word: "갔어요", meaning: "явсан" },
      { word: "호랑이를", meaning: "барыг" },
      { word: "알아본", meaning: "таньсан" },
      { word: "오누이는", meaning: "ах дүү хоёр бол" },
      { word: "나무", meaning: "мод" },
      { word: "위로", meaning: "дээш, дээр рүү" },
      { word: "도망쳤어요", meaning: "зугтсан" },
      { word: "나무를", meaning: "модыг" },
      { word: "올라오자", meaning: "авирч ирэхэд" },
      { word: "하늘에", meaning: "тэнгэрт" },
      { word: "기도했어요", meaning: "залбирсан" },
      { word: "그러자", meaning: "тэгтэл" },
      { word: "하늘에서", meaning: "тэнгэрээс" },
      { word: "튼튼한", meaning: "бат бөх" },
      { word: "동아줄이", meaning: "бүдүүн олс (нь)" },
      { word: "내려왔어요", meaning: "бууж ирсэн" },
      { word: "동아줄을", meaning: "бүдүүн олсыг" },
      { word: "타고", meaning: "барьж авирч" },
      { word: "하늘로", meaning: "тэнгэр рүү" },
      { word: "올라갔어요", meaning: "дээш гарсан" },
      { word: "썩은", meaning: "ялзарсан" },
      { word: "타다가", meaning: "авирч байгаад" },
      { word: "땅으로", meaning: "газар луу" },
      { word: "떨어졌어요", meaning: "унасан" },
      { word: "오빠는", meaning: "ах нь" },
      { word: "달이", meaning: "сар" },
      { word: "되고", meaning: "болж" },
      { word: "여동생은", meaning: "эмэгтэй дүү нь" },
      { word: "해가", meaning: "нар" },
      { word: "되었어요", meaning: "болсон" },
    ],
  },
  {
    id: "heungbu-nolbu",
    title: "흥부와 놀부",
    image: "/stories/heungbu-nolbu.webp",
    pages: Array.from({ length: 10 }, (_, i) => `/stories/heungbu-nolbu/${String(i + 1).padStart(2, "0")}.png`),
    content: `옛날에 흥부와 놀부라는 형제가 살았어요.
형 놀부는 욕심이 많았지만 동생 흥부는 착했어요.
어느 날 흥부는 다리를 다친 제비를 발견했어요.
흥부는 제비의 다리를 정성껏 치료해 주었어요.
이듬해 봄에 제비는 흥부에게 박씨를 가져다주었어요.
흥부가 박씨를 심자 커다란 박이 열렸어요.
박을 잘라 보니 금은보화가 가득 들어 있었어요.
욕심 많은 놀부는 일부러 제비의 다리를 부러뜨리고 치료했어요.
하지만 놀부의 박에서는 도깨비들이 튀어나왔어요.
놀부는 잘못을 뉘우치고 흥부와 사이좋게 살았어요.`,

questions: [
  {
    text: "흥부는 다친 어떤 동물을 발견했나요?",
    choices: ["제비", "호랑이", "두꺼비", "소"],
    answer: 0,
  },
  {
    text: "흥부는 제비의 어디를 치료해 주었나요?",
    choices: ["다리", "날개", "꼬리", "부리"],
    answer: 0,
  },
  {
    text: "제비는 다음 해에 흥부에게 무엇을 가져다주었나요?",
    choices: ["금도끼", "꽃신", "박씨", "동아줄"],
    answer: 2,
  },
  {
    text: "흥부의 박을 자르자 무엇이 들어 있었나요?",
    choices: ["도깨비", "금은보화", "떡", "꽃"],
    answer: 1,
  },
  {
    text: "놀부의 박에서는 무엇이 튀어나왔나요?",
    choices: ["제비", "산신령", "도깨비들", "호랑이"],
    answer: 2,
  },
],

    words: [
      { word: "옛날에", meaning: "эрт урьдын цагт" },
      { word: "흥부와", meaning: "Хөнбү болон" },
      { word: "놀부라는", meaning: "Нолбү гэдэг" },
      { word: "형제가", meaning: "ах дүү (нь)" },
      { word: "살았어요", meaning: "амьдарч байсан" },
      { word: "형", meaning: "ах" },
      { word: "놀부는", meaning: "Нолбү бол" },
      { word: "욕심이", meaning: "шунал (нь)" },
      { word: "많았지만", meaning: "их байсан ч" },
      { word: "동생", meaning: "дүү" },
      { word: "흥부는", meaning: "Хөнбү бол" },
      { word: "착했어요", meaning: "сайхан сэтгэлтэй байсан" },
      { word: "어느", meaning: "нэгэн" },
      { word: "날", meaning: "өдөр" },
      { word: "다리를", meaning: "хөлийг" },
      { word: "다친", meaning: "гэмтсэн" },
      { word: "제비를", meaning: "хараацайг" },
      { word: "발견했어요", meaning: "олж харсан" },
      { word: "제비의", meaning: "хараацайн" },
      { word: "정성껏", meaning: "чин сэтгэлээсээ" },
      { word: "치료해", meaning: "эмчилж" },
      { word: "주었어요", meaning: "өгсөн" },
      { word: "이듬해", meaning: "дараа жил" },
      { word: "봄에", meaning: "хавар" },
      { word: "제비는", meaning: "хараацай бол" },
      { word: "흥부에게", meaning: "Хөнбүд" },
      { word: "박씨를", meaning: "хулуны үрийг" },
      { word: "가져다주었어요", meaning: "авчирч өгсөн" },
      { word: "흥부가", meaning: "Хөнбү (нь)" },
      { word: "심자", meaning: "тарихад" },
      { word: "커다란", meaning: "асар том" },
      { word: "박이", meaning: "хулуу (нь)" },
      { word: "열렸어요", meaning: "ургасан" },
      { word: "박을", meaning: "хулууг" },
      { word: "잘라", meaning: "хувааж, зүсэж" },
      { word: "보니", meaning: "үзэхэд" },
      { word: "금은보화가", meaning: "алт мөнгө, эрдэнэс (нь)" },
      { word: "가득", meaning: "дүүрэн" },
      { word: "들어", meaning: "орж" },
      { word: "있었어요", meaning: "байсан" },
      { word: "욕심", meaning: "шунал" },
      { word: "많은", meaning: "их" },
      { word: "일부러", meaning: "санаатайгаар" },
      { word: "부러뜨리고", meaning: "хугалаад" },
      { word: "치료했어요", meaning: "эмчилсэн" },
      { word: "하지만", meaning: "гэвч" },
      { word: "놀부의", meaning: "Нолбүгийн" },
      { word: "박에서는", meaning: "хулуунаас бол" },
      { word: "도깨비들이", meaning: "чөтгөрүүд (нь)" },
      { word: "튀어나왔어요", meaning: "үсрэн гарч ирсэн" },
      { word: "잘못을", meaning: "буруугаа" },
      { word: "뉘우치고", meaning: "гэмшээд" },
      { word: "사이좋게", meaning: "эв найртай" },
    ],
  },
  {
    id: "kongjwi-patjwi",
    title: "콩쥐와 팥쥐",
    image: "/stories/kongjwi-patjwi.webp",
    pages: Array.from({ length: 10 }, (_, i) => `/stories/kongjwi-patjwi/${String(i + 1).padStart(2, "0")}.png`),
    content: `옛날에 콩쥐라는 마음씨 착한 소녀가 살았어요.
콩쥐의 어머니가 돌아가시자 아버지는 새어머니를 맞이했어요.
새어머니와 팥쥐는 콩쥐에게 매일 힘든 일을 시켰어요.
어느 날 마을에서 큰 잔치가 열렸어요.
새어머니는 콩쥐에게 밑 빠진 독에 물을 채우라고 했어요.
콩쥐가 울고 있을 때 두꺼비가 나타나 구멍을 막아 주었어요.
선녀는 콩쥐에게 아름다운 옷과 꽃신을 주었어요.
콩쥐는 잔치에 가는 길에 꽃신 한 짝을 잃어버렸어요.
원님은 꽃신의 주인을 찾아 콩쥐를 만났어요.
콩쥐는 원님과 결혼하여 행복하게 살았어요.`,

questions: [
  {
    text: "콩쥐에게 매일 힘든 일을 시킨 사람들은 누구인가요?",
    choices: ["흥부와 놀부", "새어머니와 팥쥐", "어머니와 오누이", "원님과 선녀"],
    answer: 1,
  },
  {
    text: "새어머니는 콩쥐에게 무엇을 하라고 했나요?",
    choices: ["밑 빠진 독에 물 채우기", "나무하기", "박씨 심기", "떡 만들기"],
    answer: 0,
  },
  {
    text: "독의 구멍을 막아 준 동물은 무엇인가요?",
    choices: ["제비", "두꺼비", "호랑이", "소"],
    answer: 1,
  },
  {
    text: "선녀는 콩쥐에게 무엇을 주었나요?",
    choices: ["도끼와 동아줄", "떡과 박씨", "아름다운 옷과 꽃신", "금은보화"],
    answer: 2,
  },
  {
    text: "원님은 누구를 찾아 콩쥐를 만났나요?",
    choices: ["꽃신의 주인", "제비의 주인", "도끼의 주인", "박씨의 주인"],
    answer: 0,
  },
],

    words: [
      { word: "옛날에", meaning: "эрт урьдын цагт" },
      { word: "콩쥐라는", meaning: "Кунжүй гэдэг" },
      { word: "마음씨", meaning: "сэтгэл" },
      { word: "착한", meaning: "сайхан сэтгэлтэй" },
      { word: "소녀가", meaning: "охин (нь)" },
      { word: "살았어요", meaning: "амьдарч байсан" },
      { word: "콩쥐의", meaning: "Кунжүйн" },
      { word: "어머니가", meaning: "ээж (нь)" },
      { word: "돌아가시자", meaning: "нас барахад" },
      { word: "아버지는", meaning: "аав нь" },
      { word: "새어머니를", meaning: "хойд эхийг" },
      { word: "맞이했어요", meaning: "авсан (гэрлэсэн)" },
      { word: "새어머니와", meaning: "хойд эх болон" },
      { word: "팥쥐는", meaning: "Патжүй бол" },
      { word: "콩쥐에게", meaning: "Кунжүйд" },
      { word: "매일", meaning: "өдөр бүр" },
      { word: "힘든", meaning: "хэцүү" },
      { word: "일을", meaning: "ажлыг" },
      { word: "시켰어요", meaning: "хийлгэсэн" },
      { word: "어느", meaning: "нэгэн" },
      { word: "날", meaning: "өдөр" },
      { word: "마을에서", meaning: "тосгонд" },
      { word: "큰", meaning: "том" },
      { word: "잔치가", meaning: "найр (нь)" },
      { word: "열렸어요", meaning: "болсон, зохиогдсон" },
      { word: "새어머니는", meaning: "хойд эх нь" },
      { word: "밑", meaning: "ёроол" },
      { word: "빠진", meaning: "цоорсон" },
      { word: "독에", meaning: "ваарт" },
      { word: "물을", meaning: "усыг" },
      { word: "채우라고", meaning: "дүүргэ гэж" },
      { word: "했어요", meaning: "хэлсэн" },
      { word: "콩쥐가", meaning: "Кунжүй (нь)" },
      { word: "울고", meaning: "уйлж" },
      { word: "있을", meaning: "байх" },
      { word: "때", meaning: "үед" },
      { word: "두꺼비가", meaning: "бах (нь)" },
      { word: "나타나", meaning: "гарч ирээд" },
      { word: "구멍을", meaning: "нүхийг" },
      { word: "막아", meaning: "бөглөж" },
      { word: "주었어요", meaning: "өгсөн" },
      { word: "선녀는", meaning: "дагина нь" },
      { word: "아름다운", meaning: "үзэсгэлэнтэй" },
      { word: "옷과", meaning: "хувцас болон" },
      { word: "꽃신을", meaning: "цэцэгтэй гутлыг" },
      { word: "콩쥐는", meaning: "Кунжүй бол" },
      { word: "잔치에", meaning: "найранд" },
      { word: "가는", meaning: "явах" },
      { word: "길에", meaning: "замдаа" },
      { word: "꽃신", meaning: "цэцэгтэй гутал" },
      { word: "한", meaning: "нэг" },
      { word: "짝을", meaning: "хос (гутлын нэгийг)" },
      { word: "잃어버렸어요", meaning: "гээсэн" },
      { word: "원님은", meaning: "засаг дарга нь" },
      { word: "꽃신의", meaning: "цэцэгтэй гутлын" },
      { word: "주인을", meaning: "эзнийг" },
      { word: "찾아", meaning: "хайж" },
      { word: "콩쥐를", meaning: "Кунжүйг" },
      { word: "만났어요", meaning: "уулзсан" },
      { word: "원님과", meaning: "засаг даргатай" },
      { word: "결혼하여", meaning: "гэрлээд" },
      { word: "행복하게", meaning: "аз жаргалтай" },
    ],
  },
  {
    id: "geumdokki-eundokki",
    title: "금도끼 은도끼",
    image: "/stories/geumdokki-eundokki.webp",
    pages: Array.from({ length: 10 }, (_, i) => `/stories/geumdokki-eundokki/${String(i + 1).padStart(2, "0")}.png`),
    content: `옛날에 가난하지만 정직한 나무꾼이 살았어요.
어느 날 나무꾼은 연못 근처에서 나무를 하고 있었어요.
나무꾼은 실수로 도끼를 연못에 빠뜨렸어요.
나무꾼이 울고 있을 때 산신령이 나타났어요.
산신령은 금도끼를 보여 주며 나무꾼의 것인지 물었어요.
나무꾼은 자신의 도끼가 아니라고 대답했어요.
산신령이 은도끼를 보여 주자 나무꾼은 또 아니라고 했어요.
산신령이 쇠도끼를 보여 주자 나무꾼은 기뻐하며 자신의 것이라고 했어요.
산신령은 나무꾼의 정직한 마음에 감동했어요.
산신령은 나무꾼에게 세 개의 도끼를 모두 선물로 주었어요.`,

questions: [
  {
    text: "나무꾼은 도끼를 어디에 빠뜨렸나요?",
    choices: ["강", "우물", "연못", "산"],
    answer: 2,
  },
  {
    text: "나무꾼 앞에 나타난 사람은 누구인가요?",
    choices: ["선녀", "산신령", "원님", "도깨비"],
    answer: 1,
  },
  {
    text: "산신령이 처음 보여 준 도끼는 무엇인가요?",
    choices: ["쇠도끼", "금도끼", "은도끼", "나무도끼"],
    answer: 1,
  },
  {
    text: "나무꾼의 진짜 도끼는 무엇이었나요?",
    choices: ["금도끼", "은도끼", "나무도끼", "쇠도끼"],
    answer: 3,
  },
  {
    text: "산신령은 정직한 나무꾼에게 무엇을 주었나요?",
    choices: ["세 개의 도끼 모두", "금도끼만", "은도끼만", "돈"],
    answer: 0,
  },
],

    words: [
      { word: "옛날에", meaning: "эрт урьдын цагт" },
      { word: "가난하지만", meaning: "ядуу боловч" },
      { word: "정직한", meaning: "шударга" },
      { word: "나무꾼이", meaning: "модчин (нь)" },
      { word: "살았어요", meaning: "амьдарч байсан" },
      { word: "어느", meaning: "нэгэн" },
      { word: "날", meaning: "өдөр" },
      { word: "나무꾼은", meaning: "модчин бол" },
      { word: "연못", meaning: "цөөрөм" },
      { word: "근처에서", meaning: "ойролцоо" },
      { word: "나무를", meaning: "модыг" },
      { word: "하고", meaning: "хийж (мод бэлтгэж)" },
      { word: "있었어요", meaning: "байсан" },
      { word: "실수로", meaning: "санамсаргүй, алдаагаар" },
      { word: "도끼를", meaning: "сүхийг" },
      { word: "연못에", meaning: "цөөрөмд" },
      { word: "빠뜨렸어요", meaning: "унагасан" },
      { word: "울고", meaning: "уйлж" },
      { word: "있을", meaning: "байх" },
      { word: "때", meaning: "үед" },
      { word: "산신령이", meaning: "уулын савдаг (нь)" },
      { word: "나타났어요", meaning: "гарч ирсэн" },
      { word: "산신령은", meaning: "уулын савдаг бол" },
      { word: "금도끼를", meaning: "алтан сүхийг" },
      { word: "보여", meaning: "үзүүлж" },
      { word: "주며", meaning: "өгөнгөө" },
      { word: "나무꾼의", meaning: "модчны" },
      { word: "것인지", meaning: "юм уу гэдгийг" },
      { word: "물었어요", meaning: "асуусан" },
      { word: "자신의", meaning: "өөрийн" },
      { word: "도끼가", meaning: "сүх (нь)" },
      { word: "아니라고", meaning: "биш гэж" },
      { word: "대답했어요", meaning: "хариулсан" },
      { word: "은도끼를", meaning: "мөнгөн сүхийг" },
      { word: "주자", meaning: "өгөхөд" },
      { word: "또", meaning: "дахиад" },
      { word: "했어요", meaning: "хэлсэн" },
      { word: "쇠도끼를", meaning: "төмөр сүхийг" },
      { word: "기뻐하며", meaning: "баярлан" },
      { word: "것이라고", meaning: "юм гэж" },
      { word: "마음에", meaning: "сэтгэлд" },
      { word: "감동했어요", meaning: "сэтгэл хөдөлсөн" },
      { word: "나무꾼에게", meaning: "модчинд" },
      { word: "세", meaning: "гурван" },
      { word: "개의", meaning: "ширхэг" },
      { word: "모두", meaning: "бүгдийг" },
      { word: "선물로", meaning: "бэлэг болгон" },
      { word: "주었어요", meaning: "өгсөн" },
    ],
  },
  {
    id: "horangi-gotgam",
    title: "호랑이와 곶감",
    image: "/stories/horangi-gotgam.webp",
    pages: Array.from({ length: 10 }, (_, i) => `/stories/horangi-gotgam/${String(i + 1).padStart(2, "0")}.png`),
    content: `옛날에 깊은 산속에 무서운 호랑이가 살았어요.
어느 날 밤 배고픈 호랑이는 마을로 내려왔어요.
한 집에서 아기가 큰 소리로 울고 있었어요.
어머니가 호랑이가 온다고 말해도 아기는 계속 울었어요.
그런데 어머니가 곶감을 주자 아기는 울음을 뚝 그쳤어요.
호랑이는 곶감이 자기보다 더 무서운 존재라고 생각했어요.
그때 소를 훔치러 온 도둑이 호랑이를 소로 착각했어요.
도둑은 어둠 속에서 호랑이의 등에 올라탔어요.
호랑이는 곶감이 자기 등에 올라탔다고 생각하고 깜짝 놀랐어요.
겁에 질린 호랑이는 산속으로 달아났어요.`,

questions: [
  {
    text: "호랑이는 왜 마을로 내려왔나요?",
    choices: ["배고파서", "잔치에 가려고", "도끼를 찾으려고", "잠을 자려고"],
    answer: 0,
  },
  {
    text: "어머니가 아기에게 무엇을 주자 울음을 그쳤나요?",
    choices: ["떡", "곶감", "꽃신", "박씨"],
    answer: 1,
  },
  {
    text: "도둑은 무엇을 훔치러 왔나요?",
    choices: ["박", "도끼", "꽃신", "소"],
    answer: 3,
  },
  {
    text: "도둑은 호랑이를 무엇으로 착각했나요?",
    choices: ["말", "소", "양", "개"],
    answer: 1,
  },
  {
    text: "겁에 질린 호랑이는 어디로 달아났나요?",
    choices: ["마을", "연못", "산속", "집 안"],
    answer: 2,
  },
],

    words: [
      { word: "옛날에", meaning: "эрт урьдын цагт" },
      { word: "깊은", meaning: "гүн" },
      { word: "산속에", meaning: "уулын гүнд" },
      { word: "무서운", meaning: "аймшигтай" },
      { word: "호랑이가", meaning: "бар (нь)" },
      { word: "살았어요", meaning: "амьдарч байсан" },
      { word: "어느", meaning: "нэгэн" },
      { word: "날", meaning: "өдөр" },
      { word: "밤", meaning: "шөнө" },
      { word: "배고픈", meaning: "өлсгөлөн" },
      { word: "호랑이는", meaning: "бар бол" },
      { word: "마을로", meaning: "тосгон руу" },
      { word: "내려왔어요", meaning: "бууж ирсэн" },
      { word: "한", meaning: "нэгэн" },
      { word: "집에서", meaning: "гэрт" },
      { word: "아기가", meaning: "нялх хүүхэд (нь)" },
      { word: "큰", meaning: "чанга, том" },
      { word: "소리로", meaning: "дуугаар" },
      { word: "울고", meaning: "уйлж" },
      { word: "있었어요", meaning: "байсан" },
      { word: "어머니가", meaning: "ээж (нь)" },
      { word: "온다고", meaning: "ирж байна гэж" },
      { word: "말해도", meaning: "хэлсэн ч" },
      { word: "아기는", meaning: "нялх хүүхэд бол" },
      { word: "계속", meaning: "үргэлжлүүлэн" },
      { word: "울었어요", meaning: "уйлсан" },
      { word: "그런데", meaning: "гэтэл" },
      { word: "곶감을", meaning: "хатаасан илжгэн чихийг" },
      { word: "주자", meaning: "өгөхөд" },
      { word: "울음을", meaning: "уйлахаа" },
      { word: "뚝", meaning: "тас, гэнэт" },
      { word: "그쳤어요", meaning: "больсон" },
      { word: "곶감이", meaning: "хатаасан илжгэн чих" },
      { word: "자기보다", meaning: "өөрөөсөө" },
      { word: "더", meaning: "илүү" },
      { word: "존재라고", meaning: "оршихуй (амьтан) гэж" },
      { word: "생각했어요", meaning: "бодсон" },
      { word: "그때", meaning: "тэр үед" },
      { word: "소를", meaning: "үхрийг" },
      { word: "훔치러", meaning: "хулгайлахаар" },
      { word: "온", meaning: "ирсэн" },
      { word: "도둑이", meaning: "хулгайч (нь)" },
      { word: "호랑이를", meaning: "барыг" },
      { word: "소로", meaning: "үхэр гэж" },
      { word: "착각했어요", meaning: "андуурсан" },
      { word: "도둑은", meaning: "хулгайч бол" },
      { word: "어둠", meaning: "харанхуй" },
      { word: "속에서", meaning: "дотор" },
      { word: "호랑이의", meaning: "барын" },
      { word: "등에", meaning: "нуруунд" },
      { word: "올라탔어요", meaning: "мордсон" },
      { word: "자기", meaning: "өөрийн" },
      { word: "올라탔다고", meaning: "мордсон гэж" },
      { word: "생각하고", meaning: "бодоод" },
      { word: "깜짝", meaning: "цочин" },
      { word: "놀랐어요", meaning: "гайхсан, айсан" },
      { word: "겁에", meaning: "айдаст" },
      { word: "질린", meaning: "автсан" },
      { word: "산속으로", meaning: "уул руу" },
      { word: "달아났어요", meaning: "зугтсан" },
    ],
  },
]
