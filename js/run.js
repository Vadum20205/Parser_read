//var debug = true;
REQUEST_URL = 'http://127.0.0.1:8000/';

var test = '';
var sleeptime = 0;

function sleep(ms) {
ms += new Date().getTime();
while (new Date() < ms){}
}


function SearchInQuery(rows){
  $.each(rows, function(){
    if ($(this).find('td:eq(4)').html())
      var $v = $(this).find('td:eq(4)').html().trim();
      if ($v == '&nbsp;') {
        $('#free-companies tbody').append(this);
      }
  });
}

function loadHTML(sUrl)
{
    var request=null;
    //створюємо обєкт для запиту
    try {
        request=new XMLHttpRequest();
    } catch (e){}
    //надсилаємо запит
    request.open('GET', sUrl, false);
    request.send(null);

    var temp = request.responseText;
    var el = document.createElement('div');
    el.innerHTML = temp;
    //повертаємо відповідь
    return el;
}
//Функція ініціалізації.
function CreateButtonFannovels(){
  console.log("CreateButtonFannovels");
  var $div = $('a.nextchap');
  var button2 = "<input type='button' id='myreadbtn' class='button-55' value='<        Копіюєм і читаєм        >' onclick='parceClass(\"chapter-content\")'/>";

  var button = "<button type='button' id='myreadbtn' class='button-btm'  onclick='parceClass(\"chapter-content\")'>"
  +"<img src='"+chrome.runtime.getURL('btn_cat.png')+"'> </button>";

  $(button).insertAfter($div);
}


function CreateButtonFiction(data, num=0, queryserch = false){
  console.log("CreateButtonFiction");
  var $div = $('body');
  var button2 = "<input type='button' id='myreadbtn' class='button-55 button-btm' value='<        Копіюєм і читаєм        >' onclick='parceClass(\""+data+"\", false, "+num+", "+queryserch+")'/>";
  
  var button = "<button type='button' id='myreadbtn' class='button-btm'  onclick='parceClass(\""+data+"\", false, "+num+", "+queryserch+")'>"
  +"<img src='"+chrome.runtime.getURL('btn_cat.png')+"'> </button>";
  $(button).insertAfter($div);
}

function CreateButtonFanfiction(){
  console.log("CreateButtonFanfiction");
  var $div = $('#review');
  var button2 = "<input type='button' id='myreadbtn' class='button-55 button-btm' value='<        Копіюєм і читаєм        >' onclick='parceClass(\"storytextp\")'/>";
  
  var button = "<button type='button' id='myreadbtn' class='button-btm'  onclick='parceClass(\"storytextp\")'>"
  +"<img src='"+chrome.runtime.getURL('btn_cat.png')+"'> </button>";
  $(button).insertAfter($div);
}


function CreateButtonId(data){
  var $div = $('body');
  var button2 = "<input type='button' id='myreadbtn' class='button-55 button-btm' value='<        Копіюєм і читаєм        >' onclick='parceClass(\""+data+"\",true)'/>";
 
  var button = "<button type='button' id='myreadbtn' class='button-btm'  onclick='parceClass(\""+data+"\",true)'>"
  +"<img src='"+chrome.runtime.getURL('btn_cat.png')+"'> </button>";
  $(button).insertAfter($div);
}


function parceClass(div, getid=false, num=0, queryserch = false) {
  //$('#myreadbtn').prop("disabled", true);
  console.log('parce',div,'is_id',getid);

  var str ="";
  if (getid) {
    const element = document.getElementById(div);
    if (element) {
      str = element.innerText;
    }
  } 
  else if (queryserch) {
    const elements = document.querySelectorAll(div);
    if (elements.length > 0) {
        str = elements[num].innerText;
    }
  }
  else {
    const elements = document.getElementsByClassName(div);
    console.log('elements',elements.length,elements);
    if (elements.length > 0) {
        str = elements[num].innerText;
    }
  }

var numtry =0;
var prev;
do {
    prev = str;
    str = transliterateToCyrillic(str);
    str = replaceSTR(str);
    numtry++;
} while (prev !== str);
console.log('num try',numtry)
  

  const el = document.createElement('textarea');
    el.value = str;
    el.setAttribute('readonly', '');
    el.style.position = 'absolute';
    el.style.left = '-9999px';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    $('#myreadbtn').css("background-color","#faf6e1");
    setTimeout(() => { 
      $('#myreadbtn').css("background-color","#f4e38bf4");
      $('#myreadbtn').css("padding","15px");
      $('#myreadbtn').prop("disabled", false);      
    }, 1500);

}

