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
  renderers.reviews=function reviewsPageLive(){
    const jobs=[
      ['emergency','24/7 emergency plumbing','Burst pipes, overflowing toilets and backed-up drains at 2 a.m. These are the calls people remember most.'],
      ['drain-cleaning','Drain cleaning','Kitchen, bathroom and main-line clogs cleared, and an honest answer on whether it will come back.'],
      ['sewer-camera','Sewer camera inspection','Seeing the line on camera before anyone talks about digging.'],
      ['water-heater','Water heaters','Tank and tankless repair or replacement when the hot water quits.'],
      ['sump-pump','Sump pumps','Pumps tested, repaired or replaced before the next heavy rain.'],
      ['leak-pipe','Leak and pipe repair','Hidden leaks found and fixed with as little wall and ceiling damage as possible.']
    ];
    const jobCards=jobs.filter(([slug])=>renderers[slug]).map(([slug,name,copy])=>`<article class="card"><div class="card-body"><h3>${esc(name)}</h3><p>${esc(copy)}</p><a href="${pageUrl(slug)}">${esc(name)} →</a></div></article>`).join('');
    const faqs=[
      ['Where do these reviews come from?','They come straight from Frost & Kretsch Plumbing’s Google Business Profile and update automatically as new reviews are posted.'],
      ['Can I see reviews for the Warren location?','Yes. Warren has its own Google profile. Use the Warren link in the Leave a review section below to read them all on Google.'],
      ['Which location should I review?','Pick the location that handled your job. If you’re not sure, the Chesterfield profile is fine.'],
      ['Do I need a Google account to leave a review?','Yes. Google only accepts reviews from people signed in to a Google account. It takes about a minute.'],
      ['What makes a review most helpful to other homeowners?','Mention your city, what went wrong, and how it was fixed. That tells your neighbors far more than stars alone.']
    ];
    return `${header()}<main id="main"><section class="hero" style="--hero:url('images/team-gray-two-rows-v16.jpg');--hero-position:center 45%"><div class="wrap"><div class="hero-content"><div class="eyebrow">Customer reviews</div><h1>Frost &amp; Kretsch Plumbing reviews.</h1><p>Hear it from the homeowners and businesses we’ve helped across the Tri-County area since 2009. These Google reviews update on their own as new ones come in.</p><div class="hero-actions"><a class="btn btn-primary" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="#leave-review">Leave a review</a></div></div></div></section><section class="trust-bar"><div class="wrap trust-grid"><div class="trust-item"><b>Serving since 2009</b><span>Owner-led Southeast Michigan plumbing company</span></div><div class="trust-item"><b>Licensed + insured</b><span>Michigan licensed plumbing contractor</span></div><div class="trust-item"><b>A+ BBB rating</b><span>BBB Accredited since 2022</span></div><div class="trust-item"><b>24/7 plumbing help</b><span>Residential and commercial response</span></div></div></section><section class="section review-section review-widget-section"><div class="wrap"><div class="review-band"><div class="review-band-head"><div class="review-band-copy"><div class="eyebrow">Recent Google reviews</div><h2>What our customers say.</h2></div></div><div class="reviews-widget-wrap" aria-label="Recent Google reviews for Frost and Kretsch Plumbing"><iframe class="lc_reviews_widget" src="${chesterfieldWidget}" scrolling="no" title="Recent Google reviews for Frost and Kretsch Plumbing" loading="eager"></iframe></div><p class="review-band-links"><a href="${chesterfieldGoogle}" target="_blank" rel="noopener">Read every review on Google →</a></p></div></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">The jobs behind the reviews</div><h2 class="section-title">What customers call us for.</h2></div><p class="lead">Most reviews start with a bad day: no hot water, a flooded basement, a drain that won’t quit. Here’s the work behind them.</p></div><div class="cards">${jobCards}</div></div></section><section class="section section-alt" id="leave-review"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Leave a review</div><h2 class="section-title">Had us out? Tell your neighbors.</h2></div><p class="lead">Your review helps other homeowners find a plumber they can trust, and it helps our team know what we’re doing right.</p></div><div class="cards review-location-cards"><article class="card"><div class="card-body"><h3>Chesterfield location</h3><p>For jobs handled by our Chesterfield team.</p><a class="btn btn-primary" href="${chesterfieldGoogle}" target="_blank" rel="noopener">Review us on Google</a></div></article><article class="card"><div class="card-body"><h3>Warren location</h3><p>For jobs handled by our Warren team. You can read all Warren reviews here too.</p><a class="btn btn-primary" href="${warrenGoogle}" target="_blank" rel="noopener">Review us on Google</a></div></article></div></div></section>${faq(faqs).replace('What customers ask before calling.','Questions about our reviews.')}${cta('Need a plumber you can trust?')}</main>${footer()}`;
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
