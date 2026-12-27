(function(){
  document.documentElement.classList.add('nx-auth-pending');
  // Closed exam pages stay in GitHub, but cannot be reopened by an old link.
  // This runs before authentication and before legacy inline quizzes can appear.
  var currentPages=['index','login','me','history','manage','en-mag-202612-u1-3','en-4500-202612','en-book-202612'];
  var page=decodeURIComponent(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'');
  window.NX_PAGE_ARCHIVED=!currentPages.includes(page);
  if(window.NX_PAGE_ARCHIVED){location.replace('index.html');return;}
  window.NX_AUTH_TIMEOUT=setTimeout(function(){
    if(!document.documentElement.classList.contains('nx-auth-pending')) return;
    document.documentElement.classList.remove('nx-auth-pending');
    if(!document.body) return;
    document.body.innerHTML='<div class="nx-connection-error"><div class="nx-connection-error__card"><h1>連線逾時</h1><p>登入服務暫時沒有回應，請確認網路後再試一次。</p><button type="button" onclick="location.reload()">重新整理</button></div></div>';
  },12000);
})();
