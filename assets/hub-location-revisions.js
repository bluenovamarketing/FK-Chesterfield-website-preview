(function () {
  const serviceName = slug => {
    const item = serviceInventory.find(([key]) => key === slug);
    return item ? item[1] : slug;
  };

  const serviceLinks = slugs => slugs.map(slug => (
    `<a href="${servicePageUrl(slug)}">${esc(serviceName(slug))} →</a>`
  )).join('');

  const serviceGrid = slugs => slugs.map((slug, index) => {
    const item = serviceInventory.find(([key]) => key === slug);
    if (!item) return '';
    const [, name, description] = item;
    return `<a class="service-link" href="${servicePageUrl(slug)}"><span class="service-icon">${String(index + 1).padStart(2, '0')}</span><span><b>${esc(name)}</b><span>${esc(description)}</span></span></a>`;
  }).join('');

  const processCards = items => `<div class="process">${items.map(([title, copy]) => (
    `<div class="step"><h3>${esc(title)}</h3><p>${esc(copy)}</p></div>`
  )).join('')}</div>`;

  const reviewProof = () => `<section class="section review-section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Customer reviews</div><h2 class="section-title">Plumbing service backed by local customer feedback.</h2></div><div class="review-summary" aria-label="Google rating summary"><strong>4.7</strong><span>271 Google reviews</span><small>Chesterfield headquarters profile</small></div></div><p class="lead">Read feedback connected to the same plumbing team that serves customers across Macomb, Oakland, and Wayne counties.</p></div></section>`;

  footer = () => `<footer class="site-footer"><div class="wrap"><div class="footer-main"><div class="footer-brand"><div class="footer-logo-panel"><img src="assets/images/official-primary-horizontal-transparent.png" alt="Frost &amp; Kretsch Plumbing"></div><p>Residential, commercial, sewer, drain, and 24/7 emergency plumbing service across Macomb, Oakland, and Wayne counties.</p><a class="footer-phone" href="${business.phoneHref}">${business.phoneDisplay}</a></div><nav class="footer-col" aria-label="Footer services"><h3>Services</h3><a href="${pageUrl('residential')}">Residential plumbing</a><a href="${pageUrl('commercial')}">Commercial plumbing</a><a href="${pageUrl('sewer-camera')}">Sewer &amp; drain</a><a href="${pageUrl('emergency')}">Emergency plumbing</a></nav><nav class="footer-col" aria-label="Footer company links"><h3>Company</h3><a href="${pageUrl('about')}">About</a><a href="${pageUrl('service-areas')}">Service areas</a><a href="${pageUrl('reviews')}">Reviews</a><a href="${pageUrl('contact')}">Contact</a></nav></div><div class="footer-legal"><span>© 2026 Frost &amp; Kretsch Plumbing, Inc.</span><span class="footer-policy-links"><a href="${pageUrl('privacy')}">Privacy</a><a href="${pageUrl('terms')}">Terms &amp; Conditions</a><a href="${pageUrl('architecture')}">Sitemap</a></span><span>Designed by <a href="https://bluenovamarketing.com/" target="_blank" rel="noopener">Blue Nova Marketing</a></span></div></div></footer>`;

  const footerWithBlog = footer;
  footer = () => footerWithBlog().replace(
    `<a href="${pageUrl('about')}">About</a>`,
    `<a href="${pageUrl('about')}">About</a><a href="${pageUrl('blog')}">Blog</a>`
  );

  const urgentCallout = () => `<div class="callout"><strong>Call now for an urgent condition:</strong> active water release, sewage entering the property, burst piping, a failed sump system during rising water, or loss of essential plumbing. Avoid electrical hazards, contaminated water, and unsafe access while you wait.</div>`;

  const allCoreSlugs = ['emergency', 'drain-cleaning', 'sewer-camera', 'sewer-line', 'water-heater', 'sump-pump', 'leak-pipe', 'gas-line', 'water-treatment', 'fixtures', 'backflow', 'commercial'];
  const residentialSlugs = ['emergency', 'drain-cleaning', 'sewer-camera', 'sewer-line', 'water-heater', 'sump-pump', 'leak-pipe', 'gas-line', 'water-treatment', 'fixtures'];
  const commercialSlugs = ['emergency', 'drain-cleaning', 'sewer-camera', 'sewer-line', 'water-heater', 'leak-pipe', 'gas-line', 'water-treatment', 'fixtures', 'backflow'];
  const locationServiceSlugs = ['emergency', 'drain-cleaning', 'sewer-camera', 'sewer-line', 'water-heater', 'sump-pump', 'leak-pipe', 'fixtures'];

  function websitePagesOverview() {
    const pageGroups = [
      ['Main pages', [
        ['Home', 'home'], ['About', 'about'], ['Contact Us', 'contact'],
        ['Frequently Asked Questions', 'faq'], ['Plumbing Blog', 'blog']
      ]],
      ['Choose a plumbing service', [
        ['All Plumbing Services', 'services'], ['Residential Plumbing', 'residential'], ['Commercial Plumbing', 'commercial'],
        ['24-Hour Emergency Plumbing', 'emergency'], ['Drain Cleaning & Hydro Jetting', 'drain-cleaning'],
        ['Sewer Cleaning & Camera Inspection', 'sewer-camera'], ['Sewer Line Repair & Replacement', 'sewer-line'],
        ['Water Heater Service', 'water-heater'], ['Sump Pump & Battery Backup', 'sump-pump'],
        ['Leak Detection & Pipe Repair', 'leak-pipe'], ['Gas Line Service', 'gas-line'],
        ['Water Softener & Filtration', 'water-treatment'], ['Kitchen, Bath, Toilet & Fixture Plumbing', 'fixtures'], ['Backflow Testing & Prevention', 'backflow']
      ]],
      ['Service areas', [
        ['Service Area Overview', 'service-areas'], ['Chesterfield', 'chesterfield'], ['Warren', 'warren'],
        ['Sterling Heights', 'sterling-heights'], ['Clinton Township', 'clinton-township'], ['St. Clair Shores', 'st-clair-shores'],
        ['Troy', 'troy'], ['Rochester Hills', 'rochester-hills'], ['Southfield', 'southfield'], ['Grosse Pointe', 'grosse-pointe']
      ].concat((window.FKNewCitySlugs || []).map(slug => [locationPages[slug].city, slug]))],
      ['Website information', [
        ['Privacy Policy', 'privacy'], ['Terms & Conditions', 'terms'], ['Careers & Application', 'application']
      ]]
    ];

    return `${header()}<main id="main"><section class="simple-hero"><div class="wrap"><div class="eyebrow">Frost &amp; Kretsch Plumbing</div><h1>Website Pages</h1><p>Use this page to move through the complete website by customer need, plumbing service, or community.</p></div></section><section class="section"><div class="wrap"><div class="architecture-grid">${pageGroups.map(([title, pages]) => `<article class="architecture-card"><h2>${esc(title)}</h2><ul>${pages.map(([name, slug]) => `<li><a class="text-link" href="${pageUrl(slug)}">${esc(name)}</a></li>`).join('')}</ul></article>`).join('')}</div></div></section>${cta('Need help choosing a page or service?')}</main>${footer()}`;
  }

  function servicesRevision() {
    const problems = [
      ['Water is actively leaking', 'Call for emergency plumbing and describe the source, affected rooms, shutoff status, and whether water is still spreading.', 'emergency'],
      ['One drain is slow or clogged', 'Drain cleaning can address a fixture or branch blockage and identify whether a larger line is involved.', 'drain-cleaning'],
      ['Several fixtures are backing up', 'Sewer cleaning and camera inspection can restore flow and document why the problem keeps returning.', 'sewer-camera'],
      ['Hot water is unreliable', 'Water-heater service covers tank and tankless diagnosis, repair, replacement, and installation planning.', 'water-heater'],
      ['Water appears without a visible source', 'Leak detection narrows the affected line before a focused repair or reroute is planned.', 'leak-pipe'],
      ['The basement sump system is unreliable', 'Sump-pump service addresses the pump, float, basin, check valve, discharge, alarm, and backup plan.', 'sump-pump']
    ];
    return `${header()}<main id="main"><section class="hero" style="--hero:url('images/dsc09358.webp');--hero-position:center 48%"><div class="wrap"><div class="hero-content"><div class="eyebrow">Residential • commercial • emergency</div><h1>Plumbing services across Macomb, Oakland, and Wayne counties.</h1><p>Start with what you see, hear, smell, or cannot use. Frost &amp; Kretsch Plumbing will help connect the symptoms to the right service.</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>${trustBar()}<section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Choose by symptom</div><h2 class="section-title">Not sure which plumber to request?</h2></div><p class="lead">Describe every affected fixture or area. Problems that appear together often share the same drain, supply, equipment, or underground line.</p></div><div class="principle-grid">${problems.map(([title, copy, slug]) => `<article class="principle-card"><h3>${esc(title)}</h3><p>${esc(copy)}</p><a class="text-link" href="${servicePageUrl(slug)}">See this service</a></article>`).join('')}</div></div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Complete plumbing service</div><h2 class="section-title">Explore every service.</h2></div><p class="lead">Each page explains warning signs, the work involved, service decisions, and what to expect when you call.</p></div><div class="service-grid">${serviceGrid(allCoreSlugs)}</div></div></section><section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Homes, businesses, and managed properties</div><h2>The service plan should fit the property.</h2><p>Frost &amp; Kretsch Plumbing works in single-family homes, condominiums, multifamily buildings, offices, restaurants, retail spaces, facilities, and managed properties. Access, shutoffs, occupied areas, finished surfaces, building rules, and operating hours can all affect how the work is prepared.</p><p>When scheduling, share the property type, exact address, best on-site contact, every affected fixture or system, and any access or shutdown restrictions. For recurring problems, mention previous repairs, cleaning, camera findings, or equipment history.</p>${urgentCallout()}</article><aside class="sidebar"><div class="sidebar-card"><h3>Helpful details to share</h3><p>Where the problem appears</p><p>When it began</p><p>Every fixture or area affected</p><p>Whether water or sewage is spreading</p><p>Previous repairs or recurring symptoms</p></div><div class="sidebar-card"><h3>Chesterfield headquarters</h3><p>${business.address}</p><a href="${business.phoneHref}">${business.phoneDisplay}</a></div></aside></div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">What to expect</div><h2 class="section-title">A practical path from symptoms to completed work.</h2></div></div>${processCards([['Tell us what is happening', 'Share the address, affected fixtures, timing, urgency, and property type so the team can prepare the right service path.'], ['Inspect the connected system', 'The technician evaluates the visible problem, related piping or equipment, access, and conditions that may have contributed to the failure.'], ['Review the options', 'Repair, cleaning, inspection, replacement, testing, or excavation is recommended around what the evaluation confirms.'], ['Complete and verify the work', 'The completed service is checked, and the technician explains operation, maintenance, or remaining conditions that still need attention.']])}</div></section>${faq([['Do you provide 24-hour plumbing service?', 'Yes. Call the main number at any hour for active leaks, sewage backups, burst piping, failed sump systems, loss of essential plumbing, and other urgent conditions.'], ['Do you serve both homes and businesses?', 'Yes. Frost & Kretsch Plumbing provides residential and commercial plumbing service for homes, businesses, facilities, multifamily properties, and managed buildings.'], ['What if I do not know which service I need?', 'Call and describe the complete symptom, every fixture or area affected, and when the problem began. The team will help identify the appropriate first step.'], ['Where do you provide service?', 'Frost & Kretsch Plumbing serves properties across Macomb, Oakland, and Wayne counties from the Chesterfield headquarters. Call with the exact address to confirm coverage.']])}${reviewProof()}${cta()}</main>${footer()}`;
  }

  function residentialRevision() {
    return `${header()}<main id="main"><section class="hero" style="--hero:url('images/residential-uniform-v3.png');--hero-position:center 48%"><div class="wrap"><div class="hero-content"><div class="eyebrow">Residential plumbing services</div><h1>Residential plumbing services for Southeast Michigan homes.</h1><p>Emergency, drain, sewer, water-heater, sump-pump, pipe, gas-line, water-treatment, and fixture plumbing across Macomb, Oakland, and Wayne counties.</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>${trustBar()}<section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Start with the symptoms</div><h2>One visible problem may involve a connected system.</h2><p>A dripping fixture may involve a worn component, shutoff, supply connector, pressure condition, or damaged pipe. A slow drain may be isolated to one trap or branch, while several changing fixtures can point toward the main sewer. Water around a mechanical room may come from piping, a water heater, drainage, or the sump system.</p><p>Tell the team where the condition appears, when it started, whether it has happened before, and every fixture or room affected. Those details help distinguish a focused repair from a wider drainage, pressure, equipment, or piping concern.</p><h2>Common reasons homeowners call</h2><ul><li>Active leaks, burst piping, failed valves, and no usable water</li><li>Slow drains, recurring clogs, and sewer backups</li><li>No hot water, leaking tanks, or replacement planning</li><li>Sump-pump, discharge, alarm, and battery-backup concerns</li><li>Hidden moisture, slab-leak symptoms, and damaged piping</li><li>Toilet, faucet, kitchen, bathroom, gas-line, and water-treatment needs</li></ul>${urgentCallout()}</article><aside class="sidebar"><div class="sidebar-card"><h3>Prepare for the visit</h3><p>Property address and best contact</p><p>Every affected room or fixture</p><p>Visible water, sewage, odor, or noise</p><p>Recent remodeling or prior repairs</p><p>Equipment model information when safely available</p></div><div class="sidebar-card"><h3>Need help choosing?</h3><a class="btn btn-primary btn-small" href="${business.phoneHref}">${business.phoneDisplay}</a></div></aside></div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Residential services</div><h2 class="section-title">Choose the service that matches the problem.</h2></div><p class="lead">If several systems are involved, call with the complete symptom rather than trying to choose one category.</p></div><div class="service-grid">${serviceGrid(residentialSlugs)}</div></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Respect for the home</div><h2 class="section-title">Plan the work around access, finishes, and the people living there.</h2></div></div>${processCards([['Protect the immediate area', 'Identify active water, sewage, electrical, gas, and access risks before work begins.'], ['Trace the source', 'Evaluate the affected fixture or equipment along with connected piping, drains, shutoffs, or discharge routes.'], ['Explain the repair choice', 'Review why repair, cleaning, replacement, testing, or opening a finished surface is being recommended.'], ['Test before completion', 'Check operation and visible connections, then explain maintenance or restoration that remains.']])}</div></section><section class="section section-alt"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Homes of different ages</div><h2>Plumbing access changes from one property to the next.</h2><p>Older homes may contain several generations of supply and drain materials. Newer homes can have finished basements, long branch runs, high-efficiency equipment, and carefully finished surfaces that require a focused access plan. Condominiums may add shared lines, association rules, and responsibility boundaries.</p><p>Frost &amp; Kretsch Plumbing serves detached homes, condominiums, townhomes, multifamily properties, and owner-occupied or managed residences. Share any known building rules, common plumbing, previous work, or access limitations when scheduling.</p></article><aside class="sidebar"><div class="sidebar-card"><h3>Service base</h3><p>${business.address}</p><a href="${pageUrl('service-areas')}">Explore service coverage →</a></div></aside></div></section>${faq([['Do you provide emergency residential plumbing service?', 'Yes. Call the main number at any time for urgent plumbing help. Dispatch timing depends on location, active calls, access, and the condition reported.'], ['Can you help when several drains or fixtures are affected?', 'Yes. Shared symptoms may point toward a branch drain, main sewer, pressure condition, water source, or equipment problem and should be described together.'], ['Do you repair water heaters and sump pumps?', 'Yes. Residential service includes tank and tankless water heaters, sump pumps, alarms, backup systems, discharge lines, and connected piping.'], ['Do you work in condominiums or managed homes?', 'Yes. Share any association, access, shutoff, or property-management requirements when scheduling.']])}${reviewProof()}${cta('Request residential plumbing service')}</main>${footer()}`;
  }

  function commercialRevision() {
    return `${header()}<main id="main"><section class="hero" style="--hero:url('images/commercial-hero-v4.png');--hero-position:center 42%"><div class="wrap"><div class="hero-content"><div class="eyebrow">Commercial plumbing services</div><h1>Commercial plumbing services in Macomb, Oakland, and Wayne counties.</h1><p>Responsive service for businesses, facilities, multifamily buildings, managed properties, and high-use plumbing systems across Macomb, Oakland, and Wayne counties.</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>${trustBar()}<section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Plumbing that affects operations</div><h2>The service plan must fit the building and the people using it.</h2><p>Commercial plumbing can involve high-use restrooms, tenant spaces, kitchens, mechanical rooms, shared piping, buried services, and operating schedules that limit access or shutdown time. The plumbing condition matters, but so do customers, employees, tenants, equipment, inventory, and sanitation requirements.</p><p>When you call, identify the site contact, affected area, business hours, access restrictions, shutoff information, and whether the condition is active. Explain any approval, security, tenant-notification, or scheduling requirements so the service can be coordinated around the property.</p><h2>Common commercial calls</h2><ul><li>Active leaks, burst piping, and failed shutoffs</li><li>Restroom, kitchen, floor-drain, and main-line stoppages</li><li>Recurring sewer problems that require cleaning and camera inspection</li><li>Water-heater, gas-line, fixture, and piping service</li><li>Underground-line repair and excavation planning</li><li>Plumbing coordination for occupied or managed properties</li></ul>${urgentCallout()}</article><aside class="sidebar"><div class="sidebar-card"><h3>Information to have ready</h3><p>Site address and property use</p><p>On-site contact and access procedure</p><p>Operating hours and shutdown limits</p><p>Affected fixtures, tenants, or departments</p><p>Prior repairs and recurring history</p></div><div class="sidebar-card"><h3>Urgent commercial condition?</h3><a class="btn btn-primary btn-small" href="${business.phoneHref}">${business.phoneDisplay}</a></div></aside></div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Commercial services</div><h2 class="section-title">Service for the building systems involved.</h2></div><p class="lead">The team can coordinate diagnosis, cleaning, repair, replacement, and underground work through one main contact number.</p></div><div class="service-grid">${serviceGrid(commercialSlugs)}</div></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Coordinated service</div><h2 class="section-title">Keep the call moving from access to completion.</h2></div></div>${processCards([['Establish the site contact', 'Confirm who can provide access, approve work, coordinate shutoffs, and receive updates.'], ['Define the operational impact', 'Identify occupied areas, sanitation concerns, business hours, tenants, equipment, and shutdown limits.'], ['Inspect and explain the scope', 'Trace the affected system and explain the repair, cleaning, replacement, or investigation recommended.'], ['Verify and communicate', 'Test completed work where accessible and provide the site contact with findings, operating notes, and remaining needs.']])}</div></section><section class="section section-alt"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Property types</div><h2>Different buildings require different coordination.</h2><p>Frost &amp; Kretsch Plumbing supports offices, retail spaces, restaurants, light industrial properties, medical and professional spaces, multifamily buildings, community facilities, and managed properties. The exact service depends on access, use, equipment, piping, and the confirmed condition.</p><p>For planned work, share drawings, equipment information, previous reports, access windows, and known shutdown requirements when available. For an emergency, call first and describe any active water release, sewage exposure, or loss of essential fixtures.</p></article><aside class="sidebar"><div class="sidebar-card"><h3>Our locations</h3><p>${business.address}</p><a href="${pageUrl('service-areas')}">View service coverage →</a></div></aside></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Commercial planning examples</div><h2 class="section-title">Prepare the visit around how the property operates.</h2></div><p class="lead">The same plumbing symptom can require a different plan in a restaurant, multifamily building, office, or managed facility.</p></div><div class="principle-grid"><article class="principle-card"><h3>Restaurant and retail shutdowns</h3><p>Identify the affected kitchen, restroom, floor drain, grease-producing area, or customer space; note operating hours and sanitation concerns; and confirm who can approve a temporary shutdown or after-hours visit.</p></article><article class="principle-card"><h3>Multifamily and shared systems</h3><p>List every affected unit, floor, stack, riser, or common area. Tenant access, shared shutoffs, property-manager approval, and communication with occupants should be coordinated before opening walls or interrupting service.</p></article><article class="principle-card"><h3>Facilities and managed properties</h3><p>Provide the site contact, access and security procedure, drawings or prior reports, equipment restrictions, parking or loading information, and the person authorized to review additional work if the diagnosis changes.</p></article></div></div></section>${faq([['Do you provide emergency commercial plumbing service?', 'Yes. Call the main number at any time for active leaks, sewage backups, burst piping, failed essential equipment, and other urgent plumbing conditions.'], ['Can you coordinate around an occupied property?', 'Yes. Share operating hours, access restrictions, tenants, customers, security procedures, and communication requirements when scheduling.'], ['Do you handle commercial drains and sewer lines?', 'Yes. Commercial service includes drain cleaning, hydro jetting when appropriate, camera inspection, sewer evaluation, underground repair planning, and excavation when required.'], ['Can you work with a property manager or facilities contact?', 'Yes. Identify the person who can provide access, approve work, coordinate occupants, and receive updates.']])}${reviewProof()}${cta('Request commercial plumbing service')}</main>${footer()}`;
  }

  function serviceAreaRevision() {
    const countyGroups = [
      ['Macomb County', [['Chesterfield', 'chesterfield'], ['Warren', 'warren'], ['Sterling Heights', 'sterling-heights'], ['Clinton Township', 'clinton-township'], ['St. Clair Shores', 'st-clair-shores']]],
      ['Oakland County', [['Troy', 'troy'], ['Rochester Hills', 'rochester-hills'], ['Southfield', 'southfield']]],
      ['Wayne County', [['Grosse Pointe', 'grosse-pointe']]]
    ];
    (window.FKNewCitySlugs || []).forEach(slug => { const group = countyGroups.find(([county]) => county === locationPages[slug].county); if (group) group[1].push([locationPages[slug].city, slug]); });
    const otherCommunities = window.FKOtherCommunities || {};
    return `${header()}<main id="main"><section class="hero" style="--hero:url('images/fleet-of-vans-shop-v5.jpg');--hero-position:center 42%"><div class="wrap"><div class="hero-content"><div class="eyebrow">Macomb • Oakland • Wayne</div><h1>Plumbing service area: Macomb, Oakland, and Wayne counties.</h1><p>Frost &amp; Kretsch Plumbing provides residential, commercial, drain, sewer, water-heater, and emergency service from its Chesterfield headquarters and locations in Warren and Grosse Pointe.</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>${trustBar()}<section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Featured communities</div><h2 class="section-title">Confirm service coverage for your property.</h2></div><p class="lead">The communities below have dedicated pages with useful local property context. The team also serves other addresses across the Tri-County area.</p></div><div class="county-grid">${countyGroups.map(([county, cities]) => `<article class="county-card"><h3>${esc(county)}</h3><p>${cities.map(([name, slug]) => `<a href="${pageUrl(slug)}">${esc(name)}</a>`).join(' • ')}</p>${otherCommunities[county] ? `<p class="county-also"><strong>Also serving:</strong> ${otherCommunities[county].map(esc).join(', ')}.</p>` : ''}</article>`).join('')}</div></div></section><section class="section section-alt"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">One verified headquarters</div><h2>Our plumbers cover the whole Tri-County area.</h2><p>Frost &amp; Kretsch Plumbing is located at ${business.address}. The other community pages describe service coverage; they do not represent additional offices or street addresses.</p><p>Call with the exact property address, property type, and a description of the problem. The team can confirm coverage, identify the likely specialty, and discuss the next available service path.</p>${urgentCallout()}</article><aside class="sidebar"><div class="sidebar-card"><h3>Headquarters</h3><p>Frost &amp; Kretsch Plumbing<br>${business.address}</p><a href="${business.phoneHref}">${business.phoneDisplay}</a><a href="mailto:${business.email}">${business.email}</a></div><div class="sidebar-card"><h3>Service types</h3>${serviceLinks(['emergency', 'drain-cleaning', 'sewer-camera', 'water-heater', 'sump-pump', 'leak-pipe'])}</div></aside></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">What happens when you call</div><h2 class="section-title">Prepare the service around the address and the problem.</h2></div></div>${processCards([['Share the exact address', 'The street address confirms coverage and helps the team consider travel, access, and the correct municipality.'], ['Describe the full symptom', 'Explain every fixture or area affected, when it started, and whether water or sewage is still moving.'], ['Confirm the property type', 'Homes, condominiums, businesses, facilities, and managed properties can have different access and coordination needs.'], ['Plan the visit', 'The team identifies the likely specialty, urgency, on-site contact, and information or access needed for the appointment.']])}</div></section>${faq([['Do you serve every address in the Tri-County area?', 'Coverage depends on the exact address, service needed, schedule, and property access. Call with the service address so the team can confirm availability.'], ['Where is Frost & Kretsch Plumbing located?', `The headquarters is at ${business.address}.`], ['Do you serve both residential and commercial properties?', 'Yes. Service is available for homes, condominiums, businesses, facilities, multifamily buildings, and managed properties.'], ['Can I call after hours for an emergency?', 'Yes. Call the main number at any hour for active leaks, sewage backups, burst piping, failed sump systems, and other urgent plumbing conditions.']])}${reviewProof()}${cta('Confirm plumbing service for your address')}</main>${footer()}`;
  }

  function chesterfieldRevision() {
    return `${header()}<main id="main"><section class="hero" style="--hero:url('images/fleet-of-vans-shop-v5.jpg');--hero-position:center 42%"><div class="wrap"><div class="hero-content"><div class="eyebrow">Chesterfield headquarters</div><h1>Plumber in Chesterfield, MI.</h1><p>Residential, commercial, drain, sewer, water-heater, sump-pump, excavation, gas-line, and 24-hour emergency plumbing support.</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>${trustBar()}<section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Tri-County plumbing</div><h2>Local plumbing service for homes, businesses, and managed properties.</h2><p>Frost &amp; Kretsch Plumbing is located at ${business.address}. Chesterfield customers use the same main number for urgent plumbing, scheduled repairs, drain and sewer service, water heaters, sump systems, underground lines, fixtures, gas piping, and water treatment.</p><p>The most useful first step is a complete description of the condition. Share every fixture or room affected, when the problem began, whether it has happened before, and whether water or sewage is actively spreading.</p><h2>Common reasons Chesterfield customers call</h2><ul><li>Leaking fixtures, valves, supply lines, and exposed piping</li><li>Slow drains, recurring clogs, and main-line backups</li><li>Water-heater performance, leaks, and replacement planning</li><li>Sump-pump, discharge, alarm, and backup-system concerns</li><li>Commercial restroom, drain, piping, and equipment needs</li><li>Gas lines, underground sewer lines, and excavation work</li></ul>${urgentCallout()}</article><aside class="sidebar"><div class="sidebar-card"><h3>Headquarters</h3><p>Frost &amp; Kretsch Plumbing<br>${business.address}</p><a href="${business.phoneHref}">${business.phoneDisplay}</a><a href="mailto:${business.email}">${business.email}</a></div><div class="sidebar-card"><h3>Popular services</h3>${serviceLinks(['emergency', 'drain-cleaning', 'sewer-camera', 'water-heater', 'sump-pump', 'leak-pipe'])}</div>${nearbyCitiesCard('Chesterfield')}</aside></div></section>${cityExtraSection('Chesterfield')}<section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Chesterfield plumbing services</div><h2 class="section-title">Choose the service that fits the problem.</h2></div><p class="lead">If several systems are involved or the source is unclear, call with the complete symptoms.</p></div><div class="service-grid">${serviceGrid(allCoreSlugs)}</div></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">What to expect</div><h2 class="section-title">A clear service path from the first call.</h2></div></div>${processCards([['Describe the condition', 'Share the property address, affected fixtures, timing, urgency, and any recurring history.'], ['Prepare the right specialty', 'The team connects the symptoms to the likely drain, sewer, piping, equipment, fixture, or underground service.'], ['Inspect the connected system', 'The technician evaluates the visible failure and related components before recommending larger work.'], ['Review and verify', 'Understand the work proposed, what was completed, and any maintenance or remaining condition that still needs attention.']])}</div></section>${faq([['Where is Frost & Kretsch Plumbing located?', `The headquarters is at ${business.address}.`], ['Do you provide 24-hour emergency service in Chesterfield?', 'Yes. Call the main number at any hour for urgent plumbing help.'], ['Do you work with Chesterfield businesses and managed properties?', 'Yes. Service is available for businesses, facilities, multifamily buildings, and managed properties as well as homes.'], ['Can you help with sewer and underground line problems?', 'Yes. Service includes drain cleaning, hydro jetting when appropriate, camera inspection, sewer repair planning, trenchless options, and excavation when required.']].concat(extraFaqs('Chesterfield')))}${reviewProof()}${cta('Call the Chesterfield plumbing team')}</main>${footer()}`;
  }

  // Added Dec 11, 2026: deeper local copy and two local FAQs per city page.
  const cityExtras = {
    'Chesterfield': {
      h2: 'Chesterfield plumbing from the team based right here.',
      paras: [
        'Chesterfield is home base for Frost & Kretsch Plumbing. Our headquarters on Jefferson Avenue keeps trucks, parts, and plumbers close to homes along the Lake St. Clair shoreline, the subdivisions off 23 Mile and 26 Mile, and the businesses along Gratiot and I-94. That short drive matters when water is on the floor or a drain is backing up.',
        'Chesterfield homes range from older lakeside cottages and ranches to newer subdivisions with finished basements, sump systems, and long sewer runs to the street. Lakefront and low-lying properties can see high groundwater, so sump pumps, discharge lines, and backup power deserve regular attention. Newer homes often need water-heater replacement, fixture upgrades, and leak tracing behind finished walls.',
        'From here we serve the whole Tri-County area, including New Baltimore, Macomb Township, Clinton Township, and St. Clair Shores. Owner-led since 2009, our plumbers handle drain cleaning, hydro jetting, sewer camera inspection, sewer line repair, water heaters, gas lines, and 24/7 emergency calls for homes and businesses.'
      ],
      faqs: [
        ['Do you serve towns near Chesterfield, like New Baltimore and Macomb Township?', 'Yes. Our Chesterfield team serves nearby towns and the rest of the Tri-County area. Call (586) 675-0097 with your address to schedule.'],
        ['Do Chesterfield lakefront homes need special sump-pump care?', 'Often, yes. High groundwater near the lake can keep a sump pump running hard. We test the pump, float, check valve, and discharge line and can add battery backup.']
      ]
    },
    'Warren': {
      h2: 'Warren is where Frost & Kretsch started.',
      paras: [
        'Frost & Kretsch Plumbing opened its first location in Warren, and the city is still one of the busiest parts of our service area. Our plumbers know the brick ranches and bungalows built after World War II, the mix of homes and shops along Van Dyke and Mound, and the industrial and commercial buildings that keep the city working.',
        'Many Warren homes still have original galvanized water lines, cast-iron drains, and shutoff valves that are 60 or more years old. Those systems can cause low water pressure, rusty water, slow drains, and leaks that show up in the basement first. Heavy rain is another common trigger. When several basement drains back up during a storm, a camera inspection of the sewer line shows whether roots, cracks, or a sag in the pipe are part of the problem.',
        'We serve all of Warren, plus nearby Center Line, Sterling Heights, Roseville, and Eastpointe. Calls include drain cleaning and hydro jetting, sewer line repair, water-heater replacement, sump pumps, gas lines, and 24/7 emergency plumbing for homes, rentals, and businesses.'
      ],
      faqs: [
        ['Should I replace old galvanized water pipes in my Warren home?', 'If you have low pressure, rusty water, or repeat leaks, it is worth an inspection. We check the pipe and valves first and only recommend replacement when the condition calls for it.'],
        ['Can you help Warren businesses and rental properties?', 'Yes. We work with shops, restaurants, offices, and landlords and can plan shutoffs and repairs around tenants and business hours.']
      ]
    },
    'Sterling Heights': {
      h2: 'Plumbing service for Sterling Heights homes and businesses.',
      paras: [
        'Sterling Heights is one of the largest cities in Macomb County, and Frost & Kretsch plumbers work there every week. Calls come from subdivisions off Utica, Metro Parkway, and 15 Mile, from condo communities, and from the offices, restaurants, and retail centers along Van Dyke, Schoenherr, and Hall Road.',
        'Most Sterling Heights homes were built from the 1960s through the 1990s. Many have finished basements, so a leak or sump-pump failure can damage carpet, drywall, and stored belongings quickly. Original water heaters, shutoff valves, and sump pumps are reaching the end of their life in many neighborhoods. We help homeowners plan replacements before a failure, and we respond 24/7 when one happens anyway.',
        'Condos and townhomes add another step. Shared walls, common drains, and association rules mean we confirm what belongs to the unit before work begins. Our team handles drain cleaning and hydro jetting, sewer camera inspection, sewer line repair, water heaters, sump pumps, leak detection, gas lines, and fixtures across Sterling Heights and the rest of the Tri-County area.'
      ],
      faqs: [
        ['Do you work on Sterling Heights condos?', 'Yes. We work with condo owners and associations and confirm which pipes and shutoffs belong to the unit before we start.'],
        ['How often should I replace my sump pump?', 'Many sump pumps last about 7 to 10 years, depending on how often they run. We can test yours and recommend a battery backup if your basement is finished.']
      ]
    },
    'Clinton Township': {
      h2: 'Plumbing help across every part of Clinton Township.',
      paras: [
        'Clinton Township sits right next to our Chesterfield headquarters, so our plumbers are often nearby. We serve older neighborhoods near Gratiot and Groesbeck, newer subdivisions toward Hall Road, condo communities, and the businesses and medical offices that line the township’s main roads.',
        'Because the township grew over many decades, two homes a mile apart can have very different plumbing. Older homes may have cast-iron drains, galvanized water lines, and sewer laterals that roots have found over the years. Newer homes are more likely to have finished basements, PVC drains, and high-efficiency water heaters. The Clinton River also runs through the township, so low-lying lots need sump pumps that keep up in heavy rain.',
        'Our team handles drain cleaning and hydro jetting, sewer camera inspection, sewer line repair, sump pumps and battery backups, water heaters, leak detection, gas lines, and fixtures. We serve Clinton Township, Mount Clemens, Macomb Township, and the rest of the Tri-County area, with 24/7 emergency service.'
      ],
      faqs: [
        ['How fast can you get to Clinton Township?', 'Our Chesterfield headquarters is close by. Exact timing depends on the day’s calls, so call (586) 675-0097 and we will give you a realistic arrival window.'],
        ['Do you install sump-pump battery backups?', 'Yes. A battery backup keeps water moving if the power goes out or the main pump fails, which matters most in finished basements and low-lying lots.']
      ]
    },
    'St. Clair Shores': {
      h2: 'Plumbing for lakefront and inland St. Clair Shores homes.',
      paras: [
        'St. Clair Shores sits on Lake St. Clair, between our Chesterfield headquarters and our Grosse Pointe location, so Frost & Kretsch plumbers are in the city often. We serve canal and lakefront homes off Jefferson, the postwar bungalows and ranches near Harper and Little Mack, and the restaurants and shops along the Nautical Mile.',
        'Lake levels and groundwater shape a lot of plumbing work here. Homes close to the water can have sump pumps that run often, and basements that are more likely to take on water during storms. Many inland homes were built in the 1940s and 1950s and still have cast-iron drains and galvanized water lines. Those older pipes can crack, rust, or collect buildup that leads to slow drains and backups.',
        'When a basement backs up after heavy rain, we clear the line and use a sewer camera to see whether the private sewer has roots, cracks, or other defects. Our team also handles water heaters, sump pumps and battery backups, leak detection, gas lines, fixtures, and 24/7 emergency calls across St. Clair Shores and the Tri-County area.'
      ],
      faqs: [
        ['Why does my St. Clair Shores basement back up in heavy rain?', 'It can be the city system, your private sewer line, or both. A camera inspection shows whether your line has roots, cracks, or sags that make backups worse.'],
        ['Do you serve restaurants on the Nautical Mile?', 'Yes. We handle commercial drain cleaning, grease-related clogs, restroom repairs, and water heaters for restaurants and shops.']
      ]
    },
    'Troy': {
      h2: 'Residential and commercial plumbing in Troy.',
      paras: [
        'Troy is one of the busiest parts of our Oakland County service area, and a Frost & Kretsch location in Troy is coming soon. We serve homes in established neighborhoods off Long Lake, Square Lake, and Crooks, plus the offices, medical buildings, restaurants, and retail centers along Big Beaver, Maple, and Rochester Road.',
        'Many Troy homes were built from the 1960s through the 1990s and now have original water heaters, shutoff valves, and sewer laterals that need attention. Mature trees can send roots into older sewer lines, which leads to slow drains and backups. A camera inspection shows exactly where the problem is, so the repair can be targeted instead of guessing.',
        'Commercial plumbing in Troy needs planning. Offices and restaurants cannot always shut off water during the day, so we schedule around business hours when we can and coordinate with property managers. Our team handles drain cleaning and hydro jetting, sewer line repair, water heaters, fixtures, leak detection, gas lines, and 24/7 emergency service for homes and businesses across Troy and the Tri-County area.'
      ],
      faqs: [
        ['Do you have a location in Troy?', 'A Troy location is coming soon. Today our plumbers already serve Troy homes and businesses. Call (586) 675-0097 to schedule.'],
        ['Can you work after hours at a Troy office or restaurant?', 'Yes. We can plan work around business hours when the job allows and coordinate shutoffs with your property manager.']
      ]
    },
    'Rochester Hills': {
      h2: 'Plumbing service for Rochester Hills homes and businesses.',
      paras: [
        'Frost & Kretsch Plumbing serves Rochester Hills as part of our Oakland County coverage. Our plumbers work in older homes near Brooklands and Auburn Road, in established subdivisions with large lots and mature trees, and in newer homes with finished lower levels and high-efficiency equipment.',
        'Larger lots mean longer water and sewer lines between the house and the street. Tree roots, shifting soil, and age can all cause trouble along those runs. When drains back up more than once, a sewer camera inspection shows where the problem is and how far it is from the house, which helps keep digging to a minimum. Newer homes bring different calls, such as tankless water-heater service, leak tracing behind finished walls, and sump-pump backups for finished basements.',
        'We also serve businesses, offices, and shopping centers in Rochester Hills and nearby Rochester, Auburn Hills, and Troy. Our team handles drain cleaning and hydro jetting, sewer line repair, water heaters, sump pumps, leak detection, gas lines, fixtures, and 24/7 emergency plumbing across the Tri-County area.'
      ],
      faqs: [
        ['Do you service tankless water heaters in Rochester Hills?', 'Yes. We diagnose, flush, repair, and replace tankless and standard tank water heaters.'],
        ['Can tree roots damage my sewer line?', 'Yes. Roots can find small cracks and joints in older sewer lines. Cleaning clears them for now, and a camera inspection shows whether the pipe needs repair.']
      ]
    },
    'Southfield': {
      h2: 'Plumbing for Southfield homes, offices, and apartments.',
      paras: [
        'Frost & Kretsch Plumbing serves Southfield as part of our Oakland County coverage. The city has a mix of mid-century ranch homes, neighborhoods like Northland Gardens and Plumbrooke Estates, large office buildings, apartment communities, and churches and schools. Each needs a different plan.',
        'Many Southfield homes were built in the 1950s and 1960s and still have original cast-iron drains, galvanized water lines, and older shutoff valves. Those pipes can cause slow drains, low water pressure, rusty water, and leaks in the basement. Parts of the city also have older combined sewer areas, so a basement backup during heavy rain should be checked with a camera to see whether the private line is part of the problem.',
        'For offices and apartment buildings, we coordinate with property managers on shutoffs, tenant notices, and after-hours work when it is needed. Our team handles drain cleaning and hydro jetting, sewer line repair, water heaters, leak detection, gas lines, fixtures, and 24/7 emergency plumbing across Southfield and the Tri-County area.'
      ],
      faqs: [
        ['Do you work with Southfield apartment and office managers?', 'Yes. We plan shutoffs, tenant notices, and after-hours work with property managers to keep disruption low.'],
        ['My Southfield home still has cast-iron drains. Do they need replacing?', 'Not always. A camera inspection shows the condition of the pipe. Many lines can be cleaned or repaired in sections instead of fully replaced.']
      ]
    }
  };
  Object.assign(cityExtras, window.FKCityExtras || {});
  function cityExtraSection(city) {
    const extra = cityExtras[city];
    if (!extra) return '';
    return `<section class="section city-extra"><div class="wrap"><div class="article-copy"><div class="eyebrow">Plumber in ${esc(city)}, MI</div><h2>${esc(extra.h2)}</h2>${extra.paras.map(copy => `<p>${esc(copy)}</p>`).join('')}</div></div></section>`;
  }
  const extraFaqs = city => (cityExtras[city] ? cityExtras[city].faqs : []);

  function cityFaqs(data) {
    const result = data.faqs.slice();
    if (result.length < 4) {
      result.push(['Do you provide urgent plumbing service in ' + data.city + '?', 'Yes. Call the main number at any hour for active leaks, sewage backups, burst piping, failed sump systems, and other urgent plumbing conditions. Dispatch timing depends on location, access, and active calls.']);
    }
    if (result.length < 4) {
      result.push(['Do you serve both homes and businesses in ' + data.city + '?', 'Yes. Frost & Kretsch Plumbing serves residential, commercial, multifamily, facility, and managed properties when the address is within the current service area.']);
    }
    if (result.length < 4) {
      result.push(['What information should I have when I call?', 'Share the exact property address, every fixture or area affected, when the condition began, whether it has happened before, and whether water or sewage is actively spreading.']);
    }
    return result.slice(0, 4).concat(extraFaqs(data.city));
  }

  // Nearby service-area links help visitors and search engines connect the city pages.
  const nearbyCities = {
    'Chesterfield': ['clinton-township', 'st-clair-shores', 'sterling-heights'],
    'Warren': ['sterling-heights', 'st-clair-shores', 'troy'],
    'Sterling Heights': ['warren', 'troy', 'clinton-township'],
    'Clinton Township': ['chesterfield', 'sterling-heights', 'st-clair-shores'],
    'St. Clair Shores': ['grosse-pointe', 'warren', 'clinton-township'],
    'Troy': ['rochester-hills', 'sterling-heights', 'southfield'],
    'Rochester Hills': ['troy', 'sterling-heights'],
    'Southfield': ['troy', 'warren'],
    'Grosse Pointe': ['st-clair-shores', 'warren']
  };
  const cityNames = {'chesterfield':'Chesterfield','warren':'Warren','sterling-heights':'Sterling Heights','clinton-township':'Clinton Township','st-clair-shores':'St. Clair Shores','troy':'Troy','rochester-hills':'Rochester Hills','southfield':'Southfield','grosse-pointe':'Grosse Pointe'};
  Object.assign(nearbyCities, window.FKNearby ? Object.fromEntries(Object.entries(window.FKNearby).map(([slug, list]) => [(window.FKCityNames || {})[slug], list])) : {});
  Object.entries(window.FKNearbyAdd || {}).forEach(([city, list]) => { nearbyCities[city] = (nearbyCities[city] || []).concat(list); });
  Object.assign(cityNames, window.FKCityNames || {});
  function nearbyCitiesCard(city) {
    const list = nearbyCities[city] || [];
    if (!list.length) return '';
    return `<div class="sidebar-card"><h3>Nearby areas we serve</h3>${list.map(slug => `<a href="${pageUrl(slug)}">Plumber in ${esc(cityNames[slug])} →</a>`).join('')}<a href="${pageUrl('service-areas')}">Full service area →</a></div>`;
  }

  function richerLocationPage(data) {
    return `${header()}<main id="main"><section class="hero" style="--hero:url('${data.hero}');--hero-position:${data.position}"><div class="wrap"><div class="hero-content"><div class="eyebrow">${esc(data.eyebrow)}</div><h1>${esc(data.h1)}</h1><p>${esc(data.intro)}</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>${trustBar()}<section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Local plumbing notes for ${esc(data.city)}</div><h2>Plumbing service in ${esc(data.city)}, MI.</h2><p>${esc(data.local)}</p><p>When you call, tell us what you are seeing, when it started, and whether it gets worse in heavy rain or heavy use. Our plumbers serve ${esc(data.city)} homes and businesses 24/7.</p><h2>Common reasons customers call from ${esc(data.city)}</h2><ul>${data.calls.map(item => `<li>${esc(item)}</li>`).join('')}</ul>${urgentCallout()}</article><aside class="sidebar"><div class="sidebar-card"><h3>Plumbing services</h3>${serviceLinks(locationServiceSlugs)}</div>${nearbyCitiesCard(data.city)}<div class="sidebar-card"><h3>Serving the Tri-County area</h3><p>Frost &amp; Kretsch Plumbing<br>${business.address}</p><a href="${business.phoneHref}">${business.phoneDisplay}</a></div></aside></div></section>${cityExtraSection(data.city)}<section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">${esc(data.city)} property context</div><h2 class="section-title">Common plumbing problems in ${esc(data.city)}.</h2></div><p class="lead">These notes help customers describe the property and help the plumbing team prepare the visit.</p></div><div class="principle-grid">${data.issues.map(([title, copy]) => `<article class="principle-card"><h3>${esc(title)}</h3><p>${esc(copy)}</p></article>`).join('')}</div></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">What to expect</div><h2 class="section-title">Service prepared around the address and the condition.</h2></div></div>${processCards([['Confirm the property', 'Share the exact address, property type, on-site contact, and any association or access requirements.'], ['Describe the full problem', 'Identify every fixture, room, or system affected and whether the symptoms are active, recurring, or related to weather or heavy use.'], ['Inspect before larger work', 'The technician evaluates the connected system and gathers evidence before recommending replacement, excavation, or extensive opening.'], ['Review the completed service', 'Understand what was found, what was completed, and any maintenance, monitoring, restoration, or future work that remains.']])}</div></section><section class="section section-alt"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Homes and commercial properties</div><h2>Residential and commercial plumbing in ${esc(data.city)}.</h2><p>Frost &amp; Kretsch Plumbing serves eligible homes, condominiums, multifamily buildings, businesses, facilities, and managed properties in ${esc(data.city)}. Access, shared piping, finished areas, operating hours, and shutdown requirements can affect the service plan.</p><p>All ${esc(data.city)} calls are handled from the headquarters at ${business.address}. No separate office or street address is represented in ${esc(data.city)}.</p></article><aside class="sidebar"><div class="sidebar-card"><h3>Need help choosing a service?</h3><p>Call with the complete symptoms and the team will help identify the appropriate first step.</p><a class="btn btn-primary btn-small" href="${business.phoneHref}">${business.phoneDisplay}</a></div></aside></div></section>${faq(cityFaqs(data))}${reviewProof()}${cta(`Request plumbing service for a ${data.city} property`)}</main>${footer()}`;
  }

  function grossePointeCoveragePage(data) {
    return `${header()}<main id="main"><section class="hero" style="--hero:url('${data.hero}');--hero-position:${data.position}"><div class="wrap"><div class="hero-content"><div class="eyebrow">Grosse Pointe service coverage</div><h1>Confirm service for your Grosse Pointe address.</h1><p>${esc(data.intro)}</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>${trustBar()}<section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Coverage confirmation</div><h2>Call with the exact address and plumbing problem.</h2><p>${esc(data.local)}</p><p>Share whether the condition involves an active leak, backup, no hot water, sump-pump concern, fixture problem, or another plumbing need. The Chesterfield team will confirm whether the address and service can be accommodated.</p><h2>Helpful details to share</h2><ul>${data.calls.map(item => `<li>${esc(item)}</li>`).join('')}</ul>${urgentCallout()}</article><aside class="sidebar"><div class="sidebar-card"><h3>Chesterfield headquarters</h3><p>Frost &amp; Kretsch Plumbing<br>${business.address}</p><a href="${business.phoneHref}">${business.phoneDisplay}</a></div><div class="sidebar-card"><h3>Common services</h3>${serviceLinks(['emergency', 'drain-cleaning', 'sewer-camera', 'water-heater', 'leak-pipe', 'fixtures'])}</div>${nearbyCitiesCard('Grosse Pointe')}</aside></div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Property care</div><h2 class="section-title">Plan around older finishes, access, and the connected system.</h2></div></div><div class="principle-grid">${data.issues.map(([title, copy]) => `<article class="principle-card"><h3>${esc(title)}</h3><p>${esc(copy)}</p></article>`).join('')}</div></div></section>${faq(data.faqs)}${cta('Confirm service for a Grosse Pointe property')}</main>${footer()}`;
  }

  renderers.architecture = websitePagesOverview;
  renderers.services = servicesRevision;
  renderers.residential = residentialRevision;
  renderers.commercial = commercialRevision;
  renderers['service-areas'] = serviceAreaRevision;
  renderers.chesterfield = chesterfieldRevision;
  renderers.warren = () => richerLocationPage(locationPages.warren);
  renderers['sterling-heights'] = () => richerLocationPage(locationPages['sterling-heights']);
  renderers['clinton-township'] = () => richerLocationPage(locationPages['clinton-township']);
  renderers['st-clair-shores'] = () => richerLocationPage(locationPages['st-clair-shores']);
  renderers.troy = () => richerLocationPage(locationPages.troy);
  renderers['rochester-hills'] = () => richerLocationPage(locationPages['rochester-hills']);
  renderers.southfield = () => richerLocationPage(locationPages.southfield);
  renderers['grosse-pointe'] = () => richerLocationPage(locationPages['grosse-pointe']);
  (window.FKNewCitySlugs || []).forEach(slug => { renderers[slug] = () => richerLocationPage(locationPages[slug]); });

  ['architecture', 'services', 'residential', 'commercial', 'service-areas', 'chesterfield', 'warren', 'sterling-heights', 'clinton-township', 'st-clair-shores', 'troy', 'rochester-hills', 'southfield', 'grosse-pointe'].forEach(slug => {
    const render = renderers[slug];
    renderers[slug] = () => render().replaceAll('service path', 'service plan');
  });
}());

