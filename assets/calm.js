/* Calm guides. A link to a fold, or to something inside one, opens it.
   Printing opens every fold, because a closed one prints nothing. */
(function(){
  function open(){var e=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(!e)return;
    for(var d=e.closest('details'),any=false;d;d=d.parentElement&&d.parentElement.closest('details')){d.open=true;any=true;}
    if(any)e.scrollIntoView();}
  addEventListener('hashchange',open);open();
  addEventListener('beforeprint',function(){document.querySelectorAll('details').forEach(function(d){d.open=true;});});
})();
