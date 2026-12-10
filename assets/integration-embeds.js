(function installFKProductionEmbeds(){
  const reviewWidgetUrls={
    chesterfield:'https://reputationhub.site/reputation/widgets/review_widget/mk680LfP2gyKho6XhUhk?widgetId=6b1afbc5401afe95191d958e',
    warren:'https://reputationhub.site/reputation/widgets/review_widget/XMimtzTufnfXIprYt1OF?widgetId=6b1afc3c401afe95191db5aa'
  };
  const serviceFormUrl='https://api.leadconnectorhq.com/widget/form/nVsMCOUhPkvo3rHpCYxf';
  const mapUrl='https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d5869.302012443156!2d-82.80931!3d42.647558000000004!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882519e5b9fdd91d%3A0x760daffb5e4f2cb0!2sFrost%20%26%20Kretsch%20Plumbing!5e0!3m2!1sen!2sus!4v1749573435742!5m2!1sen!2sus';

  function activeSlug(){
    return new URLSearchParams(location.search).get('slug')||'home';
  }

  function reviewWidgetMarkup(){
    const slug=activeSlug();
    const locationOnly=slug==='chesterfield'||slug==='warren';
    const source=slug==='warren'?'warren':'chesterfield';
    const tabs=locationOnly?'':`<div class="review-source-tabs" aria-label="Choose review location"><button class="review-source-tab is-active" type="button" data-review-source="chesterfield">Chesterfield reviews</button><button class="review-source-tab" type="button" data-review-source="warren">Warren reviews</button></div>`;
    return `<div class="reviews-widget-wrap">${tabs}<iframe class="lc_reviews_widget" src="${reviewWidgetUrls[source]}" scrolling="no" title="Recent Frost and Kretsch Plumbing ${source==='warren'?'Warren':'Chesterfield'} Google reviews" loading="lazy"></iframe></div>`;
  }

  function serviceFormMarkup(){
    return `<div class="ghl-form-wrap"><iframe class="ghl-service-form" src="${serviceFormUrl}" id="inline-nVsMCOUhPkvo3rHpCYxf" data-layout="{'id':'INLINE'}" data-trigger-type="alwaysShow" data-activation-type="alwaysActivated" data-deactivation-type="neverDeactivate" data-form-name="FK Plumbing" data-height="728" data-layout-iframe-id="inline-nVsMCOUhPkvo3rHpCYxf" data-form-id="nVsMCOUhPkvo3rHpCYxf" title="Request plumbing service from Frost and Kretsch Plumbing" loading="lazy"></iframe></div>`;
  }

  function mapMarkup(){
    return `<iframe class="gbp-map-embed" src="${mapUrl}" title="Frost and Kretsch Plumbing at 47212 Jefferson Ave in Chesterfield, Michigan" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  }

  reviewsSection=function ghlReviewWidgetSection(){
    return `<section class="section review-section review-widget-section"><div class="wrap"><h2 class="sr-only">Recent customer reviews</h2>${reviewWidgetMarkup()}</div></section>`;
  };

  requestFormSection=function ghlServiceRequestSection(){
    return `<section class="section section-alt ghl-form-section"><div class="wrap"><div class="embed-section-head"><div><div class="eyebrow">Request plumbing service</div><h2>Tell the team how we can help.</h2></div><p>For an urgent or actively damaging condition, call ${business.phoneDisplay} instead of waiting for an online response.</p></div>${serviceFormMarkup()}</div></section>`;
  };

  renderers.reviews=function reviewsWidgetPage(){
    return `${header()}<main id="main"><section class="simple-hero compact-simple-hero"><div class="wrap"><div class="eyebrow">Customer reviews</div><h1>Recent reviews from plumbing customers.</h1><p>Read current feedback from customers served by Frost &amp; Kretsch Plumbing.</p><div class="hero-actions"><a class="btn btn-primary" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request plumbing service</a></div></div></section>${reviewsSection()}${cta('Need plumbing help? Call the Chesterfield team.')}</main>${footer()}`;
  };

  const previousRenderPage=renderPage;
  renderPage=function renderWithProductionEmbeds(slug){
    previousRenderPage(slug);
    document.querySelectorAll('.review-section').forEach(section=>{
      if(!section.querySelector('.lc_reviews_widget'))section.outerHTML=reviewsSection();
    });
    if(slug!=='application'){
      document.querySelectorAll('.contact-form-panel').forEach(panel=>{
        if(panel.querySelector('.contact-form'))panel.outerHTML=serviceFormMarkup();
      });
    }
    document.querySelectorAll('.map-card').forEach(map=>{
      map.classList.add('map-card--embed');
      map.innerHTML=mapMarkup();
    });
    document.querySelectorAll('.review-source-tab').forEach(button=>{
      button.addEventListener('click',()=>{
        const source=button.dataset.reviewSource;
        const wrap=button.closest('.reviews-widget-wrap');
        const frame=wrap.querySelector('.lc_reviews_widget');
        wrap.querySelectorAll('.review-source-tab').forEach(tab=>tab.classList.toggle('is-active',tab===button));
        frame.src=reviewWidgetUrls[source];
        frame.title=`Recent Frost and Kretsch Plumbing ${source==='warren'?'Warren':'Chesterfield'} Google reviews`;
      });
    });
  };
})();
