/* ============================================================
   aacmi — partner-detail.js
   Render partner detail pages from the PARTNERS dataset.
   ============================================================ */

(function () {
  var params = new URLSearchParams(window.location.search);
  var id = +params.get('id');
  var partner = window.PARTNERS && window.PARTNERS.find(function (p) { return p.id === id; });

  if (!partner) {
    var container = document.createElement('div');
    container.style.padding = '80px 24px';
    container.innerHTML = '<div style="max-width:720px;margin:0 auto;text-align:center;">' +
      '<h1>Partner Not Found</h1>' +
      '<p style="color:var(--gray-mid);line-height:1.8;">The requested partner page could not be found. Please return to the partners list.</p>' +
      '<a href="partners.html" class="btn-med">Back to Partners</a>' +
      '</div>';
    document.body.insertBefore(container, document.body.firstChild);
    return;
  }

  document.title = partner.name + ' — AACMI';
  var pdName = document.getElementById('pdName');
  var pdCategory = document.getElementById('pdCategory');
  var pdCategoryLabel = document.getElementById('pdCategoryLabel');
  var pdShortDesc = document.getElementById('pdShortDesc');
  var pdCountry = document.getElementById('pdCountry');
  var pdSince = document.getElementById('pdSince');
  var pdAuthorized = document.getElementById('pdAuthorized');
  var pdLongDesc = document.getElementById('pdLongDesc');
  var pdProducts = document.getElementById('pdProducts');
  var pdImage = document.getElementById('pdImage');

  if (pdName) pdName.textContent = partner.name;
  if (pdCategory) pdCategory.textContent = partner.category;
  if (pdCategoryLabel) pdCategoryLabel.textContent = partner.category;
  if (pdShortDesc) pdShortDesc.textContent = partner.desc;
  if (pdCountry) pdCountry.textContent = partner.country;
  if (pdSince) pdSince.textContent = partner.since;
  if (pdAuthorized) pdAuthorized.textContent = partner.authorized ? 'Yes' : 'No';
  if (pdImage) {
    pdImage.src = partner.image;
    pdImage.alt = partner.name;
  }
  if (pdLongDesc) pdLongDesc.innerHTML = partner.longDesc || '<p>' + partner.desc + '</p>';
  if (pdProducts) {
    pdProducts.innerHTML = (partner.products || []).map(function (item) {
      return '<span class="pm-product-pill">' + item + '</span>';
    }).join('');
  }
})();