function replaceSTR(str) {
    return str//.toLowerCase()    
  .replace(/</ig, ' ')
  .replace(/([a-zа-яёіїєґ'\s].*?[\.,\?\n])(\1)+/ig, '$1')
  .replace(/[^a-zA-Zа-яА-Я0-9ЬьЮюЯяЇїІіЄєҐґ\.\,\-\=\+\’\?\!\'\>\<\/\\\: \n\r]/ig, ' ')
  .replace(/hhh|aaa|ааа|пожалуйста, поддержите меня в|https?\s?:\s?\/\/.*|\*\*|##/ig, '')
  .replace(/чтобы найти последнюю главу|``|× ×|-|…|конец этой главы|~~|эта глава завершена/ig, ' ')
  .replace(/　|﻿|span\>|\.|\,/g, ' ').replace(/аа|aa/ig, 'а').replace(/рр|pp/ig, 'р').replace(/уу|yy/ig, 'у')
  .replace(/оо|oo/ig, 'о').replace(/мм/ig, 'м').replace(/КсКс/ig,'кс').replace(/xx|хх/ig,'х')
  .replace(/Якщо ви виявите будь які помилки  непрацюючі посилання  нестандартний вміст тощо   повідомте нам  щоб ми могли виправити це якомога швидше/ig,'') 
  .replace(/кінець цієї глави/ig,'').replace(/Запам’ятайте доменне ім’я за мить/ig,'').replace(/Додайте веб сайт до закладок і продовжуйте читати наступного разу/ig,'')
  .replace(/Друзі книжники  я автор  який жив|Нещодавно багато читачів повідомляли  що не можуть знайти вхід до читання/ig,'')
  .replace(/Тепер я рекомендую безкоштовний додаток для романів  який підтримує завантаження романів  прослуховування книг  нульову рекламу та кілька режимів читання/ig,'')
  .replace(/Він може знайти майже все в Інтернеті|Щоб дізнатися більше  будь ласка  витратьте півхвилини  слідкуйте за офіційним обліковим записом|ВеЦхат/ig,'')
  .replace(/Пошук книг  у верхньому правому куті ВеЦхат та натисніть|Обліковий запис \> Додати друга \> Виберіть  Офіційний обліковий запис  \> Ентер/ig,'')
  .replace(/Знайдіть та додайте офіційний обліковий запис  а потім дотримуйтесь підказок  Але  друзі книжники  будь ласка  зверніть увагу/ig,'')
  .replace(/кінець цієї глави|Доступ до розширених розділів на моєму|П треон:  емаил протецтед|МПХФицс|Номер замовлення/ig,'')
  .replace(/ввв реадвн цом|Ласкаво просимо читачів книги  найновіші  найшвидші  найгарячіші серійні роботи доступні на|Будь ласка  читайте для мобільних користувачів/ig,'')
  .replace(/Ласкаво просимо до читання книг  останні  найшвидші  найпопулярніші серійні роботи вже тут|Користувачі мобільних пристроїв|будь ласка  прочитайте|будь ласка  переходьте до читання/ig,'')
  .replace(/Будь ласка  прочитайте це|Мобільні користувачі|Ласкаво просимо до читачів книг|останні  найшвидші та найпопулярніші серійні твори вже тут/ig,'')
  .replace(/Ласкаво просимо  читачі книг|найновіші  найшвидші та найпопулярніші серійні твори вже тут|Ласкаво просимо До читання книг/ig,'')
  .replace(/Найшвидші та найпопулярніші серіали знаходяться на|Ласкаво просимо читачів книги|найновіші  найшвидші  найпопулярніші|Усі серійні твори знаходяться на/ig,'')
  .replace(/найновіші  найшвидші та найпотужніші серійні твори|про Вогняну вже є на|Користувачам мобільних пристроїв|найновіші  найшвидші  найгарячіші|серійні твори доступні на/ig,'')
  .replace(/будь ласка  читайте|найновіші  найшвидші та найпопулярніші серійні твори вже на|мобільним користувачам/ig,'')
  .replace(/Ласкаво просимо  більшість книголюбів приходять читати|найновіші  найшвидші та найпопулярніші серіали є на|будь ласка  заходьте читати/ig,'')
  .replace(/тут є найновіші  найшвидші та найпопулярніші серійні твори|Ласкаво просимо до читання|найновіші  найшвидші та найпопулярніші серійні роботи знаходяться на/ig,'')
  .replace(/найновіші  найшвидші та найпопулярніші|серійні твори знаходяться на|серійні твори вже є на|серійні роботи вже на|серійні роботи доступні на/ig,'')
  .replace(/Цю історію було незаконно взято|якщо ви знайдете її на |Амазон  повідомте про порушення/ig,'')
  .replace(/Несанкціоноване використання контенту|якщо ви виявите цей наратив на|Ця книга розміщена на іншій платформі|Прочитайте офіційну версію та підтримайте роботу автора/ig,'')
  .replace(/Підтримайте автора  знайшовши оригінальне видання цього роману|Ця історія взята з НовелБин|Переконайтеся  що автор отримує належну підтримку  прочитавши її там/ig,'')
  .replace(/Цю історію автор опублікував в іншому місці|Допоможіть йому  прочитавши автентичну версію/ig,'')
  .replace(/Можливо  ви читаєте крадений контент|Перейдіть на оригінальний сайт  щоб дізнатися справжню історію/ig,'')
  .replace(/Цей текст було взято без дозволу|ви побачите його на Амазон  повідомте про інцидент/ig,'')
  .replace(/Підтримуйте креативних письменників|читаючи їхні історії на НовелБин  а не вкрадені версії/ig,'')
  .replace(/Попередження про крадіжку контенту|цей контент належить НовелБин|Повідомте про будь які випадки/ig,'')
  .replace(/Випадок крадіжки:|ця історія не має права бути розміщена на Амазон|якщо ви її помітили  повідомте про порушення/ig,'')
  .replace(/Вкрадена з її законного місця|ця розповідь не призначена для розміщення на Амазон|повідомляйте про будь які спостереження/ig,'')
  .replace(/Ця історія взята з іншого вебсайту|Переконайтеся  що автор отримає належну підтримку  прочитавши її там|Вкрадена історія  будь ласка  повідомте/ig,'')
  .replace(/Якщо ви помітили цю історію на Амазон  знайте  що її вкрали  Повідомте про порушення/ig,'')
  .replace(/Несанкціоноване використання:|ця розповідь розміщена на Амазон без згоди автора|Повідомте про будь які спостереження/ig,'')
  .replace(/Якщо ви знайдете цей текст на Амазон  майте на увазі  що його було вкрадено|Будь ласка  повідомте про порушення/ig,'')
  .replace(/Знайдіть цей та інші чудові романи на платформі|яку вибрав автор|Підтримайте авторів оригінальних творів/ig,'')
  .replace(/Якщо ви знайдете цю історію на Амазон|майте на увазі  що її було вкрадено|Цей контент було незаконно привласнено з НовелБин|коли ця історія була знайдена деінде/ig,'')
  .replace(/Випадок літературної крадіжки|якщо ви її побачите  повідомте про порушення|Вкрадена у її законного автора|ця історія не призначена для розміщення на Амазон/ig,'')
  .replace(/Вкрадено з НовелБин|про цю історію слід повідомити|якщо вона трапляється на Амазон/ig,'')
  .replace(/Цей текст було взято з НовелБин|Допоможіть автору  прочитавши оригінальну версію там|Сповіщення про крадіжку контенту/ig,'')
  .replace(/Цю історію було незаконно отримано з НовелБин|Амазон  будь ласка  повідомте про це|Цей текст було отримано незаконно|якщо ви знайдете його на/ig,'')
  .replace(/Читаєте на Амазон чи піратському сайті|Цей роман з НовелБин|Підтримайте автора  прочитавши його там/ig,'')
  .replace(/Цей текст було викрадено без згоди автора|Повідомте про будь які появи на Амазон|Несанкціоноване використання оповідання|якщо ви помітили цю історію на/ig,'')
  .replace(/Якщо ви натрапите на цю історію на Амазон|зверніть увагу  що вона взята без дозволу автора  Повідомте про це/ig,'')
  .split('чтобы облегчить следующее чтение')[0]
  .split('для удобства чтения')[0]
}



function transliterateToCyrillic(text) {
  const latinToCyrillic = {
    'A': 'А', 'a': 'а',
    'B': 'Б', 'b': 'б',
    'C': 'Ц', 'c': 'ц',
    'D': 'Д', 'd': 'д',
    'E': 'Е', 'e': 'е',
    'F': 'Ф', 'f': 'ф',
    'G': 'Г', 'g': 'г',
    'H': 'Х', 'h': 'х',
    'I': 'И', 'i': 'и',
    'J': 'Й', 'j': 'й',
    'K': 'К', 'k': 'к',
    'L': 'Л', 'l': 'л',
    'M': 'М', 'm': 'м',
    'N': 'Н', 'n': 'н',
    'O': 'О', 'o': 'о',
    'P': 'П', 'p': 'п',
    'Q': 'К', 'q': 'к',
    'R': 'Р', 'r': 'р',
    'S': 'С', 's': 'с',
    'T': 'Т', 't': 'т',
    'U': 'У', 'u': 'у',
    'V': 'В', 'v': 'в',
    'W': 'В', 'w': 'в',
    'X': 'Кс', 'x': 'кс',
    'Y': 'І', 'y': 'і',
    'Z': 'З', 'z': 'з',
    'Ya': 'Я', 'ya': 'я',
    'Ye': 'Е', 'ye': 'е',
    'Yo': 'й', 'yo': 'й',
    'Yu': 'Ю', 'yu': 'ю',
    'Zh': 'Ж', 'zh': 'ж',
    'Ch': 'Ч', 'ch': 'ч',
    'Sh': 'Ш', 'sh': 'ш',
    'Shch': 'Щ', 'shch': 'щ'
  };

  return text.split('').map(char => latinToCyrillic[char] || char).join('');
}

