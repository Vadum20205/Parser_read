var str= document.getElementsByClassName('chapter-content')[0].innerText;
str=str.replace(/</ig,'').replace(/([A-ZА-ЯЁ\s].*?[\.\,\?\n])(\1)+/ig,'$1').replace(/([A-ZА-ЯЁ\s].*?[\.\,\?\n])(\1)+/ig,'$1').replace(/([A-ZА-ЯЁ\s].*?[\.\,\?\n])(\1)+/ig,'$1').replace(/hhh/ig,'').replace(/aaa/ig,'').replace(/ааа/ig,'').replace(/Пожалуйста, поддержите меня в/ig,'').replace(/https?\s?:\s?\/\/.*/ig,'').replace(/\*\*/ig,'').replace(/##/ig,'').replace(/Lord Survival: Роман о рейдерах из полуразрушенного двора \(чтобы найти последнюю главу/ig,'').replace(/`/ig,'')
.split("Ps: Друзья по книгам, я Шу Нанзе. Я рекомендую бесплатное приложение для романов, которое поддерживает загрузку")[0].split('Чтобы облегчить следующее чтение')[0].split('Для удобства чтения')[0]

const el = document.createElement('textarea');
  el.value = str;
  el.setAttribute('readonly', '');
  el.style.position = 'absolute';
  el.style.left = '-9999px';
  document.body.appendChild(el);
  el.select();
  document.execCommand('copy');
  document.body.removeChild(el);





var str= document.getElementById('chapter-container').innerText;
str=str.replace(/</ig,'').replace(/([A-ZА-ЯЁ\s].*?[\.\,\?\n])(\1)+/ig,'$1').replace(/([A-ZА-ЯЁ\s].*?[\.\,\?\n])(\1)+/ig,'$1').replace(/([A-ZА-ЯЁ\s].*?[\.\,\?\n])(\1)+/ig,'$1').replace(/hhh/ig,'').replace(/aaa/ig,'').replace(/ааа/ig,'').replace(/Пожалуйста, поддержите меня в/ig,'').replace(/https?\s?:\s?\/\/.*/ig,'').replace(/\*\*/ig,'').replace(/##/ig,'').replace(/Lord Survival: Роман о рейдерах из полуразрушенного двора \(чтобы найти последнюю главу/ig,'').replace(/`/ig,'')
.split("Ps: Друзья по книгам, я Шу Нанзе. Я рекомендую бесплатное приложение для романов, которое поддерживает загрузку")[0].split('Чтобы облегчить следующее чтение')[0].split('Для удобства чтения')[0].split("Эту главу сначала загружают на")[0]
      const el = document.createElement('textarea');
  el.value = str;
  el.setAttribute('readonly', '');
  el.style.position = 'absolute';
  el.style.left = '-9999px';
  document.body.appendChild(el);
  el.select();
  document.execCommand('copy');
  document.body.removeChild(el);



