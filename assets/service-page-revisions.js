(function installFKServicePageRevisions(){
  const serviceNames={
    emergency:'24/7 Emergency Plumbing',
    'drain-cleaning':'Drain Cleaning & Hydro Jetting',
    'sewer-camera':'Sewer Cleaning & Camera Inspection',
    'sewer-line':'Sewer Line Repair & Replacement',
    'water-heater':'Water Heater Service',
    'sump-pump':'Sump Pump Repair & Backup Protection',
    'leak-pipe':'Leak Detection & Pipe Repair',
    'gas-line':'Gas Line Service',
    'water-treatment':'Water Softener & Filtration',
    fixtures:'Fixture, Toilet, Kitchen & Bath Plumbing',
    commercial:'Commercial Plumbing'
  };

  reviewsSection=function customerReviewSection(){
    return `<section class="section review-section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Customer reviews</div><h2 class="section-title">Plumbing service customers recommend.</h2></div><div class="review-summary" aria-label="Google rating summary"><strong>4.7</strong><span>271 Google reviews</span><small>Frost &amp; Kretsch Plumbing in Chesterfield</small></div></div><div class="principle-grid"><article class="principle-card"><h3>Clear communication</h3><p>Customers consistently value knowing what the technician found, what work is recommended, and what to expect next.</p></article><article class="principle-card"><h3>Care around the property</h3><p>Respectful work areas, practical explanations, and attention to the surrounding home or business matter throughout the visit.</p></article><article class="principle-card"><h3>Help when problems are urgent</h3><p>Reviews frequently reflect the importance of reaching a plumbing team when a leak, backup, or equipment failure cannot wait.</p></article></div><p style="text-align:center;margin-top:28px"><a class="btn btn-outline" href="${pageUrl('reviews')}">Read customer reviews</a></p></div></section>`;
  };

  requestFormSection=function customerRequestFormSection(){
    return `<section class="section section-alt"><div class="wrap contact-layout"><div class="contact-form-panel"><div class="eyebrow">Request plumbing service</div><h2>Tell the team what is happening.</h2><p>For an urgent or actively damaging condition, call ${business.phoneDisplay} instead of waiting for an online response.</p><form class="contact-form" aria-label="Service request" onsubmit="return false"><div class="field-grid"><label>First name <span aria-hidden="true">*</span><input type="text" autocomplete="given-name" required></label><label>Last name <span aria-hidden="true">*</span><input type="text" autocomplete="family-name" required></label><label>Phone <span aria-hidden="true">*</span><input type="tel" autocomplete="tel" required></label><label>Email <span aria-hidden="true">*</span><input type="email" autocomplete="email" required></label></div><label>How can we help? <span aria-hidden="true">*</span><textarea rows="5" required></textarea></label><label class="consent-field"><input type="checkbox"> I agree to receive service-related text messages. Message and data rates may apply.</label><button class="btn btn-primary" type="submit">Request service</button></form></div><aside class="contact-sidebar"><div class="sidebar-card"><div class="eyebrow">Call any time</div><h2>${business.phoneDisplay}</h2><p>24/7 emergency plumbing help for homes and businesses across Macomb, Oakland, and Wayne counties.</p><a class="btn btn-primary" href="${business.phoneHref}">Call now</a></div></aside></div></section>`;
  };

  footer=function customerFooter(){
    return `<footer class="site-footer"><div class="wrap"><div class="footer-main"><div class="footer-brand"><div class="footer-logo-panel"><img src="assets/images/official-primary-horizontal-transparent.png" alt="Frost &amp; Kretsch Plumbing"></div><p>Frost &amp; Kretsch Plumbing</p><p>${business.address}</p><a class="footer-phone" href="${business.phoneHref}">${business.phoneDisplay}</a><a href="mailto:${business.email}">${business.email}</a></div><nav class="footer-col" aria-label="Footer services"><h3>Services</h3><a href="${pageUrl('services')}">All plumbing services</a><a href="${pageUrl('emergency')}">24-hour emergency plumbing</a><a href="${pageUrl('drain-cleaning')}">Drain cleaning &amp; hydro jetting</a><a href="${pageUrl('sewer-camera')}">Sewer &amp; camera inspection</a><a href="${pageUrl('commercial')}">Commercial plumbing</a></nav><nav class="footer-col" aria-label="Footer company links"><h3>Company</h3><a href="${pageUrl('about')}">About</a><a href="${pageUrl('reviews')}">Reviews</a><a href="${pageUrl('service-areas')}">Service area</a><a href="${pageUrl('financing-coupons')}">Financing &amp; coupons</a><a href="${pageUrl('faq')}">FAQ</a><a href="${pageUrl('blog')}">Blog</a><a href="${pageUrl('contact')}">Contact</a></nav></div><div class="footer-legal"><span>© 2026 Frost &amp; Kretsch Plumbing</span><span class="footer-policy-links"><a href="${pageUrl('privacy')}">Privacy</a><a href="${pageUrl('terms')}">Terms &amp; Conditions</a></span><span>Serving Macomb, Oakland, and Wayne counties</span><span>Designed by Blue Nova Marketing</span></div></div></footer>`;
  };

  function paragraphList(items){
    return (items||[]).map(item=>`<p>${esc(item)}</p>`).join('');
  }

  function bulletList(items){
    return `<ul class="checklist">${(items||[]).map(item=>`<li>${esc(item)}</li>`).join('')}</ul>`;
  }

  function serviceOptions(items){
    return `<div class="service-option-accordion">${(items||[]).map((item,index)=>{
      const title=Array.isArray(item)?item[0]:item.title;
      const copy=Array.isArray(item)?item[1]:item.copy;
      return `<details${index===0?' open':''}><summary><span>${String(index+1).padStart(2,'0')}</span>${esc(title)}</summary><p>${esc(copy)}</p></details>`;
    }).join('')}</div>`;
  }

  function conciseProcessCopy(value){
    const text=String(value||'').trim();
    const sentences=text.match(/[^.!?]+[.!?]+/g)||[text];
    const first=(sentences[0]||text).trim();
    return first.split(/\s+/).length<18&&sentences[1]?`${first} ${sentences[1].trim()}`:first;
  }

  function steps(items){
    return `<div class="process">${(items||[]).map(item=>{
      const title=Array.isArray(item)?item[0]:item.title;
      const copy=Array.isArray(item)?item[1]:item.copy;
      return `<div class="step"><h3>${esc(title)}</h3><p>${esc(conciseProcessCopy(copy))}</p></div>`;
    }).join('')}</div>`;
  }

  function relatedLinks(slugs){
    return (slugs||[]).map(slug=>`<a href="${pageUrl(slug)}">${esc(serviceNames[slug]||slug)} →</a>`).join('');
  }

  function serviceRevisionPage(data){
    const callout=data.callout||'Call promptly when water or sewage is actively spreading, essential plumbing cannot be used, or waiting may increase property damage.';
    const decisionTitle=data.decisionTitle||'Choose the work that fits the confirmed condition.';
    const preparationTitle=data.preparationTitle||data.questionsTitle||'Helpful details to have ready when you call.';
    const propertyTitle=data.propertyTitle||'Service for homes, businesses, and managed properties.';
    const preparationItems=data.preparation||data.questions||[];
    const related=data.related||data.relatedSlugs||[];
    const rawPropertyCopy=Array.isArray(data.propertyTypes)?data.propertyTypes.map(item=>Array.isArray(item)?`${item[0]}: ${item[1]}`:item).join(' '):(data.propertyTypes||'Frost & Kretsch Plumbing serves residential, commercial, and managed properties across Macomb, Oakland, and Wayne counties.');
    const propertyCopy=rawPropertyCopy.replace(/ Every call is handled from the Frost & Kretsch Plumbing headquarters at 47212 Jefferson Ave, Chesterfield, MI 48047; service-area pages are not separate offices\./,' Service is coordinated through the Frost & Kretsch Plumbing headquarters in Chesterfield.');
    const supportImage=(data.supportImage||'team-crew-vans-wide-v16.jpg').replace(/^images\//,'');
    const decisionImage=(data.decisionImage||'team-crew-van-close-v16.jpg').replace(/^images\//,'');
    return `${header()}<main id="main">
      <section class="hero" style="--hero:url('${data.hero}');--hero-position:${data.heroPosition||'center 48%'}"><div class="wrap"><div class="hero-content"><div class="eyebrow">${esc(data.eyebrow)}</div><h1>${esc(data.h1)}</h1><p>${esc(data.lead)}</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>
      ${trustBar()}
      <section class="section"><div class="wrap service-intro-layout"><article class="article-copy"><div class="eyebrow">Start with the complete problem</div><h2>${esc(data.introTitle)}</h2>${paragraphList(data.paragraphs)}<div class="callout"><strong>Call promptly:</strong> ${esc(callout)}</div></article><aside class="service-alert-panel"><h3>Signs it is time to call</h3>${bulletList(data.warningSigns)}<div class="service-related-links"><h3>Related plumbing services</h3>${relatedLinks(related)}</div></aside></div></section>
      <section class="section section-alt"><div class="wrap service-options-layout"><figure class="service-options-visual"><img src="assets/images/${supportImage}" alt="Frost and Kretsch Plumbing service"></figure><div class="service-options-copy"><div class="eyebrow">Service options</div><h2>What the work may involve.</h2><p class="lead">The technician matches the equipment and repair plan to the property, the accessible system, and what the inspection confirms.</p>${serviceOptions(data.serviceOptions)}</div></div></section>
      <section class="section section-dark"><div class="wrap"><div class="section-head"><div><div class="eyebrow">What to expect</div><h2 class="section-title">A clear process from symptoms to next steps.</h2></div><p class="lead">You should understand what was checked, what was found, and why the proposed work fits the condition.</p></div>${steps(data.process)}</div></section>
      <section class="section"><div class="wrap split"><div class="split-copy"><div class="eyebrow">Making the right decision</div><h2>${esc(decisionTitle)}</h2>${paragraphList(data.decisionParagraphs)}${data.decisionBullets?.length?bulletList(data.decisionBullets):''}</div><div class="split-media"><img src="assets/images/${decisionImage}" alt="Frost and Kretsch Plumbing technician and service vehicle"></div></div></section>
      <section class="section section-alt"><div class="wrap service-prep-layout"><article class="article-copy"><div class="eyebrow">Prepare for the visit</div><h2>${esc(preparationTitle)}</h2>${data.preparationIntro?`<p>${esc(data.preparationIntro)}</p>`:''}${bulletList(preparationItems)}</article><aside class="service-contact-panel"><div class="eyebrow">Service base</div><h3>Chesterfield headquarters</h3><p>${esc(propertyCopy)}</p><address>Frost &amp; Kretsch Plumbing<br>${business.address}</address><a class="service-contact-phone" href="${business.phoneHref}">${business.phoneDisplay}</a><a href="mailto:${business.email}">${business.email}</a></aside></div></section>
      ${faq(data.faqs||[])}
      ${reviewsSection()}
      ${requestFormSection()}
      ${cta(data.cta||'Ready to talk through the plumbing problem?')}
    </main>${footer()}`;
  }

  const data=window.FKServiceRevisionData||{};
  Object.keys(data).forEach(slug=>{
    if(renderers[slug])renderers[slug]=()=>serviceRevisionPage(data[slug]);
  });

  const originalPrivacy=renderers.privacy;
  renderers.privacy=()=>originalPrivacy()
    .replace(/<div class="template-note"><strong>Review note:<\/strong>[\s\S]*?<\/div>/,'')
    .replace('Actual tools and cookie controls must be documented during staging integration.','Cookie and analytics controls may vary based on the services used on the website.');
  const originalTerms=renderers.terms;
  renderers.terms=()=>originalTerms().replace(/<div class="template-note"><strong>Review note:<\/strong>[\s\S]*?<\/div>/,'');

  const originalRenderPage=renderPage;
  renderPage=function renderCustomerPage(slug){
    originalRenderPage(slug);
    const walker=document.createTreeWalker(document.getElementById('app'),NodeFilter.SHOW_TEXT);
    const textNodes=[];
    while(walker.nextNode())textNodes.push(walker.currentNode);
    textNodes.forEach(node=>{node.nodeValue=node.nodeValue.replace(/service path/gi,'service plan');});
    document.querySelectorAll('.map-card small').forEach(note=>{
      if(/connected during staging/i.test(note.textContent))note.textContent='Serving Macomb, Oakland, and Wayne counties';
    });
    document.querySelectorAll('.form-note').forEach(note=>{
      if(/review only/i.test(note.textContent))note.remove();
    });
  };

  const originalReviewHub=renderReviewHubV4;
  renderReviewHubV4=function renderClientReviewHub(){
    originalReviewHub();
    const revisions={
      emergency:['Emergency Plumbing','24/7 help for active leaks, backups, failed sump systems, burst piping, and other urgent plumbing problems.','v1.4'],
      'drain-cleaning':['Drain Cleaning & Hydro Jetting','Practical guidance on cabling, hydro jetting, recurring clogs, camera inspection, and repair decisions.','v1.4'],
      'sewer-camera':['Sewer Cleaning & Camera Inspection','A customer-focused explanation of sewer cleaning, useful camera inspection, and evidence-based next steps.','v1.4'],
      'sewer-line':['Sewer Line Repair & Replacement','Clear comparisons of spot repair, trenchless work, excavation, replacement, and site planning.','v1.4'],
      'water-heater':['Water Heater Service','Detailed tank and tankless diagnosis, repair, replacement, sizing, installation, and maintenance guidance.','v1.5'],
      'sump-pump':['Sump Pump & Backup Protection','Pump testing, repair, replacement, discharge corrections, alarms, and backup planning.','v1.4'],
      'leak-pipe':['Leak Detection & Pipe Repair','Hidden-leak investigation, access planning, slab-leak decisions, pipe repair, and follow-up guidance.','v1.4'],
      'gas-line':['Gas Line Service','Safety-first gas piping evaluation, repair, appliance-line installation, testing, and inspection planning.','v1.4'],
      'water-treatment':['Water Softener & Filtration','Plain-language comparisons of softening, filtration, testing, equipment selection, and maintenance.','v1.4'],
      fixtures:['Fixture, Toilet, Kitchen & Bath','Detailed toilet, faucet, sink, vanity, shutoff, supply, drain, and fixture-installation guidance.','v1.4']
    };
    document.querySelectorAll('#review-grid .review-card').forEach(card=>{
      const slug=new URL(card.href).searchParams.get('slug');
      if(!revisions[slug])return;
      const [name,description,version]=revisions[slug];
      card.querySelector('small').textContent='Plumbing service';
      card.querySelector('h2').textContent=name;
      card.querySelector('p').textContent=description;
      card.querySelector('.version-badge').textContent=`${version} • Ready for review`;
    });
    const clientCards={
      home:['Homepage','Company page','Emergency, residential, commercial, drain, sewer, and full-service plumbing from the Chesterfield team.','v1.7'],
      architecture:['Website Pages','Website guide','A plain-language directory of the planned company, service, service-area, resource, and contact pages.','v1.5'],
      services:['Plumbing Services','Service overview','Choose plumbing help by symptom, system, property type, or urgency.','v1.8'],
      residential:['Residential Plumbing','Residential services','Home plumbing guidance covering fixtures, piping, equipment, drains, sewers, sump systems, and urgent problems.','v1.6'],
      commercial:['Commercial Plumbing','Commercial services','Plumbing support for businesses, facilities, multifamily buildings, and managed properties.','v1.6'],
      'service-areas':['Service Area','Service-area overview','Plumbing coverage across Macomb, Oakland, and Wayne counties from the Chesterfield headquarters.','v1.6'],
      chesterfield:['Chesterfield','Headquarters','Full-service plumbing from the Frost & Kretsch Plumbing headquarters in Chesterfield.','v1.5'],
      warren:['Warren','Service-area page','Plumbing guidance for Warren homes, businesses, and managed properties.','v1.4'],
      'sterling-heights':['Sterling Heights','Service-area page','Plumbing guidance for Sterling Heights homes, condominiums, businesses, and managed properties.','v1.4'],
      'clinton-township':['Clinton Township','Service-area page','Plumbing guidance for older corridors, newer subdivisions, businesses, and managed properties.','v1.4'],
      'st-clair-shores':['St. Clair Shores','Service-area page','Plumbing guidance for lakefront, canal-side, and inland properties.','v1.4'],
      troy:['Troy','Service-area page','Residential and commercial plumbing guidance for Troy properties.','v1.4'],
      'rochester-hills':['Rochester Hills','Service-area page','Plumbing guidance for established neighborhoods, newer homes, and larger properties.','v1.4'],
      southfield:['Southfield','Service-area page','Plumbing guidance for homes, offices, multifamily buildings, and managed properties.','v1.4'],
      'grosse-pointe':['Grosse Pointe Coverage','Service-area page','Confirm eligible plumbing service for a Grosse Pointe address from the Chesterfield team.','v1.4'],
      reviews:['Customer Reviews','Customer reviews','Live review cards from Chesterfield and Warren, presented separately by location.','v1.4'],
      'financing-coupons':['Financing & Coupons','Savings and payment options','Current plumbing offers, redemption guidance, and information about available payment options.','v1.3'],
      faq:['Plumbing FAQ','Customer resource','Helpful answers about emergencies, drains, sewers, equipment, repairs, scheduling, and service coverage.','v1.3'],
      blog:['Plumbing Advice & Resources','Customer resource','Practical plumbing articles organized around drains, sewers, equipment, repairs, and property care.','v1.3'],
      privacy:['Privacy Policy','Website policy','How Frost & Kretsch Plumbing may collect, use, protect, and share information.','v1.3'],
      terms:['Terms & Conditions','Website policy','Terms governing use of the Frost & Kretsch Plumbing website.','v1.3'],
      '404':['Page Not Found','Website page','Helpful links when a requested page cannot be found.','v1.3'],
      about:['About Frost & Kretsch','Company page','Company history, capabilities, leadership, service approach, and customer commitments.','v1.9'],
      contact:['Contact','Contact page','Call, email, or use the connected service-request form for the Chesterfield plumbing team.','v1.5'],
      application:['Careers & Application','Careers','Learn about working with Frost & Kretsch Plumbing and review the proposed employment-interest form.','v1.4']
    };
    document.querySelectorAll('#review-grid .review-card').forEach(card=>{
      const slug=new URL(card.href).searchParams.get('slug');
      if(!clientCards[slug])return;
      const [name,family,description,version]=clientCards[slug];
      card.querySelector('small').textContent=family;
      card.querySelector('h2').textContent=name;
      card.querySelector('p').textContent=description;
      card.querySelector('.version-badge').textContent=`${version} • Ready for review`;
    });
    document.querySelectorAll('#review-grid .review-card').forEach((card,index)=>{
      const pageNumber=String(index+1).padStart(2,'0');
      card.dataset.pageNumber=pageNumber;
      card.setAttribute('aria-label',`Page ${index+1}: ${card.querySelector('h2').textContent}`);
      card.insertAdjacentHTML('afterbegin',`<span class="review-page-number" aria-hidden="true">Page ${pageNumber}</span>`);
    });
  };
})();
