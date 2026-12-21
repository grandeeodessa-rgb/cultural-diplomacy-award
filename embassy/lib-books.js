// Полиця «Бібліотека альманахів» (розділ #library). Новий альманах — додати рядок у LIB_BOOKS
// (і в масив BOOKS у embassy/biblioteka/index.html). url: null → «Готується до видання».
const LIB_BOOKS=[
  {img:"../assets/icons/badge-cd.png",url:{uk:null,en:null},uk:["Альманах лауреатів","Міжнародна премія","«Культурна дипломатія»"],en:["Almanac of the Laureates","International Award","“Cultural Diplomacy”"]},
  {img:"../assets/icons/star-cd.png",url:{uk:"../order-golden-star/knyha/",en:"../order-golden-star/knyha/en/"},uk:["Альманах кавалерів","Всесвітній орден Золотої Зірки","культурної дипломатії"],en:["Almanac of the Holders","World Order of the Golden Star","of Cultural Diplomacy"]},
  {img:"../assets/icons/star-credo.png",url:{uk:"../order-credo/knyha/",en:"../order-credo/knyha/en/"},uk:["Альманах кавалерів","Всесвітній Орден Золотої Зірки","«Кредо»"],en:["Almanac of the Holders","World Order of the Golden Star","“Credo”"]},
  {img:"../velich-zhinky-ukrainy/medal.jpg",rd:1,url:{uk:"../velich-zhinky-ukrainy/knyha/",en:"../velich-zhinky-ukrainy/knyha/en/"},uk:["Альманах лауреаток","Міжнародна премія","«Велич Жінки України»"],en:["Almanac of the Laureates","International Award","“Greatness of the Woman of Ukraine”"]},
  {img:"../assets/icons/star-velich.png",url:{uk:"../velich-zhinky-ukrainy/orden-knyha/",en:"../velich-zhinky-ukrainy/orden-knyha/en/"},uk:["Альманах кавалерок","Всесвітній орден Зірки","«Велич Жінки України»"],en:["Almanac of the Holders","World Order of the Star","“Greatness of the Woman of Ukraine”"]},
  {img:"../assets/icons/star-muses.png",url:{uk:"../order-nine-muses/knyha/?lang=uk",en:"../order-nine-muses/knyha/en/"},uk:["Альманах ордена","Геральдичний орден","Дев'яти Муз"],en:["Almanac of the Order","Heraldic Order","of the Nine Muses"]},
  {img:"../assets/icons/star-eco.png",url:{uk:"../order-ecoart/knyha/?lang=uk",en:"../order-ecoart/knyha/?lang=en"},uk:["Альманах ордена","Всесвітній орден","EcoArt"],en:["Almanac of the Order","World Order","of EcoArt"]}
];

// Підписи розділу: українська (uk) і решта мов (en)
const LIB_T={uk:{eb:"Літопис честі",h:'<span class="ln">Бібліотека альманахів</span>',p:"Золоті сторінки нашого літопису! У шляхетній оправі сайтів-книг навіки вписано імена лауреатів і кавалерів, чиїм талантом, звитягою та безмежною любов’ю до України пишається світ. Відкрийте книгу — і перед вами оживе величний літопис честі та слави.",cap:"Сайт-книга · гортайте сторінки",soon:"Готується до видання",more:"Відкрити бібліотеку →"},
  en:{eb:"A chronicle of honour",h:'<span class="ln">Library of Almanacs</span>',p:"The golden pages of our chronicle! In the noble binding of book-websites the names of the laureates and holders are inscribed for ever — those whose talent, valour and boundless love for Ukraine the world holds in honour. Open a book, and a majestic chronicle of honour and glory will come alive before you.",cap:"A Book-Website · turn the pages",soon:"In preparation",more:"Open the library →"}};
