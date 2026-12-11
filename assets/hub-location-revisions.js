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

  footer = () => `<footer class="site-footer"><div class="wrap"><div class="footer-main"><div class="footer-brand"><div class="footer-logo-panel"><img src="assets/images/official-primary-horizontal-transparent.png" alt="Frost &amp; Kretsch Plumbing"></div><p>Residential, commercial, sewer, drain, and 24/7 emergency plumbing service across Macomb, Oakland, and Wayne counties.</p><a class="footer-phone" href="${business.phoneHref}">${business.phoneDisplay}</a></div><nav class="footer-col" aria-label="Footer services"><h3>Services</h3><a href="${pageUrl('residential')}">Residential plumbing</a><a href="${pageUrl('commercial')}">Commercial plumbing</a><a href="${pageUrl('sewer-camera')}">Sewer &amp; drain</a><a href="${pageUrl('emergency')}">Emergency plumbing</a></nav><nav class="footer-col" aria-label="Footer company links"><h3>Company</h3><a href="${pageUrl('about')}">About</a><a href="${pageUrl('service-areas')}">Service areas</a><a href="${pageUrl('contact')}">Contact</a><a href="${pageUrl('architecture')}">Sitemap</a></nav></div><div class="footer-legal"><span>© 2026 Frost &amp; Kretsch Plumbing, Inc.</span><span class="footer-policy-links"><a href="${pageUrl('privacy')}">Privacy</a><a href="${pageUrl('terms')}">Terms &amp; Conditions</a></span><span>Designed by Blue Nova Marketing</span></div></div></footer>`;

  const footerWithBlog = footer;
  footer = () => footerWithBlog().replace(
    `<a href="${pageUrl('about')}">About</a>`,
    `<a href="${pageUrl('about')}">About</a><a href="${pageUrl('blog')}">Blog</a>`
  );

  const urgentCallout = () => `<div class="callout"><strong>Call now for an urgent condition:</strong> active water release, sewage entering the property, burst piping, a failed sump system during rising water, or loss of essential plumbing. Avoid electrical hazards, contaminated water, and unsafe access while you wait.</div>`;

  const allCoreSlugs = ['emergency', 'drain-cleaning', 'sewer-camera', 'sewer-line', 'water-heater', 'sump-pump', 'leak-pipe', 'gas-line', 'water-treatment', 'fixtures', 'commercial'];
  const residentialSlugs = ['emergency', 'drain-cleaning', 'sewer-camera', 'sewer-line', 'water-heater', 'sump-pump', 'leak-pipe', 'gas-line', 'water-treatment', 'fixtures'];
  const commercialSlugs = ['emergency', 'drain-cleaning', 'sewer-camera', 'sewer-line', 'water-heater', 'leak-pipe', 'gas-line', 'water-treatment', 'fixtures'];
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
        ['Water Softener & Filtration', 'water-treatment'], ['Kitchen, Bath, Toilet & Fixture Plumbing', 'fixtures']
      ]],
      ['Service areas', [
        ['Service Area Overview', 'service-areas'], ['Chesterfield', 'chesterfield'], ['Warren', 'warren'],
        ['Sterling Heights', 'sterling-heights'], ['Clinton Township', 'clinton-township'], ['St. Clair Shores', 'st-clair-shores'],
        ['Troy', 'troy'], ['Rochester Hills', 'rochester-hills'], ['Southfield', 'southfield'], ['Grosse Pointe', 'grosse-pointe']
      ]],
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
    return `${header()}<main id="main"><section class="hero" style="--hero:url('images/dsc09358.webp');--hero-position:center 48%"><div class="wrap"><div class="hero-content"><div class="eyebrow">Residential • commercial • emergency</div><h1>Plumbing services in Chesterfield and Southeast Michigan.</h1><p>Start with what you see, hear, smell, or cannot use. Frost &amp; Kretsch Plumbing will help connect the symptoms to the right service.</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>${trustBar()}<section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Choose by symptom</div><h2 class="section-title">Not sure which plumber to request?</h2></div><p class="lead">Describe every affected fixture or area. Problems that appear together often share the same drain, supply, equipment, or underground line.</p></div><div class="principle-grid">${problems.map(([title, copy, slug]) => `<article class="principle-card"><h3>${esc(title)}</h3><p>${esc(copy)}</p><a class="text-link" href="${servicePageUrl(slug)}">See this service</a></article>`).join('')}</div></div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Complete plumbing service</div><h2 class="section-title">Explore every service.</h2></div><p class="lead">Each page explains warning signs, the work involved, service decisions, and what to expect when you call.</p></div><div class="service-grid">${serviceGrid(allCoreSlugs)}</div></div></section><section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Homes, businesses, and managed properties</div><h2>The service plan should fit the property.</h2><p>Frost &amp; Kretsch Plumbing works in single-family homes, condominiums, multifamily buildings, offices, restaurants, retail spaces, facilities, and managed properties. Access, shutoffs, occupied areas, finished surfaces, building rules, and operating hours can all affect how the work is prepared.</p><p>When scheduling, share the property type, exact address, best on-site contact, every affected fixture or system, and any access or shutdown restrictions. For recurring problems, mention previous repairs, cleaning, camera findings, or equipment history.</p>${urgentCallout()}</article><aside class="sidebar"><div class="sidebar-card"><h3>Helpful details to share</h3><p>Where the problem appears</p><p>When it began</p><p>Every fixture or area affected</p><p>Whether water or sewage is spreading</p><p>Previous repairs or recurring symptoms</p></div><div class="sidebar-card"><h3>Chesterfield headquarters</h3><p>${business.address}</p><a href="${business.phoneHref}">${business.phoneDisplay}</a></div></aside></div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">What to expect</div><h2 class="section-title">A practical path from symptoms to completed work.</h2></div></div>${processCards([['Tell us what is happening', 'Share the address, affected fixtures, timing, urgency, and property type so the team can prepare the right service path.'], ['Inspect the connected system', 'The technician evaluates the visible problem, related piping or equipment, access, and conditions that may have contributed to the failure.'], ['Review the options', 'Repair, cleaning, inspection, replacement, testing, or excavation is recommended around what the evaluation confirms.'], ['Complete and verify the work', 'The completed service is checked, and the technician explains operation, maintenance, or remaining conditions that still need attention.']])}</div></section>${faq([['Do you provide 24-hour plumbing service?', 'Yes. Call the main number at any hour for active leaks, sewage backups, burst piping, failed sump systems, loss of essential plumbing, and other urgent conditions.'], ['Do you serve both homes and businesses?', 'Yes. Frost & Kretsch Plumbing provides residential and commercial plumbing service for homes, businesses, facilities, multifamily properties, and managed buildings.'], ['What if I do not know which service I need?', 'Call and describe the complete symptom, every fixture or area affected, and when the problem began. The team will help identify the appropriate first step.'], ['Where do you provide service?', 'Frost & Kretsch Plumbing serves properties across Macomb, Oakland, and Wayne counties from the Chesterfield headquarters. Call with the exact address to confirm coverage.']])}${reviewProof()}${cta()}</main>${footer()}`;
  }

  function residentialRevision() {
    return `${header()}<main id="main"><section class="hero" style="--hero:url('images/residential-uniform-v3.png');--hero-position:center 48%"><div class="wrap"><div class="hero-content"><div class="eyebrow">Residential plumbing services</div><h1>Residential plumbing services for Southeast Michigan homes.</h1><p>Emergency, drain, sewer, water-heater, sump-pump, pipe, gas-line, water-treatment, and fixture plumbing across Macomb, Oakland, and Wayne counties.</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>${trustBar()}<section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Start with the symptoms</div><h2>One visible problem may involve a connected system.</h2><p>A dripping fixture may involve a worn component, shutoff, supply connector, pressure condition, or damaged pipe. A slow drain may be isolated to one trap or branch, while several changing fixtures can point toward the main sewer. Water around a mechanical room may come from piping, a water heater, drainage, or the sump system.</p><p>Tell the team where the condition appears, when it started, whether it has happened before, and every fixture or room affected. Those details help distinguish a focused repair from a wider drainage, pressure, equipment, or piping concern.</p><h2>Common reasons homeowners call</h2><ul><li>Active leaks, burst piping, failed valves, and no usable water</li><li>Slow drains, recurring clogs, and sewer backups</li><li>No hot water, leaking tanks, or replacement planning</li><li>Sump-pump, discharge, alarm, and battery-backup concerns</li><li>Hidden moisture, slab-leak symptoms, and damaged piping</li><li>Toilet, faucet, kitchen, bathroom, gas-line, and water-treatment needs</li></ul>${urgentCallout()}</article><aside class="sidebar"><div class="sidebar-card"><h3>Prepare for the visit</h3><p>Property address and best contact</p><p>Every affected room or fixture</p><p>Visible water, sewage, odor, or noise</p><p>Recent remodeling or prior repairs</p><p>Equipment model information when safely available</p></div><div class="sidebar-card"><h3>Need help choosing?</h3><a class="btn btn-primary btn-small" href="${business.phoneHref}">${business.phoneDisplay}</a></div></aside></div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Residential services</div><h2 class="section-title">Choose the service that matches the problem.</h2></div><p class="lead">If several systems are involved, call with the complete symptom rather than trying to choose one category.</p></div><div class="service-grid">${serviceGrid(residentialSlugs)}</div></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Respect for the home</div><h2 class="section-title">Plan the work around access, finishes, and the people living there.</h2></div></div>${processCards([['Protect the immediate area', 'Identify active water, sewage, electrical, gas, and access risks before work begins.'], ['Trace the source', 'Evaluate the affected fixture or equipment along with connected piping, drains, shutoffs, or discharge routes.'], ['Explain the repair choice', 'Review why repair, cleaning, replacement, testing, or opening a finished surface is being recommended.'], ['Test before completion', 'Check operation and visible connections, then explain maintenance or restoration that remains.']])}</div></section><section class="section section-alt"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Homes of different ages</div><h2>Plumbing access changes from one property to the next.</h2><p>Older homes may contain several generations of supply and drain materials. Newer homes can have finished basements, long branch runs, high-efficiency equipment, and carefully finished surfaces that require a focused access plan. Condominiums may add shared lines, association rules, and responsibility boundaries.</p><p>Frost &amp; Kretsch Plumbing serves detached homes, condominiums, townhomes, multifamily properties, and owner-occupied or managed residences. Share any known building rules, common plumbing, previous work, or access limitations when scheduling.</p></article><aside class="sidebar"><div class="sidebar-card"><h3>Service base</h3><p>${business.address}</p><a href="${pageUrl('service-areas')}">Explore service coverage →</a></div></aside></div></section>${faq([['Do you provide emergency residential plumbing service?', 'Yes. Call the main number at any time for urgent plumbing help. Dispatch timing depends on location, active calls, access, and the condition reported.'], ['Can you help when several drains or fixtures are affected?', 'Yes. Shared symptoms may point toward a branch drain, main sewer, pressure condition, water source, or equipment problem and should be described together.'], ['Do you repair water heaters and sump pumps?', 'Yes. Residential service includes tank and tankless water heaters, sump pumps, alarms, backup systems, discharge lines, and connected piping.'], ['Do you work in condominiums or managed homes?', 'Yes. Share any association, access, shutoff, or property-management requirements when scheduling.']])}${reviewProof()}${cta('Request residential plumbing service')}</main>${footer()}`;
  }

  function commercialRevision() {
    return `${header()}<main id="main"><section class="hero" style="--hero:url('images/commercial-hero-v4.png');--hero-position:center 42%"><div class="wrap"><div class="hero-content"><div class="eyebrow">Commercial plumbing services</div><h1>Commercial plumbing services in Macomb, Oakland, and Wayne counties.</h1><p>Responsive service for businesses, facilities, multifamily buildings, managed properties, and high-use plumbing systems across Macomb, Oakland, and Wayne counties.</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>${trustBar()}<section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Plumbing that affects operations</div><h2>The service plan must fit the building and the people using it.</h2><p>Commercial plumbing can involve high-use restrooms, tenant spaces, kitchens, mechanical rooms, shared piping, buried services, and operating schedules that limit access or shutdown time. The plumbing condition matters, but so do customers, employees, tenants, equipment, inventory, and sanitation requirements.</p><p>When you call, identify the site contact, affected area, business hours, access restrictions, shutoff information, and whether the condition is active. Explain any approval, security, tenant-notification, or scheduling requirements so the service can be coordinated around the property.</p><h2>Common commercial calls</h2><ul><li>Active leaks, burst piping, and failed shutoffs</li><li>Restroom, kitchen, floor-drain, and main-line stoppages</li><li>Recurring sewer problems that require cleaning and camera inspection</li><li>Water-heater, gas-line, fixture, and piping service</li><li>Underground-line repair and excavation planning</li><li>Plumbing coordination for occupied or managed properties</li></ul>${urgentCallout()}</article><aside class="sidebar"><div class="sidebar-card"><h3>Information to have ready</h3><p>Site address and property use</p><p>On-site contact and access procedure</p><p>Operating hours and shutdown limits</p><p>Affected fixtures, tenants, or departments</p><p>Prior repairs and recurring history</p></div><div class="sidebar-card"><h3>Urgent commercial condition?</h3><a class="btn btn-primary btn-small" href="${business.phoneHref}">${business.phoneDisplay}</a></div></aside></div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Commercial services</div><h2 class="section-title">Service for the building systems involved.</h2></div><p class="lead">The team can coordinate diagnosis, cleaning, repair, replacement, and underground work through one main contact number.</p></div><div class="service-grid">${serviceGrid(commercialSlugs)}</div></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Coordinated service</div><h2 class="section-title">Keep the call moving from access to completion.</h2></div></div>${processCards([['Establish the site contact', 'Confirm who can provide access, approve work, coordinate shutoffs, and receive updates.'], ['Define the operational impact', 'Identify occupied areas, sanitation concerns, business hours, tenants, equipment, and shutdown limits.'], ['Inspect and explain the scope', 'Trace the affected system and explain the repair, cleaning, replacement, or investigation recommended.'], ['Verify and communicate', 'Test completed work where accessible and provide the site contact with findings, operating notes, and remaining needs.']])}</div></section><section class="section section-alt"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Property types</div><h2>Different buildings require different coordination.</h2><p>Frost &amp; Kretsch Plumbing supports offices, retail spaces, restaurants, light industrial properties, medical and professional spaces, multifamily buildings, community facilities, and managed properties. The exact service depends on access, use, equipment, piping, and the confirmed condition.</p><p>For planned work, share drawings, equipment information, previous reports, access windows, and known shutdown requirements when available. For an emergency, call first and describe any active water release, sewage exposure, or loss of essential fixtures.</p></article><aside class="sidebar"><div class="sidebar-card"><h3>Chesterfield dispatch base</h3><p>${business.address}</p><a href="${pageUrl('service-areas')}">View service coverage →</a></div></aside></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Commercial planning examples</div><h2 class="section-title">Prepare the visit around how the property operates.</h2></div><p class="lead">The same plumbing symptom can require a different plan in a restaurant, multifamily building, office, or managed facility.</p></div><div class="principle-grid"><article class="principle-card"><h3>Restaurant and retail shutdowns</h3><p>Identify the affected kitchen, restroom, floor drain, grease-producing area, or customer space; note operating hours and sanitation concerns; and confirm who can approve a temporary shutdown or after-hours visit.</p></article><article class="principle-card"><h3>Multifamily and shared systems</h3><p>List every affected unit, floor, stack, riser, or common area. Tenant access, shared shutoffs, property-manager approval, and communication with occupants should be coordinated before opening walls or interrupting service.</p></article><article class="principle-card"><h3>Facilities and managed properties</h3><p>Provide the site contact, access and security procedure, drawings or prior reports, equipment restrictions, parking or loading information, and the person authorized to review additional work if the diagnosis changes.</p></article></div></div></section>${faq([['Do you provide emergency commercial plumbing service?', 'Yes. Call the main number at any time for active leaks, sewage backups, burst piping, failed essential equipment, and other urgent plumbing conditions.'], ['Can you coordinate around an occupied property?', 'Yes. Share operating hours, access restrictions, tenants, customers, security procedures, and communication requirements when scheduling.'], ['Do you handle commercial drains and sewer lines?', 'Yes. Commercial service includes drain cleaning, hydro jetting when appropriate, camera inspection, sewer evaluation, underground repair planning, and excavation when required.'], ['Can you work with a property manager or facilities contact?', 'Yes. Identify the person who can provide access, approve work, coordinate occupants, and receive updates.']])}${reviewProof()}${cta('Request commercial plumbing service')}</main>${footer()}`;
  }

  function serviceAreaRevision() {
    const countyGroups = [
      ['Macomb County', [['Chesterfield', 'chesterfield'], ['Warren', 'warren'], ['Sterling Heights', 'sterling-heights'], ['Clinton Township', 'clinton-township'], ['St. Clair Shores', 'st-clair-shores']]],
      ['Oakland County', [['Troy', 'troy'], ['Rochester Hills', 'rochester-hills'], ['Southfield', 'southfield']]],
      ['Wayne County', [['Grosse Pointe coverage', 'grosse-pointe']]]
    ];
    return `${header()}<main id="main"><section class="hero" style="--hero:url('images/fleet-of-vans-shop-v5.jpg');--hero-position:center 42%"><div class="wrap"><div class="hero-content"><div class="eyebrow">Macomb • Oakland • Wayne</div><h1>Plumbing service area: Macomb, Oakland, and Wayne counties.</h1><p>Frost &amp; Kretsch Plumbing dispatches residential, commercial, drain, sewer, water-heater, and emergency service from its Chesterfield headquarters.</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>${trustBar()}<section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Featured communities</div><h2 class="section-title">Confirm service coverage for your property.</h2></div><p class="lead">The communities below have dedicated pages with useful local property context. The team also serves other eligible addresses across the three-county area.</p></div><div class="county-grid">${countyGroups.map(([county, cities]) => `<article class="county-card"><h3>${esc(county)}</h3><p>${cities.map(([name, slug]) => `<a href="${pageUrl(slug)}">${esc(name)}</a>`).join(' • ')}</p></article>`).join('')}</div></div></section><section class="section section-alt"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">One verified headquarters</div><h2>Every service-area call is handled from Chesterfield.</h2><p>Frost &amp; Kretsch Plumbing is located at ${business.address}. The other community pages describe service coverage; they do not represent additional offices or street addresses.</p><p>Call with the exact property address, property type, and a description of the problem. The team can confirm coverage, identify the likely specialty, and discuss the next available service path.</p>${urgentCallout()}</article><aside class="sidebar"><div class="sidebar-card"><h3>Headquarters</h3><p>Frost &amp; Kretsch Plumbing<br>${business.address}</p><a href="${business.phoneHref}">${business.phoneDisplay}</a><a href="mailto:${business.email}">${business.email}</a></div><div class="sidebar-card"><h3>Service types</h3>${serviceLinks(['emergency', 'drain-cleaning', 'sewer-camera', 'water-heater', 'sump-pump', 'leak-pipe'])}</div></aside></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">What happens when you call</div><h2 class="section-title">Prepare the service around the address and the problem.</h2></div></div>${processCards([['Share the exact address', 'The street address confirms coverage and helps the team consider travel, access, and the correct municipality.'], ['Describe the full symptom', 'Explain every fixture or area affected, when it started, and whether water or sewage is still moving.'], ['Confirm the property type', 'Homes, condominiums, businesses, facilities, and managed properties can have different access and coordination needs.'], ['Plan the visit', 'The team identifies the likely specialty, urgency, on-site contact, and information or access needed for the appointment.']])}</div></section>${faq([['Do you serve every address in the three counties?', 'Coverage depends on the exact address, service needed, schedule, and property access. Call with the service address so the team can confirm availability.'], ['Where is Frost & Kretsch Plumbing located?', `The headquarters is at ${business.address}. The other community pages describe coverage and are not separate offices.`], ['Do you serve both residential and commercial properties?', 'Yes. Service is available for homes, condominiums, businesses, facilities, multifamily buildings, and managed properties.'], ['Can I call after hours for an emergency?', 'Yes. Call the main number at any hour for active leaks, sewage backups, burst piping, failed sump systems, and other urgent plumbing conditions.']])}${reviewProof()}${cta('Confirm plumbing service for your address')}</main>${footer()}`;
  }

  function chesterfieldRevision() {
    return `${header()}<main id="main"><section class="hero" style="--hero:url('images/fleet-of-vans-shop-v5.jpg');--hero-position:center 42%"><div class="wrap"><div class="hero-content"><div class="eyebrow">Chesterfield headquarters</div><h1>Plumber in Chesterfield, MI, available 24/7.</h1><p>Residential, commercial, drain, sewer, water-heater, sump-pump, excavation, gas-line, and 24-hour emergency plumbing support.</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>${trustBar()}<section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Based in Chesterfield</div><h2>Local plumbing service for homes, businesses, and managed properties.</h2><p>Frost &amp; Kretsch Plumbing is located at ${business.address}. Chesterfield customers use the same main number for urgent plumbing, scheduled repairs, drain and sewer service, water heaters, sump systems, underground lines, fixtures, gas piping, and water treatment.</p><p>The most useful first step is a complete description of the condition. Share every fixture or room affected, when the problem began, whether it has happened before, and whether water or sewage is actively spreading.</p><h2>Common reasons Chesterfield customers call</h2><ul><li>Leaking fixtures, valves, supply lines, and exposed piping</li><li>Slow drains, recurring clogs, and main-line backups</li><li>Water-heater performance, leaks, and replacement planning</li><li>Sump-pump, discharge, alarm, and backup-system concerns</li><li>Commercial restroom, drain, piping, and equipment needs</li><li>Gas lines, underground sewer lines, and excavation work</li></ul>${urgentCallout()}</article><aside class="sidebar"><div class="sidebar-card"><h3>Headquarters</h3><p>Frost &amp; Kretsch Plumbing<br>${business.address}</p><a href="${business.phoneHref}">${business.phoneDisplay}</a><a href="mailto:${business.email}">${business.email}</a></div><div class="sidebar-card"><h3>Popular services</h3>${serviceLinks(['emergency', 'drain-cleaning', 'sewer-camera', 'water-heater', 'sump-pump', 'leak-pipe'])}</div>${nearbyCitiesCard('Chesterfield')}</aside></div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Chesterfield plumbing services</div><h2 class="section-title">Choose the service that fits the problem.</h2></div><p class="lead">If several systems are involved or the source is unclear, call with the complete symptoms.</p></div><div class="service-grid">${serviceGrid(allCoreSlugs)}</div></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">What to expect</div><h2 class="section-title">A clear service path from the first call.</h2></div></div>${processCards([['Describe the condition', 'Share the property address, affected fixtures, timing, urgency, and any recurring history.'], ['Prepare the right specialty', 'The team connects the symptoms to the likely drain, sewer, piping, equipment, fixture, or underground service.'], ['Inspect the connected system', 'The technician evaluates the visible failure and related components before recommending larger work.'], ['Review and verify', 'Understand the work proposed, what was completed, and any maintenance or remaining condition that still needs attention.']])}</div></section>${faq([['Where is Frost & Kretsch Plumbing located?', `The headquarters is at ${business.address}.`], ['Do you provide 24-hour emergency service in Chesterfield?', 'Yes. Call the main number at any hour for urgent plumbing help.'], ['Do you work with Chesterfield businesses and managed properties?', 'Yes. Service is available for businesses, facilities, multifamily buildings, and managed properties as well as homes.'], ['Can you help with sewer and underground line problems?', 'Yes. Service includes drain cleaning, hydro jetting when appropriate, camera inspection, sewer repair planning, trenchless options, and excavation when required.']])}${reviewProof()}${cta('Call the Chesterfield plumbing team')}</main>${footer()}`;
  }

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
    return result.slice(0, 4);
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
  function nearbyCitiesCard(city) {
    const list = nearbyCities[city] || [];
    if (!list.length) return '';
    return `<div class="sidebar-card"><h3>Nearby areas we serve</h3>${list.map(slug => `<a href="${pageUrl(slug)}">Plumber in ${esc(cityNames[slug])} →</a>`).join('')}<a href="${pageUrl('service-areas')}">Full service area →</a></div>`;
  }

  function richerLocationPage(data) {
    return `${header()}<main id="main"><section class="hero" style="--hero:url('${data.hero}');--hero-position:${data.position}"><div class="wrap"><div class="hero-content"><div class="eyebrow">${esc(data.eyebrow)}</div><h1>${esc(data.h1)}</h1><p>${esc(data.intro)}</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>${trustBar()}<section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Local plumbing notes for ${esc(data.city)}</div><h2>Property age, access, and drainage history shape the right response.</h2><p>${esc(data.local)}</p><p>When you call, tell us what you are seeing, when it started, and whether it gets worse in heavy rain or heavy use. Our Chesterfield-based plumbers serve ${esc(data.city)} homes and businesses 24/7.</p><h2>Common reasons customers call from ${esc(data.city)}</h2><ul>${data.calls.map(item => `<li>${esc(item)}</li>`).join('')}</ul>${urgentCallout()}</article><aside class="sidebar"><div class="sidebar-card"><h3>Plumbing services</h3>${serviceLinks(locationServiceSlugs)}</div>${nearbyCitiesCard(data.city)}<div class="sidebar-card"><h3>Dispatched from Chesterfield</h3><p>Frost &amp; Kretsch Plumbing<br>${business.address}</p><a href="${business.phoneHref}">${business.phoneDisplay}</a><p><small>This service-area page does not represent a separate ${esc(data.city)} office.</small></p></div></aside></div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">${esc(data.city)} property context</div><h2 class="section-title">Local details worth sharing when you call.</h2></div><p class="lead">These notes help customers describe the property and help the plumbing team prepare the visit.</p></div><div class="principle-grid">${data.issues.map(([title, copy]) => `<article class="principle-card"><h3>${esc(title)}</h3><p>${esc(copy)}</p></article>`).join('')}</div></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">What to expect</div><h2 class="section-title">Service prepared around the address and the condition.</h2></div></div>${processCards([['Confirm the property', 'Share the exact address, property type, on-site contact, and any association or access requirements.'], ['Describe the full problem', 'Identify every fixture, room, or system affected and whether the symptoms are active, recurring, or related to weather or heavy use.'], ['Inspect before larger work', 'The technician evaluates the connected system and gathers evidence before recommending replacement, excavation, or extensive opening.'], ['Review the completed service', 'Understand what was found, what was completed, and any maintenance, monitoring, restoration, or future work that remains.']])}</div></section><section class="section section-alt"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Homes and commercial properties</div><h2>Service for different building types.</h2><p>Frost &amp; Kretsch Plumbing serves eligible homes, condominiums, multifamily buildings, businesses, facilities, and managed properties in ${esc(data.city)}. Access, shared piping, finished areas, operating hours, and shutdown requirements can affect the service plan.</p><p>All ${esc(data.city)} calls are handled from the headquarters at ${business.address}. No separate office or street address is represented in ${esc(data.city)}.</p></article><aside class="sidebar"><div class="sidebar-card"><h3>Need help choosing a service?</h3><p>Call with the complete symptoms and the team will help identify the appropriate first step.</p><a class="btn btn-primary btn-small" href="${business.phoneHref}">${business.phoneDisplay}</a></div></aside></div></section>${faq(cityFaqs(data))}${reviewProof()}${cta(`Request plumbing service for a ${data.city} property`)}</main>${footer()}`;
  }

  function grossePointeCoveragePage(data) {
    return `${header()}<main id="main"><section class="hero" style="--hero:url('${data.hero}');--hero-position:${data.position}"><div class="wrap"><div class="hero-content"><div class="eyebrow">Grosse Pointe service coverage</div><h1>Confirm service for your Grosse Pointe address.</h1><p>${esc(data.intro)}</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="${pageUrl('contact')}">Request service</a></div></div></div></section>${trustBar()}<section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Coverage confirmation</div><h2>Call with the exact address and plumbing problem.</h2><p>${esc(data.local)}</p><p>Share whether the condition involves an active leak, backup, no hot water, sump-pump concern, fixture problem, or another plumbing need. The Chesterfield team will confirm whether the address and service can be accommodated.</p><h2>Helpful details to share</h2><ul>${data.calls.map(item => `<li>${esc(item)}</li>`).join('')}</ul>${urgentCallout()}</article><aside class="sidebar"><div class="sidebar-card"><h3>Chesterfield headquarters</h3><p>Frost &amp; Kretsch Plumbing<br>${business.address}</p><a href="${business.phoneHref}">${business.phoneDisplay}</a><p><small>There is no Frost &amp; Kretsch Plumbing office represented in Grosse Pointe.</small></p></div><div class="sidebar-card"><h3>Common services</h3>${serviceLinks(['emergency', 'drain-cleaning', 'sewer-camera', 'water-heater', 'leak-pipe', 'fixtures'])}</div>${nearbyCitiesCard('Grosse Pointe')}</aside></div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Property care</div><h2 class="section-title">Plan around older finishes, access, and the connected system.</h2></div></div><div class="principle-grid">${data.issues.map(([title, copy]) => `<article class="principle-card"><h3>${esc(title)}</h3><p>${esc(copy)}</p></article>`).join('')}</div></div></section>${faq(data.faqs)}${cta('Confirm service for a Grosse Pointe property')}</main>${footer()}`;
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
  renderers['grosse-pointe'] = () => grossePointeCoveragePage(locationPages['grosse-pointe']);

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
    warren:['images/dsc09538.webp','center 48%'],
    'sterling-heights':['images/team-office-staff-wide-v5.jpg','center 44%'],
    'clinton-township':['images/tech-andrew-vans-v16.jpg','center 52%'],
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
  const slugs=['architecture','services','residential','commercial','service-areas','chesterfield','warren','sterling-heights','clinton-township','st-clair-shores','troy','rochester-hills','southfield','grosse-pointe'];
  const boilerplateCard=/^(Chesterfield headquarters|Headquarters|Chesterfield dispatch base|Service base|Dispatched from Chesterfield|Need help choosing\??|Need help choosing a service\??|Urgent commercial condition\??)$/i;
  const boilerplateParagraph=/does not represent a separate|no separate office or street address|handled from the headquarters|additional offices or street addresses|there is no Frost & Kretsch Plumbing office represented/i;

  function cleanHtml(html){
    html=html
      .replace('Frost &amp; Kretsch Plumbing dispatches residential, commercial, drain, sewer, water-heater, and emergency service from its Chesterfield headquarters.','Frost &amp; Kretsch Plumbing provides residential, commercial, drain, sewer, water-heater, and emergency service throughout Macomb, Oakland, and Wayne counties.')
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
      if(heading.textContent.trim()==='Every service-area call is handled from Chesterfield.')heading.textContent='Coverage planned around the property and the problem.';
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
