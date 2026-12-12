// Turn the written email address into a link. The address is not written in full in the HTML, to reduce spam.
document.querySelectorAll('.em').forEach(function(el){
  var a=document.createElement('a'),m='g.ramachandran'+'@'+'qut.edu.au';
  a.href='mailto:'+m; a.textContent=m; el.replaceWith(a);
});
// Search and topic filter on the publications page.
(function(){
  var q=document.getElementById('q'),t=document.getElementById('topic'),c=document.getElementById('count');
  if(!q) return;
  function run(){
    var s=q.value.trim().toLowerCase(),k=t.value,n=0;
    document.querySelectorAll('.year').forEach(function(y){
      var any=false;
      y.querySelectorAll('li').forEach(function(li){
        var ok=(!k||li.dataset.topic===k)&&(!s||(li.textContent).toLowerCase().indexOf(s)>-1);
        li.hidden=!ok; if(ok){n++;any=true;}
      });
      y.hidden=!any;
    });
    c.textContent=n?n+(n===1?' publication':' publications'):'No publications found.';
  }
  q.addEventListener('input',run); t.addEventListener('change',run); run();
})();