(function finalizePages13Through23(){
  const serviceData=window.FKServiceRevisionData||{};
  if(serviceData['gas-line']){
    Object.assign(serviceData['gas-line'],{
      heroPosition:'center 56%',
      decisionImage:'images/team-crew-vans-wide-v16.jpg'
    });
  }
  if(serviceData['water-treatment']){
    Object.assign(serviceData['water-treatment'],{
      hero:'images/tech-patrick-van-v16.jpg',
      heroPosition:'center 46%',
      supportImage:'images/softener-service.jpg'
    });
  }

  const cityHeroUpdates={
    warren:['images/dsc09538.webp','center 30%'],
    'sterling-heights':['images/team-crew-vans-wide-v16.jpg','center 44%'],
    'clinton-township':['images/tech-andrew-vans-v16.jpg','center 44%'],
    'st-clair-shores':['images/team-six-techs-v16.jpg','center 56%'],
    troy:['images/team-full-v4.jpg','center 48%'],
    'rochester-hills':['images/team-gray-two-rows-v16.jpg','center 52%']
  };
  Object.entries(cityHeroUpdates).forEach(([slug,[hero,position]])=>{
    if(!locationPages[slug])return;
    locationPages[slug].hero=hero;
    locationPages[slug].position=position;
  });
  if(locationPages['clinton-township']){
    locationPages['clinton-township'].local=locationPages['clinton-township'].local.replace('George George Memorial Park',"the township's memorial park");
  }

  ['gas-line','water-treatment','fixtures'].forEach(slug=>{
    const render=renderers[slug];
    if(!render)return;
    renderers[slug]=()=>{
      const template=document.createElement('template');
      template.innerHTML=render();
      template.content.querySelector('.hero')?.classList.add('service-qa-hero',`service-qa-hero--${slug}`);
      return template.innerHTML;
    };
  });

  const locationSlugs=['chesterfield','warren','sterling-heights','clinton-township','st-clair-shores','troy','rochester-hills'];
  locationSlugs.forEach(slug=>{
    const render=renderers[slug];
    if(!render)return;
    renderers[slug]=()=>{
      const template=document.createElement('template');
      template.innerHTML=render();
      const hero=template.content.querySelector('.hero');
      hero?.classList.add('location-qa-hero');
      if(slug==='chesterfield'&&hero){
        hero.style.setProperty('--hero',"url('images/team-street-line-v16.jpg')");
        hero.style.setProperty('--hero-position','center 62%');
      }
      return template.innerHTML;
    };
  });

  const serviceAreasRender=renderers['service-areas'];
  if(serviceAreasRender){
    renderers['service-areas']=()=>{
      const template=document.createElement('template');
      template.innerHTML=serviceAreasRender();
      const main=template.content.querySelector('main');
      const hero=main?.querySelector('.hero');
      hero?.classList.add('service-area-qa-hero');
      const finalInformationSection=[...(main?.querySelectorAll(':scope > .section')||[])].find(section=>section.textContent.includes('Tell us what is affected'));
      const finalCta=main?.querySelector(':scope > .cta');
      if(finalInformationSection&&finalCta)main.insertBefore(finalInformationSection,finalCta);
      return template.innerHTML;
    };
  }
}());

