
(function () {
  'use strict';
  var seed = document.getElementById('bosi-combination-schema');
  if (!seed) return;
  function run() {
    var data;
    try { data = JSON.parse(seed.textContent); } catch (_) { return; }
    var page = '';
    try {
      var canonical = document.querySelector('link[rel="canonical"]');
      [canonical && canonical.href, window.location.href].some(function(address){
        if(!address)return false;
        var u=new URL(address);
        if (/^(www\.)?bosi-tool\.com$/i.test(u.hostname) && /^https?:$/.test(u.protocol) && /^\/news\/.+/.test(u.pathname)) {
          u.search='';u.hash='';page=u.href;return true;
        }
        return false;
      });
    } catch (_) {}
    function walk(value,fn) {
      if (Array.isArray(value)) return value.forEach(function(v){walk(v,fn);});
      if (!value || typeof value!=='object') return;
      fn(value);
      Object.keys(value).forEach(function(k){walk(value[k],fn);});
    }
    // Bind fragment identities only on a real BOSI news page.
    if (page) walk(data,function(n){
      if (typeof n['@id']==='string' && n['@id'].charAt(0)==='#') {
        n['@id']=n['@id']==='#bosi-combination-page' ? page : page+n['@id'];
      }
      if (typeof n.url==='string' && n.url.charAt(0)==='#') n.url=page+n.url;
    });
    var graph=data['@graph'];
    function type(n,t){return [].concat(n['@type']||[]).some(function(v){return v===t||v==='https://schema.org/'+t;});}
    function isArticle(n){return type(n,'Article')||type(n,'NewsArticle')||type(n,'BlogPosting');}
    var article=graph.find(isArticle);
    if(!article)return;
    if (page) {
      article.url=page;
      graph.find(function(n){return type(n,'WebPage');}).url=page;
      var last=graph.find(function(n){return type(n,'BreadcrumbList');}).itemListElement.slice(-1)[0];
      last.item=page;
    }
    var scripts=[];
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function(el){
      if(el===seed)return;
      try {scripts.push({el:el,root:JSON.parse(el.textContent)});}catch(_){}
    });
    var nodes=[];
    function entities(value,record){
      if(Array.isArray(value))return value.forEach(function(n){entities(n,record);});
      if(!value||typeof value!=='object')return;
      if(value['@type'])nodes.push({value:value,record:record});
      if(value['@graph'])entities(value['@graph'],record);
    }
    scripts.forEach(function(record){entities(record.root,record);});
    function clean(url){try{return new URL(url).href.replace(/[?#].*$/,'');}catch(_){return '';}}
    function target(n){var e=n.mainEntityOfPage||n.isPartOf;return typeof e==='string'?e:(e&&e['@id'])||n.url||n['@id']||'';}
    function samePage(n){var t=target(n);return !!page&&!!clean(t)&&clean(t)===page;}
    function anonymous(n){return !target(n)||String(target(n)).charAt(0)==='#';}
    function rewrite(from,to){
      if(from===to)return;
      function update(n){if(n['@id']===from)n['@id']=to;}
      walk(data,update);scripts.forEach(function(s){walk(s.root,update);});
    }
    var removed=new Set();
    function merge(own, candidates, preserveBreadcrumb) {
      if(!candidates.length)return;
      var chosen=candidates[0],old=chosen.value;
      var id=old['@id']||own['@id'];rewrite(own['@id'],id);
      if(preserveBreadcrumb) {
        old['@id']=id;
      } else {
        var keepType=old['@type'];
        Object.keys(own).forEach(function(k){old[k]=own[k];});
        old['@type']=keepType;old['@id']=id;
      }
      graph.splice(graph.indexOf(own),1);
      candidates.slice(1).forEach(function(n){
        if(n.value['@id'])rewrite(n.value['@id'],id);
        removed.add(n.value);
      });
    }
    merge(article,nodes.filter(function(n){return isArticle(n.value)&&(samePage(n.value)||(anonymous(n.value)&&n.value.headline===article.headline));}));
    var faq=graph.find(function(n){return type(n,'FAQPage');});
    var faqCandidates=nodes.filter(function(n){return type(n.value,'FAQPage')&&(samePage(n.value)||anonymous(n.value));});
    merge(faq,faqCandidates);
    var breadcrumbs=graph.find(function(n){return type(n,'BreadcrumbList');});
    var breadcrumbCandidates=nodes.filter(function(n){
      if(!type(n.value,'BreadcrumbList'))return false;
      var list=n.value.itemListElement||[],last=list[list.length-1];
      if(!last)return false;
      var dest=typeof last.item==='string'?last.item:last.item&&last.item['@id'];
      return dest ? !!page&&clean(dest)===page : (samePage(n.value)||anonymous(n.value));
    });
    merge(breadcrumbs,breadcrumbCandidates,true);
    function prune(value) {
      if(Array.isArray(value))return value.filter(function(v){return !removed.has(v);}).map(prune);
      if(value&&typeof value==='object'&&value['@graph'])value['@graph']=prune(value['@graph']);
      return value;
    }
    scripts.forEach(function(record){
      if(removed.has(record.root)){record.el.remove();return;}
      record.root=prune(record.root);
      if(Array.isArray(record.root)&&!record.root.length){record.el.remove();return;}
      record.el.textContent=JSON.stringify(record.root);
    });
    seed.textContent=JSON.stringify(data);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
})();
