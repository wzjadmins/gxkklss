var BaseUrl =  "http://110.42.3.181:1785";
var ResourceUrl = 'http://192.140.182.83:1999/ttshenshou/';

if(window.location.pathname!='/'
    &&window.location.pathname!='/index.html'
    &&window.location.pathname!='/site/login.html'
    &&window.location.pathname!='/site/wxredd.html')
{
    var wwid=window.localStorage.getItem("wwid");
    if(!wwid)
    {
        localStorage.setItem('enter_url',encodeURIComponent(window.location.href));
        window.location.href = '/index.html';
    }
}


        