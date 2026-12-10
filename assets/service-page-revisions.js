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
    return `<section class="section review-section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Customer reviews</div><h2 class="section-title">Plumbing service customers recommend.</h2></div><div class="review-summary" aria-label="Google rating summary"><strong>4.7</strong><span>271 Google reviews</span><small>Frost &amp; Kretsch Plumbing in Chesterfield</small></div></div><div class="principle-grid"><article class="principle-card"><h3>Clear communication</h3><p>Customers consistently value knowing what the technician found, what work is recommended, and what to expect next.</p></article><article class="principle-card"><h3>Care around the property</h3><p>Respectful work areas, practical explanations, and attention to the surrounding home or business matter throughout the visit.</p></article><article class="principle-card"><h3>Help when problems are urgent</h3><p>Reviews frequently reflect the importance of reaching a plumbing team when a leak, backup, or equipment failure cannot wait.</p></article></div></div></section>`;
  };

  requestFormSection=function customerRequestFormSection(){
    return `<section class="section section-alt"><div class="wrap contact-layout"><div class="contact-form-panel"><div class="eyebrow">Request plumbing service</div><h2>Tell the team what is happening.</h2><p>For an urgent or actively damaging condition, call ${business.phoneDisplay} instead of waiting for an online response.</p><form class="contact-form" aria-label="Service request" onsubmit="return false"><div class="field-grid"><label>First name <span aria-hidden="true">*</span><input type="text" autocomplete="given-name" required></label><label>Last name <span aria-hidden="true">*</span><input type="text" autocomplete="family-name" required></label><label>Phone <span aria-hidden="true">*</span><input type="tel" autocomplete="tel" required></label><label>Email <span aria-hidden="true">*</span><input type="email" autocomplete="email" required></label></div><label>How can we help? <span aria-hidden="true">*</span><textarea rows="5" required></textarea></label><label class="consent-field"><input type="checkbox"> I agree to receive service-related text messages. Message and data rates may apply.</label><button class="btn btn-primary" type="submit">Request service</button></form></div><aside class="contact-sidebar"><div class="sidebar-card"><div class="eyebrow">Call any time</div><h2>${business.phoneDisplay}</h2><p>24/7 emergency plumbing help for homes and businesses across Macomb, Oakland, and Wayne counties.</p><a class="btn btn-primary" href="${business.phoneHref}">Call now</a></div></aside></div></section>`;
  };

  footer=function customerFooter(){
    return `<footer class="site-footer"><div class="wrap"><div class="footer-main"><div class="footer-brand"><div class="footer-logo-panel"><img src="assets/images/official-primary-horizontal-transparent.png" alt="Frost &amp; Kretsch Plumbing"></div><p>Residential, commercial, drain, sewer, water-heater, and emergency plumbing across Macomb, Oakland, and Wayne counties.</p><a class="footer-phone" href="${business.phoneHref}">${business.phoneDisplay}</a></div><nav class="footer-col" aria-label="Footer services"><h3>Services</h3><a href="${pageUrl('services')}">All plumbing services</a><a href="${pageUrl('emergency')}">24-hour emergency plumbing</a><a href="${pageUrl('drain-cleaning')}">Drain cleaning &amp; hydro jetting</a><a href="${pageUrl('sewer-camera')}">Sewer &amp; camera inspection</a><a href="${pageUrl('commercial')}">Commercial plumbing</a></nav><nav class="footer-col" aria-label="Footer company links"><h3>Company</h3><a href="${pageUrl('about')}">About</a><a href="${pageUrl('service-areas')}">Service area</a><a href="${pageUrl('financing-coupons')}">Financing &amp; coupons</a><a href="${pageUrl('faq')}">FAQ</a><a href="${pageUrl('blog')}">Blog</a><a href="${pageUrl('contact')}">Contact</a></nav></div><div class="footer-legal"><span>© 2026 Frost &amp; Kretsch Plumbing</span><span class="footer-policy-links"><a href="${pageUrl('privacy')}">Privacy</a><a href="${pageUrl('terms')}">Terms &amp; Conditions</a></span><span>Serving Macomb, Oakland, and Wayne counties</span><span>Designed by Blue Nova Marketing</span></div></div></footer>`;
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

  const serviceDecisionGuides={
    emergency:{
      title:'Know when the problem needs immediate help.',
      lead:'Some plumbing problems can be scheduled. Others can damage the property, contaminate occupied areas, or remove essential plumbing if they are allowed to continue.',
      cards:[
        ['Call immediately','Active water release, sewage entering the property, a burst pipe, a failed sump pump during rising water, a gas odor, or loss of all essential fixtures should be treated as urgent. Move away from electrical, gas, or contaminated-water hazards and call from a safe area.'],
        ['Same-day attention','A contained leak, a toilet that will not stop running, a rapidly worsening drain, or a water heater that has stopped working may still need prompt service even when the property is not actively flooding. Explain what is usable and what is getting worse.'],
        ['Planned repair','A slow drip, aging shutoff, recurring but inactive symptom, or fixture upgrade can usually be scheduled after the team understands the property, access, and repair history. Do not wait if the condition changes or begins spreading.']
      ]
    },
    'drain-cleaning':{
      title:'Match the cleaning method to the blockage and the pipe.',
      lead:'Drain cabling and hydro jetting solve different problems. The useful choice depends on where the restriction is, what is causing it, the condition of the piping, and whether the same drain has failed before.',
      cards:[
        ['Fixture or branch drain','One slow sink, tub, shower, or floor drain may point to a local trap or branch restriction. The technician checks which fixtures are affected before assuming the main sewer is involved.'],
        ['Cabling or mechanical clearing','A cable can open many common stoppages and help restore flow. It does not automatically remove every deposit from the pipe wall, and recurring blockages may need a wider inspection.'],
        ['Hydro jetting eligibility','High-pressure water can remove grease, sludge, roots, and buildup when the pipe condition and access support it. Camera findings, cleanout access, material, and known damage help determine whether jetting is appropriate.']
      ]
    },
    'sewer-camera':{
      title:'Use cleaning, camera inspection, and repair for the right purpose.',
      lead:'A sewer camera is most useful when the line is open enough to inspect and the findings are connected to the symptoms, access points, and location of the problem.',
      cards:[
        ['Cleaning restores access','Heavy blockage or standing water can prevent a useful view. The line may need to be cleared before the camera can document pipe material, joints, offsets, roots, deposits, or visible damage.'],
        ['The camera documents conditions','A camera can show visible pipe conditions and help locate an accessible section of the line. It cannot see through soil or prove the condition of material hidden behind deposits or standing water.'],
        ['Repair follows evidence','Recurring backups do not automatically require replacement. Cleaning history, camera findings, line location, pipe condition, access, and the pattern of failure guide whether maintenance, spot repair, trenchless work, or excavation makes sense.']
      ]
    },
    'sewer-line':{
      title:'Plan the full sewer project—not only the pipe repair.',
      lead:'Sewer-line work depends on the damaged section, pipe material, depth, route, access, nearby utilities, surface restoration, and whether a trenchless method is technically suitable.',
      cards:[
        ['Trenchless eligibility','Lining or pipe-bursting may reduce open excavation, but bends, collapsed sections, offsets, diameter changes, connection points, access, and existing material can limit the available method.'],
        ['Excavation and access','Traditional excavation may be required when the line is collapsed, badly offset, inaccessible, or unsuitable for trenchless work. The plan should identify equipment access, utility marking, spoil handling, and protection of nearby surfaces.'],
        ['Restoration and responsibility','Ask what plumbing work, permits, inspection, backfill, concrete, pavement, landscaping, or interior restoration is included. The final scope should separate confirmed pipe work from owner or third-party restoration.']
      ]
    },
    'water-heater':{
      title:'Compare the complete hot-water system.',
      lead:'A tank or tankless unit must fit the property’s demand, utilities, venting, drainage, water quality, available space, and maintenance expectations.',
      cards:[
        ['Capacity and recovery','Sizing begins with simultaneous demand, fixture use, occupancy, and recovery needs. A larger tank or higher input is not automatically the best fit if the utilities, venting, or space cannot support it.'],
        ['Tank versus tankless','Tank systems store hot water and depend on recovery rate. Tankless systems heat on demand but may require gas, electrical, venting, condensate, or water-treatment changes. The existing installation should be checked before comparing equipment.'],
        ['Maintenance and warranty','Flushing, scale control, anode inspection, filter service, and manufacturer requirements vary by system and water conditions. Ask what routine care protects performance and what registration or maintenance the warranty requires.']
      ]
    },
    'sump-pump':{
      title:'Build protection around the pump, power, and discharge path.',
      lead:'A sump system is only dependable when the basin, primary pump, check valve, discharge route, power source, alarm, and backup plan work together.',
      cards:[
        ['Primary pump and sizing','Pump capacity should match basin inflow and the vertical and horizontal lift required to discharge water. Short cycling, continuous running, vibration, or failure to empty the basin can point to equipment, switch, check-valve, or discharge problems.'],
        ['Battery or water-powered backup','A battery backup can operate during many power failures but requires battery testing and replacement. Water-powered options depend on compatible municipal water conditions and installation requirements. The right backup depends on the property and available utilities.'],
        ['Discharge and routine testing','Frozen, blocked, disconnected, or poorly routed discharge piping can defeat a working pump. Test the system before wet seasons, confirm the alarm, inspect visible connections, and keep the discharge outlet clear without entering unsafe areas.']
      ]
    },
    'leak-pipe':{
      title:'Use the least disruptive method that can answer the right question.',
      lead:'Water can travel away from its source. Leak detection combines the symptom, meter behavior, pressure, fixture isolation, moisture patterns, pipe routing, and focused testing before access is recommended.',
      cards:[
        ['Isolation and pressure testing','Meter checks, fixture isolation, valve tests, and pressure behavior can help separate a supply leak from a drain, fixture, appliance, or exterior-water problem. Results must be interpreted around the property’s actual piping.'],
        ['Moisture, acoustic, and thermal tools','Moisture meters, listening equipment, and thermal or infrared imaging may narrow a search area when conditions support them. They show patterns and temperature differences—not a guaranteed photograph of the exact failed pipe.'],
        ['Slab and concealed-pipe access','A suspected slab or concealed leak may require line tracing, sectional testing, or a focused opening. The repair plan should explain why access is needed, what pipe is affected, and whether rerouting or a localized repair is practical.']
      ]
    },
    'gas-line':{
      title:'Coordinate the piping, appliance load, testing, and inspection.',
      lead:'Gas piping work must fit the connected appliances, total demand, pipe size and route, shutoff arrangement, regulator conditions, and applicable permit or inspection requirements.',
      cards:[
        ['Utility versus plumber responsibility','If gas service is interrupted or a leak is suspected, the utility may control the meter or service side while a licensed plumber addresses customer-owned piping. Leave the area and contact the utility or emergency services if you smell gas.'],
        ['Sizing and routing','Adding an appliance can require more than extending a nearby line. Total connected load, developed length, pressure, pipe material, shutoffs, sediment traps, exterior exposure, and equipment requirements affect the route and size.'],
        ['Testing and approval','New or repaired piping may require pressure testing, permits, inspection, and coordination before service is restored. The scope should identify the piping included and any appliance, utility, or inspection work handled by others.']
      ]
    },
    'water-treatment':{
      title:'Choose treatment from the water condition—not the equipment label.',
      lead:'Hardness, iron, odor, sediment, chlorine, taste, staining, and drinking-water concerns are different problems and may require different testing and treatment methods.',
      cards:[
        ['Test and identify the concern','A useful recommendation starts with the water source, observed symptoms, household demand, existing equipment, and appropriate test information. One device does not remove every mineral or contaminant.'],
        ['Softening, filtration, and reverse osmosis','Softeners address hardness through ion exchange. Whole-home filters target selected sediment, taste, odor, or other conditions. Reverse osmosis is generally a point-of-use drinking-water option with separate flow and maintenance considerations.'],
        ['Sizing and ongoing ownership','Flow rate, household size, plumbing space, drain access, bypass arrangement, salt use, filter intervals, sanitizing, and replacement parts affect long-term performance. Ask what maintenance the selected system will require.']
      ]
    },
    fixtures:{
      title:'Treat kitchen plumbing as a connected system.',
      lead:'The kitchen sink, faucet, shutoffs, supply tubes, drain, disposal, dishwasher, refrigerator line, and cabinet surfaces are close together, so one symptom can have several possible sources.',
      cards:[
        ['Sink drainage and recurring clogs','Slow drainage may involve the trap, branch line, disposal connection, venting, or a wider drain problem. Note whether both bowls, the dishwasher, or nearby fixtures are affected and whether the problem returns after cleaning.'],
        ['Under-sink leaks','Water under a sink can come from the faucet, rim, sprayer, supply line, shutoff, disposal, basket strainer, trap, dishwasher hose, or drain connection. Drying the cabinet and observing when moisture returns can help narrow the source safely.'],
        ['Fixtures, appliances, and remodels','Faucet, disposal, dishwasher, ice-maker, sink, and shutoff work must match the existing water and drain connections. Remodels may also involve rough-in location, cabinet clearance, countertop openings, venting, and coordination with other trades.']
      ]
    }
  };

  function serviceDecisionGuide(slug){
    const guide=serviceDecisionGuides[slug];
    if(!guide)return '';
    return `<section class="section section-alt service-decision-guide"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Practical planning details</div><h2 class="section-title">${esc(guide.title)}</h2></div><p class="lead">${esc(guide.lead)}</p></div><div class="principle-grid">${guide.cards.map(([title,copy])=>`<article class="principle-card"><h3>${esc(title)}</h3><p>${esc(copy)}</p></article>`).join('')}</div></div></section>`;
  }

  function serviceRevisionPage(data,slug){
    const callout=data.callout||'Call promptly when water or sewage is actively spreading, essential plumbing cannot be used, or waiting may increase property damage.';
    const decisionTitle=data.decisionTitle||'Choose the work that fits the confirmed condition.';
    const preparationTitle=data.preparationTitle||data.questionsTitle||'Helpful details to have ready when you call.';
    const propertyTitle=data.propertyTitle||'Service for homes, businesses, and managed properties.';
    const preparationItems=data.preparation||data.questions||[];
    const related=data.related||data.relatedSlugs||[];
    const rawPropertyCopy=Array.isArray(data.propertyTypes)?data.propertyTypes.map(item=>Array.isArray(item)?`${item[0]}: ${item[1]}`:item).join(' '):(data.propertyTypes||'Frost & Kretsch Plumbing serves residential, commercial, and managed properties across Macomb, Oakland, and Wayne counties.');
    const propertyCopy=rawPropertyCopy
      .replace(/ Every call is handled from the Frost & Kretsch Plumbing headquarters at 47212 Jefferson Ave, Chesterfield, MI 48047; service-area pages are not separate offices\./,'')
      .replace(/ Service is coordinated through the Frost & Kretsch Plumbing headquarters in Chesterfield\./,'')
      .trim();
    const supportImage=(data.supportImage||'team-crew-vans-wide-v16.jpg').replace(/^images\//,'');
    const decisionImage=(data.decisionImage||'team-crew-van-close-v16.jpg').replace(/^images\//,'');
    return `${header()}<main id="main">
      <section class="hero" style="--hero:url('${data.hero}');--hero-position:${data.heroPosition||'center 48%'}"><div class="wrap"><div class="hero-content"><div class="eyebrow">${esc(data.eyebrow)}</div><h1>${esc(data.h1)}</h1><p>${esc(data.lead)}</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>
      ${trustBar()}
      <section class="section"><div class="wrap service-intro-layout"><article class="article-copy"><div class="eyebrow">Start with the complete problem</div><h2>${esc(data.introTitle)}</h2>${paragraphList(data.paragraphs)}<div class="callout"><strong>Call promptly:</strong> ${esc(callout)}</div></article><aside class="service-alert-panel"><h3>Signs it is time to call</h3>${bulletList(data.warningSigns)}<div class="service-related-links"><h3>Related plumbing services</h3>${relatedLinks(related)}</div></aside></div></section>
      <section class="section section-alt"><div class="wrap service-options-layout"><figure class="service-options-visual"><img src="assets/images/${supportImage}" alt="Frost and Kretsch Plumbing service"></figure><div class="service-options-copy"><div class="eyebrow">Service options</div><h2>What the work may involve.</h2><p class="lead">The technician matches the equipment and repair plan to the property, the accessible system, and what the inspection confirms.</p>${serviceOptions(data.serviceOptions)}</div></div></section>
      <section class="section section-dark"><div class="wrap"><div class="section-head"><div><div class="eyebrow">What to expect</div><h2 class="section-title">A clear process from symptoms to next steps.</h2></div><p class="lead">You should understand what was checked, what was found, and why the proposed work fits the condition.</p></div>${steps(data.process)}</div></section>
      <section class="section"><div class="wrap split"><div class="split-copy"><div class="eyebrow">Making the right decision</div><h2>${esc(decisionTitle)}</h2>${paragraphList(data.decisionParagraphs)}${data.decisionBullets?.length?bulletList(data.decisionBullets):''}</div><div class="split-media"><img src="assets/images/${decisionImage}" alt="Frost and Kretsch Plumbing technician and service vehicle"></div></div></section>
      ${serviceDecisionGuide(slug)}
      <section class="section section-alt"><div class="wrap"><article class="article-copy"><div class="eyebrow">Prepare for the visit</div><h2>${esc(preparationTitle)}</h2>${data.preparationIntro?`<p>${esc(data.preparationIntro)}</p>`:''}${bulletList(preparationItems)}<h3>${esc(propertyTitle)}</h3><p>${esc(propertyCopy)}</p></article></div></section>
      ${faq(data.faqs||[])}
      ${reviewsSection()}
      ${cta(data.cta||'Ready to talk through the plumbing problem?')}
    </main>${footer()}`;
  }

  const data=window.FKServiceRevisionData||{};
  Object.keys(data).forEach(slug=>{
    if(renderers[slug])renderers[slug]=()=>serviceRevisionPage(data[slug],slug);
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
    document.querySelectorAll('#review-grid .review-card').forEach(card=>{
      if(new URL(card.href).searchParams.get('slug')==='reviews')card.remove();
    });
    const statusCount=document.querySelector('.review-status-summary .status-changed');
    if(statusCount)statusCount.textContent='34 pages ready for review';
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
      home:['Homepage','Company page','Emergency, residential, commercial, drain, sewer, and full-service plumbing.','v1.8'],
      architecture:['Website Pages','Website guide','A plain-language directory of the planned company, service, service-area, resource, and contact pages.','v1.5'],
      services:['Plumbing Services','Service overview','Choose plumbing help by symptom, system, property type, or urgency.','v1.8'],
      residential:['Residential Plumbing','Residential services','Home plumbing guidance covering fixtures, piping, equipment, drains, sewers, sump systems, and urgent problems.','v1.6'],
      commercial:['Commercial Plumbing','Commercial services','Plumbing support for businesses, facilities, multifamily buildings, and managed properties.','v1.6'],
      'service-areas':['Service Area','Service-area overview','Plumbing coverage across Macomb, Oakland, and Wayne counties.','v1.7'],
      chesterfield:['Chesterfield','Location page','Full-service plumbing for Chesterfield homes, businesses, and managed properties.','v1.6'],
      warren:['Warren','Service-area page','Plumbing guidance for Warren homes, businesses, and managed properties.','v1.4'],
      'sterling-heights':['Sterling Heights','Service-area page','Plumbing guidance for Sterling Heights homes, condominiums, businesses, and managed properties.','v1.4'],
      'clinton-township':['Clinton Township','Service-area page','Plumbing guidance for older corridors, newer subdivisions, businesses, and managed properties.','v1.4'],
      'st-clair-shores':['St. Clair Shores','Service-area page','Plumbing guidance for lakefront, canal-side, and inland properties.','v1.4'],
      troy:['Troy','Service-area page','Residential and commercial plumbing guidance for Troy properties.','v1.4'],
      'rochester-hills':['Rochester Hills','Service-area page','Plumbing guidance for established neighborhoods, newer homes, and larger properties.','v1.4'],
      southfield:['Southfield','Service-area page','Plumbing guidance for homes, offices, multifamily buildings, and managed properties.','v1.4'],
      'grosse-pointe':['Grosse Pointe Coverage','Service-area page','Confirm eligible plumbing service for a Grosse Pointe address.','v1.5'],
      'financing-coupons':['Financing & Coupons','Savings and payment options','Current plumbing offers, redemption guidance, and information about available payment options.','v1.3'],
      faq:['Plumbing FAQ','Customer resource','Helpful answers about emergencies, drains, sewers, equipment, repairs, scheduling, and service coverage.','v1.3'],
      blog:['Plumbing Advice & Resources','Customer resource','Practical plumbing articles organized around drains, sewers, equipment, repairs, and property care.','v1.3'],
      privacy:['Privacy Policy','Website policy','How Frost & Kretsch Plumbing may collect, use, protect, and share information.','v1.3'],
      terms:['Terms & Conditions','Website policy','Terms governing use of the Frost & Kretsch Plumbing website.','v1.3'],
      '404':['Page Not Found','Website page','Helpful links when a requested page cannot be found.','v1.3'],
      about:['About Frost & Kretsch','Company page','Company history, capabilities, leadership, service approach, and customer commitments.','v1.9'],
      contact:['Contact','Contact page','Call or use the connected service-request form to reach the plumbing team.','v1.6'],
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