(function expandServiceAreaOverview(){
  const original=renderers['service-areas'];
  renderers['service-areas']=()=>original().replace('</main>',`<section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Service across the property</div><h2 class="section-title">Tell us what is affected—not only the closest city.</h2></div><p class="lead">The plumbing system, property type, access, and urgency help determine the right preparation for the visit.</p></div><div class="principle-grid"><article class="principle-card"><h3>Homes and condominiums</h3><p>Share whether the issue affects one fixture or several, whether the basement or utility area is finished, and whether an association controls shared piping, exterior access, or shutoffs.</p></article><article class="principle-card"><h3>Businesses and facilities</h3><p>Provide operating hours, the on-site contact, affected restrooms or equipment, access requirements, and any shutdown restrictions. Restaurants, offices, retail properties, and facilities can require different scheduling and drain-service planning.</p></article><article class="principle-card"><h3>Managed and multifamily properties</h3><p>Identify every affected unit or suite, common drains or risers, tenant-access needs, prior service history, and who can approve additional work if the technician finds a wider shared-system problem.</p></article></div><p class="lead" style="margin-top:28px">Frost &amp; Kretsch Plumbing provides emergency plumbing, drain cleaning, hydro jetting, sewer camera inspection, underground sewer repair, water-heater service, sump-pump work, leak detection, pipe repair, gas piping, water treatment, fixture plumbing, and commercial service. Call with the exact address so the Chesterfield team can confirm coverage and discuss the most useful next step.</p></div></section></main>`);
}());

