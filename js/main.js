
console.log("Parser run");
//$(document).click(function (){ generateUrls();});
//localStorage.setItem('generateUrlsClick',0); //глобальна змінна щоб розгортання прискорити
function injectScriptLoad(file_path, tag, element) {
  var node = document.getElementsByTagName(tag)[0];
  var script = document.createElement(element);
  script.setAttribute('type', 'text/javascript');
  script.setAttribute('src', file_path);
  node.appendChild(script);
}

var pn = location.pathname.split('/');

if(!["www.fanfiction.net", "www.scribblehub.com"].includes(location.host)){
  injectScriptLoad(chrome.runtime.getURL('js/jquery.js'), 'body', 'script');
}
injectScriptLoad(chrome.runtime.getURL('css/chstyle.css'), 'body', 'style');
injectScriptLoad(chrome.runtime.getURL('js/run.js'), 'body', 'script');

// SPA: сторінка не перезавантажується, тому клікаємо по рідній кнопці сайту "Next Chapter"
function clickNextChapter(){
  var el = $('a,button').filter(function(){ return /next\s*chapter/i.test($(this).text()); }).get(0);
  if (el && !el.classList.contains('disabled')) el.click();
}

function initNovelpingNext(){
  // сірий до копіювання і після переходу на іншу главу (SPA міняє лише URL)
  var grey = function(){ $('#myreadbtn').css({'background-color':'#c8c8c8','padding':''}); };
  grey();
  var lastUrl = location.href;
  setInterval(function(){ if (location.href != lastUrl) { lastUrl = location.href; grey(); } }, 300);
  $(document).on('keydown', function(e){
    if (e.key == 'ArrowRight' && !e.ctrlKey && !e.altKey && !e.shiftKey && !e.metaKey &&
        !$(e.target).is('input,textarea,select,[contenteditable]')) clickNextChapter();
  });
}

$(function () {

/*  $.get(chrome.extension.getURL('/js/jquery.js'),
      function (data) {
        console.log(13);
          var script = document.createElement("script");
          script.setAttribute("type", "text/javascript");
          script.innerHTML = data;
          document.getElementsByTagName("head")[0].appendChild(script);
      }
  );*/
    //Загружаємо скрипт на сторінки
   

    /*
    $.get(chrome.extension.getURL('/js/run.js'),
        function (data) {
          console.log(13);
            var script = document.createElement("script");
            script.setAttribute("type", "text/javascript");
            script.innerHTML = data;
            document.getElementsByTagName("head")[0].appendChild(script);
        }
    );*/


   

    if(["wuxiayue.com"].includes(location.host)){
      if (pn[1] == "list" && $('#content br').length>0)
      {              
        $('body').css('background-color', 'black');
        CreateButtonId("content");

      }
    }
    //Правило для сторінки парсингу
    console.log(pn);
        $(document).ready(function () {
  
          if(["www.fansmtl.com","www.fannovels.com", "www.fannovels.org", "www.fansmtl.org", "www.fanmtl.com"].includes(location.host)){
            if (pn[1] == "novel" )
            {
              CreateButtonFannovels();

            }
          }

          if(["www.royalroad.com"].includes(location.host)){
            if (pn[1] == "fiction" )
            {
              CreateButtonFiction("chapter-content");

            }
          }

          if(["www.fanfiction.net"].includes(location.host)){
            if (pn[1] == "s" )
            {
              CreateButtonFiction("storytextp");

            }
          }
          if(["novelbin.noveltop1.me"].includes(location.host)){
            if (pn[1] == "novel-book" )
            {
              CreateButtonFiction("chr-c");

            }
          }
          if(["www.scribblehub.com"].includes(location.host)){
            if (pn[1] == "read" )
            {
              CreateButtonId("chp_contents");

            }
          }

          if(["wuxiayue.com"].includes(location.host) && false){
            if (pn[1] == "list" && $('#content br').length>0)
            {              
              $('body').css('background-color', 'black');
              CreateButtonId("content");

            }
          }
          
          if(["www.readlightnovel.meme"].includes(location.host)){
            if (pn[2] != null )
            {
              CreateButtonFiction("desc");

            }
          }

          if(["novelbin.com","novelbin.me"].includes(location.host)){
            if (pn[1] == "b" )
            {
              CreateButtonId("chr-content");

            }
          }

          if(["novelbin.lanovels.net"].includes(location.host)){
            if (pn[1] == "book" )
            {
              CreateButtonId("chr-content");

            }
          }

           if(["loveread.ec"].includes(location.host)){
            if (pn[1] == "read_book.php" )
            {
              CreateButtonId("readerContent");

            }
          }

          if(["www.empirenovel.com"].includes(location.host)){
            if (pn[1] == "novel" && $('#read-novel').length>0)
            {              
              // $('body').css('background-color', 'black');
              CreateButtonId("read-novel");

            }
          }

        if(["www.fanmtl.org"].includes(location.host)){
            if (pn[1] == "novel" )
            {
              CreateButtonFiction("chapter-content");

            }
          }

        if(["ranobelib.me"].includes(location.host)){
             CreateButtonFiction("text-content");
        }
  
         if(["ranobehub.org"].includes(location.host)){
            if (pn[1] == "ranobe" )
            {
              CreateButtonFiction("text",3);
            }
          }

          if(["wtr-lab.com"].includes(location.host)){
            if (pn[2] == "novel" )
            {
              CreateButtonFiction(".chapter-tracker.active .chapter-body",0,true);
            }
          }

             if(["novelping.com"].includes(location.host)){
            if (pn[1] == "book" && pn[3] )
            {
              CreateButtonId("chr-content");
              initNovelpingNext();
            }
          }
          

        });

});
