(function installFKProductionEmbeds(){
  // Warren page shows the Warren location's own reviews; every other page shows Chesterfield's.
  const currentSlug=new URLSearchParams(location.search).get('slug')||'home';
  const reviewWidgetUrl=currentSlug==='warren'
    ?'https://reputationhub.site/reputation/widgets/review_widget/XMimtzTufnfXIprYt1OF?widgetId=6b1afc3c401afe95191db5aa'
    :'https://reputationhub.site/reputation/widgets/review_widget/mk680LfP2gyKho6XhUhk?widgetId=6b1afbc5401afe95191d958e';
  const serviceFormUrl='https://api.leadconnectorhq.com/widget/form/nVsMCOUhPkvo3rHpCYxf';
  const mapUrl='https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d5869.302012443156!2d-82.80931!3d42.647558000000004!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882519e5b9fdd91d%3A0x760daffb5e4f2cb0!2sFrost%20%26%20Kretsch%20Plumbing!5e0!3m2!1sen!2sus!4v1749573435742!5m2!1sen!2sus';

  function reviewWidgetMarkup(){
    return `<div class="reviews-widget-wrap" aria-label="Recent Frost and Kretsch Plumbing Google reviews"><iframe class="lc_reviews_widget" src="${reviewWidgetUrl}" scrolling="no" title="Recent Frost and Kretsch Plumbing Google reviews" loading="eager"></iframe></div>`;
  }

  function serviceFormMarkup(){
    return `<div class="ghl-form-wrap"><iframe class="ghl-service-form" src="${serviceFormUrl}" id="inline-nVsMCOUhPkvo3rHpCYxf" data-layout="{'id':'INLINE'}" data-trigger-type="alwaysShow" data-activation-type="alwaysActivated" data-deactivation-type="neverDeactivate" data-form-name="FK Plumbing" data-height="728" data-layout-iframe-id="inline-nVsMCOUhPkvo3rHpCYxf" data-form-id="nVsMCOUhPkvo3rHpCYxf" title="Request plumbing service from Frost and Kretsch Plumbing" loading="eager"></iframe></div>`;
  }

  function mapMarkup(){
    return `<iframe class="gbp-map-embed" src="${mapUrl}" title="Frost and Kretsch Plumbing at 47212 Jefferson Ave in Chesterfield, Michigan" loading="eager" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  }

  reviewsSection=function ghlReviewWidgetSection(){
    return `<section class="section review-section review-widget-section"><div class="wrap"><div class="review-band"><div class="review-band-head"><div class="review-band-copy"><div class="eyebrow">What customers say</div><h2>Trusted by homeowners and businesses across the Tri-County area.</h2></div></div>${reviewWidgetMarkup()}</div></div></section>`;
  };

  requestFormSection=function ghlServiceRequestSection(){
    return '';
  };

  // Financing & Coupons stays removed (no coupons on the site).
  renderers['financing-coupons']=()=>renderers['404']();
  pageMeta['financing-coupons']=pageMeta['404'];

  // Reviews page (Todd 2026-12-11: keep /reviews/). Both live GHL widgets; no hard-coded rating.
  const chesterfieldWidget='https://reputationhub.site/reputation/widgets/review_widget/mk680LfP2gyKho6XhUhk?widgetId=6b1afbc5401afe95191d958e';
  const warrenWidget='https://reputationhub.site/reputation/widgets/review_widget/XMimtzTufnfXIprYt1OF?widgetId=6b1afc3c401afe95191db5aa';
  const chesterfieldGoogle='https://maps.google.com/?cid=8506648765326634160';
  const warrenGoogle='https://www.google.com/maps/search/?api=1&query=Frost+%26+Kretsch+Plumbing+Warren+MI';
  function locationReviewBand(eyebrow,title,src,googleUrl,label){
    return `<section class="section review-section review-widget-section"><div class="wrap"><div class="review-band"><div class="review-band-head"><div class="review-band-copy"><div class="eyebrow">${eyebrow}</div><h2>${title}</h2></div></div><div class="reviews-widget-wrap" aria-label="${label}"><iframe class="lc_reviews_widget" src="${src}" scrolling="no" title="${label}" loading="eager"></iframe></div><p class="review-band-links"><a href="${googleUrl}" target="_blank" rel="noopener">Read all reviews and leave yours on Google →</a></p></div></div></section>`;
  }
  renderers.reviews=function reviewsPageLive(){
    const themes=[
      ['Communication','Good reviews say what the plumber found, what the fix involved, and whether the customer knew what to expect.'],
      ['Response','Look for how the team handled an urgent call: how fast they showed up and whether they kept you informed.'],
      ['Care for the property','Reviews often mention how finished spaces were protected and how the work area was left.'],
      ['A lasting fix','The most useful reviews describe the problem, the diagnosis, and whether the repair held up.']
    ];
    return `${header()}<main id="main"><section class="simple-hero"><div class="wrap"><div class="eyebrow">Customer reviews</div><h1>Frost &amp; Kretsch Plumbing reviews.</h1><p>Real Google reviews from homeowners and businesses across the Tri-County area, straight from our Chesterfield and Warren locations. These update on their own as new reviews come in.</p><div class="hero-actions"><a class="btn btn-primary" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request plumbing service</a></div></div></section>${locationReviewBand('Chesterfield location','What Chesterfield customers say.',chesterfieldWidget,chesterfieldGoogle,'Google reviews for Frost and Kretsch Plumbing in Chesterfield')}${locationReviewBand('Warren location','What Warren customers say.',warrenWidget,warrenGoogle,'Google reviews for Frost and Kretsch Plumbing in Warren')}<section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Reading reviews</div><h2 class="section-title">What to look for in a plumber's reviews.</h2></div></div>${utilityCardGrid(themes)}</div></section>${cta('Ready to see it for yourself?')}</main>${footer()}`;
  };
  pageMeta.reviews=['Plumbing Reviews | Frost & Kretsch Plumbing','Read real Google reviews for Frost & Kretsch Plumbing from customers in Chesterfield, Warren and across the Tri-County area.'];

  const previousRenderPage=renderPage;
  renderPage=function renderWithProductionEmbeds(slug){
    previousRenderPage(slug);
    document.querySelectorAll('.review-section').forEach(section=>{
      if(!section.querySelector('.lc_reviews_widget'))section.outerHTML=reviewsSection();
    });
    // Move customer reviews up: right after the trust bar, or after the first section on pages without one.
    const reviewSection=document.querySelector('#app .review-section');
    const anchor=document.querySelector('#app main > .trust-bar')||document.querySelector('#app main > section:first-of-type');
    if(reviewSection&&anchor&&anchor!==reviewSection)anchor.after(reviewSection);
    if(slug==='contact'){
      document.querySelectorAll('.contact-form-panel').forEach(panel=>{
        if(panel.querySelector('.contact-form'))panel.outerHTML=serviceFormMarkup();
      });
    }
    if(slug!=='contact'&&slug!=='application'){
      document.querySelectorAll('.ghl-service-form,.ghl-form-wrap,.contact-form-panel .contact-form').forEach(formElement=>{
        const section=formElement.closest('section');
        if(section)section.remove();
      });
    }
    if(slug==='application'){
      const formLayout=document.querySelector('#employment-interest .contact-layout');
      formLayout?.querySelector('.contact-sidebar')?.remove();
      formLayout?.classList.add('application-form-layout');
      document.querySelectorAll('main > .cta').forEach(section=>section.remove());
    }
    document.querySelectorAll('.map-card').forEach(map=>{
      map.classList.add('map-card--embed');
      map.innerHTML=mapMarkup();
    });
    document.querySelectorAll('a[href^="mailto:"]').forEach(link=>link.remove());
    const root=document.getElementById('app');
    if(root){
      const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
      const textNodes=[];
      while(walker.nextNode())textNodes.push(walker.currentNode);
      textNodes.forEach(node=>{
        node.nodeValue=node.nodeValue
          .replace(/info@fkplumbing\.com/gi,'')
          .replace(/Chesterfield headquarters/gi,'Chesterfield location')
          .replace(/ across Macomb, Oakland, and Wayne counties from its Chesterfield location/gi,' across Macomb, Oakland, and Wayne counties')
          .replace(/Chesterfield-based plumbing company/gi,'local plumbing company')
          .replace(/A Tri-County plumbing team\./gi,'A local plumbing team.')
          .replace(/the Chesterfield team/gi,'the plumbing team')
          .replace(/All calls are coordinated through Frost & Kretsch Plumbing at 47212 Jefferson Ave, Chesterfield, MI 48047\. Call \(586\) 675-0097/gi,'Call (586) 675-0097');
      });
      root.querySelectorAll('.sidebar-card').forEach(card=>{
        const heading=card.querySelector('h2,h3')?.textContent.trim()||'';
        if(/^(Company headquarters|Service base|Our locations)$/i.test(heading))card.remove();
      });
      root.querySelectorAll('aside.sidebar').forEach(sidebar=>{
        if(!sidebar.children.length)sidebar.remove();
      });
      root.querySelectorAll('.content-grid').forEach(grid=>{
        if(!grid.querySelector('aside.sidebar'))grid.classList.remove('content-grid');
      });
    }
  };
})();