(function cleanHubAndLocationBoilerplate(){
  const slugs=['architecture','services','residential','commercial','service-areas','chesterfield','warren','sterling-heights','clinton-township','st-clair-shores','troy','rochester-hills','southfield','grosse-pointe'].concat(window.FKNewCitySlugs || []);
  const boilerplateCard=/^(Chesterfield headquarters|Headquarters|Our locations|Service base|Serving the Tri-County area|Need help choosing\??|Need help choosing a service\??|Urgent commercial condition\??)$/i;
  const boilerplateParagraph=/does not represent a separate|no separate office or street address|handled from the headquarters|additional offices or street addresses|there is no Frost & Kretsch Plumbing office represented/i;

  function cleanHtml(html){
    html=html
      .replace('Frost &amp; Kretsch Plumbing provides residential, commercial, drain, sewer, water-heater, and emergency service from its Chesterfield headquarters and locations in Warren and Grosse Pointe.','Frost &amp; Kretsch Plumbing provides residential, commercial, drain, sewer, water-heater, and emergency service throughout Macomb, Oakland, and Wayne counties.')
      .replaceAll('from the Chesterfield headquarters','throughout Macomb, Oakland, and Wayne counties')
      .replaceAll('The Chesterfield team will confirm whether the address and service can be accommodated.','The team will confirm whether the address and service can be accommodated.')
      .replaceAll('Call with the exact address so the Chesterfield team can confirm coverage and discuss the most useful next step.','Call with the exact address so the team can confirm coverage and discuss the most useful next step.')
      .replaceAll('Read feedback connected to the same Chesterfield team that handles calls across Macomb, Oakland, and Wayne counties.','Read feedback from plumbing customers across Macomb, Oakland, and Wayne counties.')
      .replaceAll('Chesterfield headquarters profile','Google reviews');

    const template=document.createElement('template');
    template.innerHTML=html;

    template.content.querySelectorAll('a[href^="mailto:"]').forEach(link=>link.remove());
    template.content.querySelectorAll('.sidebar-card').forEach(card=>{
      const heading=card.querySelector('h2,h3')?.textContent.trim()||'';
      if(boilerplateCard.test(heading)||card.querySelector('.btn'))card.remove();
    });
    template.content.querySelectorAll('p').forEach(paragraph=>{
      if(boilerplateParagraph.test(paragraph.textContent))paragraph.remove();
    });
    template.content.querySelectorAll('details').forEach(item=>{
      if(/^Where is Frost & Kretsch Plumbing located\?/i.test(item.querySelector('summary')?.textContent.trim()||''))item.remove();
    });
    template.content.querySelectorAll('aside.sidebar').forEach(sidebar=>{
      if(!sidebar.querySelector('.sidebar-card,iframe,.map-card'))sidebar.remove();
    });
    template.content.querySelectorAll('.content-grid').forEach(grid=>{
      if(!grid.querySelector('aside.sidebar'))grid.classList.remove('content-grid');
    });
    template.content.querySelectorAll('.eyebrow').forEach(label=>{
      const value=label.textContent.trim();
      if(value==='One verified headquarters')label.textContent='Macomb • Oakland • Wayne';
      if(value==='Chesterfield headquarters')label.textContent='Chesterfield plumbing';
    });
    template.content.querySelectorAll('h2').forEach(heading=>{
      if(heading.textContent.trim()==='Our plumbers cover the whole Tri-County area.')heading.textContent='Coverage planned around the property and the problem.';
    });
    template.content.querySelectorAll('p').forEach(paragraph=>{
      if(paragraph.textContent.trim()===`The headquarters is at ${business.address}.`)paragraph.textContent='Frost & Kretsch Plumbing is based in Chesterfield.';
    });
    return template.innerHTML;
  }

  slugs.forEach(slug=>{
    const render=renderers[slug];
    if(render)renderers[slug]=()=>cleanHtml(render());
  });
}());

(function placeServiceAreaDetailsBeforeFinalCta(){
  const render=renderers['service-areas'];
  if(!render)return;
  renderers['service-areas']=()=>{
    const template=document.createElement('template');
    template.innerHTML=render();
    const main=template.content.querySelector('main');
    const details=[...(main?.querySelectorAll(':scope > .section')||[])].find(section=>section.textContent.includes('Tell us what is affected'));
    const cta=main?.querySelector(':scope > .cta');
    if(details&&cta)main.insertBefore(details,cta);
    return template.innerHTML;
  };
}());
