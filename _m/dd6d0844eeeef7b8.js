
(function () {
  'use strict';
  var seed = document.getElementById('bosi-article-schema');
  if (!seed) return;
  function merge() {
    var article;
    try { article = JSON.parse(seed.textContent); } catch (_) { return; }
    var page = null;
    var canonical = document.querySelector('link[rel="canonical"]');
    try {
      var candidate = new URL(canonical ? canonical.href : window.location.href);
      if (/^(www\.)?bosi-tool\.com$/i.test(candidate.hostname) &&
          /^https?:$/.test(candidate.protocol) &&
          /^\/news\/.+/.test(candidate.pathname)) {
        candidate.hash = '';
        candidate.search = '';
        page = candidate.href;
      }
    } catch (_) {}
    if (!page && article.url) page = article.url;
    var matches = [];
    function scan(value, script, root) {
      if (Array.isArray(value)) {
        value.forEach(function (entry) { scan(entry, script, root); });
        return;
      }
      if (!value || typeof value !== 'object') return;
      var types = [].concat(value['@type'] || []);
      if (types.some(function (type) {
        return /(^|\/)(Article|NewsArticle|BlogPosting)$/.test(type);
      })) matches.push({value: value, script: script, root: root});
      if (value['@graph']) scan(value['@graph'], script, root);
    }
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function (script) {
      if (script === seed) return;
      try {
        var root = JSON.parse(script.textContent);
        scan(root, script, root);
      } catch (_) {}
    });
    function entityUrl(value) {
      var entity = value.mainEntityOfPage;
      if (typeof entity === 'string') return entity;
      return (entity && entity['@id']) || value.url || '';
    }
    var existing = matches.find(function (match) {
      return page && entityUrl(match.value).replace(/#.*$/, '') === page;
    });
    if (!existing) existing = matches.find(function (match) {
      return match.value.headline === article.headline;
    });
    if (!existing && matches.length === 1 && !entityUrl(matches[0].value)) existing = matches[0];
    var output = article;
    if (existing) {
      output = existing.value;
      Object.keys(article).forEach(function (key) {
        if (key !== '@context' && key !== '@type' && key !== '@id' &&
            key !== 'url' && key !== 'mainEntityOfPage') output[key] = article[key];
      });
    }
    if (page) {
      output.url = page;
      output.mainEntityOfPage = {'@type': 'WebPage', '@id': page};
      if (!output['@id']) output['@id'] = page + '#article';
    }
    // Dates stay with the CMS record; never derive them from the local clock.
    if (existing) {
      existing.script.textContent = JSON.stringify(existing.root);
      seed.remove();
    } else {
      seed.textContent = JSON.stringify(output);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', merge, {once: true});
  } else merge();
})();
