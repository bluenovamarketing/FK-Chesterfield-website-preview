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

  // Removed pages (Reviews, Financing & Coupons) show the 404 page. Old live URLs get redirects at launch.
  renderers.reviews=renderers['financing-coupons']=()=>renderers['404']();
  pageMeta.reviews=pageMeta['financing-coupons']=pageMeta['404'];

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
