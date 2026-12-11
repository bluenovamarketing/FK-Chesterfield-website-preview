function utilityCardGrid(items,extraClass=''){
  const classes=['cards','offering-grid',extraClass].filter(Boolean).join(' ');
  return `<div class="${classes}">${items.map(([title,copy])=>`<article class="card"><div class="card-body"><h3>${esc(title)}</h3><p>${esc(copy)}</p></div></article>`).join('')}</div>`;
}

function utilityFaqGroup(title,items){
  return `<section class="section section-alt faq-topic-section"><div class="wrap faq-wrap"><div><div class="eyebrow">Plumbing FAQ</div><h2 class="section-title">${esc(title)}</h2></div><div class="faq-list">${items.map(([question,answer])=>`<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join('')}</div></div></section>`;
}

function reviewsPageCustomer(){
  const themes=[
    ['Communication','Customers value knowing what the plumber found, what the recommended work addresses, and what to expect next.'],
    ['Responsiveness','Plumbing problems can disrupt a home or business quickly. Feedback often focuses on how the team handled the call, kept the customer informed, and responded to the condition.'],
    ['Care around the property','Customers notice preparation, attention around finished spaces, and whether the work area is treated with respect from arrival through cleanup.'],
    ['Problem solving','The most useful feedback explains the original symptom, the diagnosis, and whether the completed repair, cleaning, inspection, or installation addressed the problem.']
  ];
  const services=[
    ['Emergency plumbing','Active leaks, burst piping, sewage backups, failed sump systems, and other urgent conditions.'],
    ['Drain and sewer service','Recurring clogs, slow drains, backups, hydro jetting, sewer cameras, and line repairs.'],
    ['Water heaters and equipment','Tank and tankless service, sump pumps, water treatment, and related piping.'],
    ['Everyday plumbing repairs','Leaks, toilets, faucets, fixtures, valves, supply lines, and gas piping.']
  ];
  return `${header()}<main id="main"><section class="simple-hero"><div class="wrap"><div class="eyebrow">Customer reviews</div><h1>See what customers say about Frost &amp; Kretsch Plumbing.</h1><p>Read recent feedback from customers who called Frost &amp; Kretsch Plumbing for plumbing, drain, sewer, water-heater, and related service across Southeast Michigan.</p><div class="hero-actions"><a class="btn btn-primary" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-outline" href="${pageUrl('contact')}">Request plumbing service</a></div></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Current Google rating</div><h2 class="section-title">Experiences from homes and businesses we serve.</h2></div><div class="review-summary" aria-label="Google rating summary"><strong>4.7</strong><span>271 Google reviews</span><small>Frost &amp; Kretsch Plumbing in Chesterfield</small></div></div><p class="lead">Every plumbing call is different, but customer feedback can help you understand how a company communicates, protects the property, explains its findings, and follows through on the work.</p>${utilityCardGrid(themes)}</div></section><section class="section section-alt"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Reading customer feedback</div><h2>Look beyond the star rating.</h2><p>A detailed review can tell you what kind of property was involved, whether the problem was urgent or planned, how the options were explained, and how the work was completed. Those details are more useful than a rating alone when you are deciding who to call.</p><ul class="checklist"><li>Was the plumbing problem clearly diagnosed?</li><li>Were the recommended options explained in plain language?</li><li>Did the team communicate about access, timing, and the work area?</li><li>Did the reviewer describe the completed result?</li><li>Was the service residential, commercial, drain, sewer, equipment, or underground work?</li></ul></article><aside class="sidebar"><div class="sidebar-card"><h3>Frost &amp; Kretsch Plumbing</h3><p>${business.address}</p><a href="${business.phoneHref}">${business.phoneDisplay}</a><a href="mailto:${business.email}">${business.email}</a></div></aside></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Need a similar service?</div><h2 class="section-title">Start with the plumbing problem you are experiencing.</h2></div></div>${utilityCardGrid(services)}</div></section>${faq([['Where can I read the most recent reviews?','Use the current Google feedback displayed for Frost & Kretsch Plumbing to see customer comments, dates, ratings, and the complete wording submitted by each reviewer.'],['Can I contact Frost & Kretsch Plumbing about a service experience?',`Yes. Call ${business.phoneDisplay} or email ${business.email}. Include the service address, approximate service date, and the best way to reach you.`],['Where is Frost & Kretsch Plumbing located?',`Frost & Kretsch Plumbing is located at ${business.address} and serves properties across Macomb, Oakland, and Wayne counties.`]])}${cta('Need plumbing help? Call the Chesterfield team.')}</main>${footer()}`;
}

function financingCouponsPageCustomer(){
  const offers=[
    ['$20 off drain cleaning','Ask whether the drain-cleaning offer applies to the affected fixture, branch drain, or main line when scheduling.'],
    ['$50 off hot-water replacement','Available for qualifying water-heater replacement. Confirm the equipment and service requirements with the team.'],
    ['$45 off general plumbing','Ask whether the offer applies to the planned plumbing repair or installation before authorizing work.'],
    ['$99 off sewer jetting','Available for eligible sewer-jetting service when pipe condition, access, and the type of buildup make jetting appropriate.']
  ];
  return `${header()}<main id="main"><section class="simple-hero"><div class="wrap"><div class="eyebrow">Plumbing savings and payment questions</div><h1>Current plumbing coupons for qualifying service.</h1><p>Review the available offers below, mention the coupon when scheduling, and confirm that it applies before work begins.</p><div class="hero-actions"><a class="btn btn-primary" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-outline" href="${pageUrl('contact')}">Request service</a></div></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Current offers</div><h2 class="section-title">Ask about these plumbing coupons when you call.</h2></div><p class="lead">Offers apply only to qualifying work and may change. The office can confirm availability, exclusions, and whether a coupon applies to the service being scheduled.</p></div>${utilityCardGrid(offers)}</div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">How to use an offer</div><h2 class="section-title">Confirm the coupon before service begins.</h2></div></div><div class="process"><div class="step"><h3>Mention it when scheduling</h3><p>Tell the office which coupon you want to use and describe the plumbing problem.</p></div><div class="step"><h3>Confirm that the work qualifies</h3><p>The team will confirm whether the offer applies to the planned service and explain any exclusions.</p></div><div class="step"><h3>Present it before authorization</h3><p>Make sure the coupon is noted before the qualifying work begins.</p></div><div class="step"><h3>Keep the service details</h3><p>Retain the estimate, authorization, or invoice with the applied discount for your records.</p></div></div></div></section><section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Payment planning</div><h2>Ask about current options for larger plumbing projects.</h2><p>Sewer replacement, excavation, water-heater replacement, major pipe repair, and other larger projects can require additional budgeting. Ask the office what payment or financing options are currently available for the proposed work. Availability, approval, rates, terms, and eligibility depend on the option offered at that time.</p><h3>Helpful questions</h3><ul><li>Does the current option apply to this type of plumbing work?</li><li>Is an application or credit decision required?</li><li>What amount, term, rate, or fee applies?</li><li>When is payment due?</li><li>Can a coupon be used with the selected payment option?</li></ul><h3>Coupon terms</h3><ul><li>Mention the coupon when scheduling and before work begins.</li><li>Offers apply only to qualifying service.</li><li>Coupons cannot be combined with another offer unless Frost &amp; Kretsch Plumbing confirms otherwise.</li><li>Availability and terms may change.</li><li>The team will confirm the discount before qualifying work is authorized.</li></ul></article><aside class="sidebar"><div class="sidebar-card"><h3>Confirm an offer</h3><a href="${business.phoneHref}">${business.phoneDisplay}</a><a href="mailto:${business.email}">${business.email}</a></div></aside></div></section>${faq([['Can two coupons be combined?','Coupons cannot be combined unless Frost & Kretsch Plumbing confirms otherwise. Ask which single offer provides the best fit for the planned service.'],['Can I apply a coupon after the work is complete?','Mention the coupon before service begins so the office and technician can confirm eligibility and document the offer correctly.'],['Does every drain or sewer call qualify for a coupon?','No. Eligibility depends on the service performed. Describe the problem and confirm the applicable offer when scheduling.'],['Are payment options guaranteed?','No. Availability and approval depend on the option being offered, the project, and any applicable eligibility requirements. Ask for the current details before authorizing work.']])}${cta('Call to confirm a plumbing offer.')}</main>${footer()}`;
}

const customerFaqGroups=[
  ['Emergency service and scheduling',[
    ['Do you provide 24-hour emergency plumbing service?',`Yes. Call ${business.phoneDisplay} at any hour for active leaks, burst piping, sewage backups, failed sump systems, loss of essential plumbing, and other urgent conditions.`],
    ['What should I do while waiting during an active leak?','Keep people away from standing water and electrical hazards. If you know the correct water shutoff and can reach it safely, shutting off the affected supply may reduce damage. Do not enter an unsafe area or work around gas or energized equipment.'],
    ['What should I do during a sewage backup?','Stop using water and plumbing fixtures, keep people and pets away from the affected area, and call for service. Avoid chemical drain cleaners because they can create additional exposure risks.'],
    ['Can I request same-day service for a non-emergency?','Yes. Same-day availability depends on the location, access, type of plumbing problem, and calls already in progress. Call early and describe the complete condition.'],
    ['What information should I have when I call?','Share the service address, property type, affected fixtures or systems, when the problem began, whether water or sewage is actively spreading, and any recent repair, freezing, storm, or excavation history.']
  ]],
  ['Drains and sewers',[
    ['Is hydro jetting better than snaking a drain?','They address different conditions. A mechanical cable can open many blockages; hydro jetting can remove more buildup from the pipe walls when access and pipe condition make it appropriate.'],
    ['When is a sewer camera useful?','A camera can help after recurring clogs, before a major sewer repair, or when the technician needs to document and locate roots, offsets, breaks, standing water, or another visible condition.'],
    ['Can a camera see through a complete blockage?','Not reliably. The line may need to be opened and cleaned before the camera can travel far enough to capture useful footage.'],
    ['Does a recurring backup mean the sewer line must be replaced?','No. Repeat symptoms can come from buildup, roots, offsets, damaged pipe, a low section, or another condition. Cleaning results, camera footage, line location, access, and repair history help determine whether repair or replacement is justified.'],
    ['Is trenchless sewer repair always possible?','No. Pipe material, diameter, alignment, collapse, access, utilities, defect location, and the available repair method all affect whether a trenchless option is suitable.']
  ]],
  ['Water heaters, sump pumps, and equipment',[
    ['Do you work on tank and tankless water heaters?','Yes. Frost & Kretsch Plumbing provides diagnosis, repair, replacement, and installation planning for tank and tankless systems.'],
    ['How do I decide whether to repair or replace a water heater?','Consider the confirmed failure, equipment age and condition, safety, repair scope, hot-water demand, efficiency, utility requirements, and whether the current system still fits the property.'],
    ['When should a sump pump be replaced?','Replacement may be appropriate when the pump fails testing, cannot keep up with normal inflow, has unreliable controls, shows significant wear, or no longer fits the discharge and capacity requirements.'],
    ['Will a battery-backup sump system work during an outage?','A dedicated battery-backup system can operate its own backup pump during an outage. Runtime and capacity depend on the equipment, battery condition, inflow, and maintenance.'],
    ['How often should I test my sump pump?','Test it before wet seasons and after service, outages, or long idle periods. Follow the equipment instructions and keep the basin and discharge path accessible.']
  ]],
  ['Leaks, piping, and gas lines',[
    ['Can every hidden leak be found without opening a wall or floor?','No. Detection tools can narrow the source, but some failures require limited access to confirm the exact pipe and complete a durable repair.'],
    ['What are possible signs of a slab leak?','Possible signs include unexplained water-meter movement, warm or damp floor areas, reduced pressure, the sound of running water, or moisture near the slab edge. These symptoms can have other causes and require diagnosis.'],
    ['Do you repair the pipe after finding a leak?','Yes. Repair options depend on the pipe material, location, access, system condition, and whether a localized repair, reroute, or broader replacement is more appropriate.'],
    ['What should I do if I smell gas?','Leave the area immediately, avoid flames and electrical switches, and call the gas utility or emergency services from a safe location. Do not attempt to find or repair the leak yourself.'],
    ['Can you install a gas line for a new appliance?','Yes, when the existing system has capacity and the route, sizing, shutoffs, appliance requirements, testing, permits, and inspection can be addressed correctly.']
  ]],
  ['Fixtures and water treatment',[
    ['Should I repair or replace a leaking toilet or faucet?','The answer depends on the source of the leak, fixture condition, available parts, shutoffs, connections, mounting, water use, appearance, and whether the problem keeps returning.'],
    ['Can you install a customer-supplied fixture?','Often, yes. Confirm the model, included parts, compatibility, condition, and any warranty limitations when scheduling.'],
    ['What does a water softener address?','A conventional softener addresses hardness minerals such as calcium and magnesium. It is not designed to remove every contaminant or replace all filtration.'],
    ['Do I need a water test before choosing filtration?','Testing is recommended when the concern is not already documented, especially for a private well, health-related question, iron, odor, unusual discoloration, or another specific water concern.']
  ]],
  ['Company, coverage, and appointments',[
    ['Where is Frost & Kretsch Plumbing located?',`Frost & Kretsch Plumbing is located at ${business.address}.`],
    ['What areas do you serve?','The Chesterfield team serves properties across Macomb, Oakland, and Wayne counties. Call with the exact address to confirm coverage.'],
    ['Do you serve homes and commercial properties?','Yes. Frost & Kretsch Plumbing provides residential and commercial plumbing support for homeowners, businesses, facilities, and managed properties.'],
    ['How should I prepare for the appointment?','Clear reasonable access to the affected fixture, equipment, cleanout, shutoff, or utility area. Secure pets, note every affected fixture, and gather equipment or previous repair information when available.']
  ]]
];

function faqPageCustomer(){
  return `${header()}<main id="main"><section class="simple-hero"><div class="wrap"><div class="eyebrow">Plumbing questions answered</div><h1>Plumbing FAQ: answers to common questions.</h1><p>Learn what to do during an urgent problem, what information to share, how common plumbing services differ, and when an inspection may be useful.</p><div class="hero-actions"><a class="btn btn-primary" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-outline" href="${pageUrl('contact')}">Request service</a></div></div></section>${customerFaqGroups.map(([title,items])=>utilityFaqGroup(title,items)).join('')}${cta('Still have a plumbing question? Call the Chesterfield team.')}</main>${footer()}`;
}

function blogPageCustomer(){
  const categories=[
    ['Drains and sewer systems','Recurring clogs, hydro jetting, sewer cameras, root intrusion, backup warning signs, repair options, and ways to protect a drain system.'],
    ['Water heaters and equipment','Tank and tankless water heaters, sump pumps, battery backups, water softening, filtration, maintenance, and replacement planning.'],
    ['Leaks, pipes, and fixtures','Hidden-leak warning signs, pipe materials, shutoffs, toilets, faucets, kitchen and bathroom fixtures, and repair-versus-replacement decisions.'],
    ['Emergency preparation','Practical steps for active leaks, sewage backups, frozen piping, failed sump systems, gas odors, and other urgent conditions.'],
    ['Commercial plumbing','High-use fixtures, business interruption, property access, shutdown planning, drain maintenance, and communication for occupied buildings.'],
    ['Seasonal plumbing care','Cold-weather preparation, wet-season sump testing, exterior piping, vacation checklists, and routine maintenance reminders.']
  ];
  const topics=[
    ['Why does the same drain keep clogging?','Learn how the number of affected fixtures, the time between clogs, pipe condition, buildup, roots, and the location of the blockage shape the next step.'],
    ['When does a sewer camera help?','Understand what a camera can show, why a line may need cleaning first, and how footage can support a repair decision.'],
    ['Repair or replace a water heater?','Compare age, failure type, condition, hot-water demand, fuel or power, venting, space, and the likely repair scope.'],
    ['How should a sump pump be tested?','Review the pump, float, check valve, basin, discharge, power source, alarm, and backup system before severe weather arrives.'],
    ['What are signs of a hidden water leak?','Watch for unexplained meter movement, damp finishes, pressure changes, water sounds, slab-edge moisture, or recurring staining.'],
    ['What should I do during a plumbing emergency?','Protect people first, avoid electrical and gas hazards, limit water only when it is safe, stop fixture use during a backup, and call for help.']
  ];
  return `${header()}<main id="main"><section class="simple-hero"><div class="wrap"><div class="eyebrow">Plumbing advice and resources</div><h1>Plumbing tips and advice from Frost & Kretsch.</h1><p>Learn what common symptoms may mean, which details are useful when calling, and when a plumbing problem needs professional attention.</p><div class="hero-actions"><a class="btn btn-primary" href="#plumbing-topics">Browse plumbing topics</a><a class="btn btn-outline" href="${pageUrl('contact')}">Request service</a></div></div></section><section class="section" id="plumbing-topics"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Explore by topic</div><h2 class="section-title">Find information for the system you are dealing with.</h2></div></div>${utilityCardGrid(categories)}</div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Popular questions</div><h2 class="section-title">Start with the symptom you are seeing.</h2></div></div>${utilityCardGrid(topics)}</div></section><section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Prepare better questions</div><h2>Advice supports—but does not replace—diagnosis.</h2><p>Plumbing symptoms can overlap. A wet floor can come from a supply leak, drain, water heater, fixture, sump system, or another nearby source. Several slow fixtures may point toward a branch drain or main sewer instead of separate clogs. Use the resources to gather useful information, then rely on on-site findings before choosing a repair.</p><ul class="checklist"><li>Note when the condition began and whether it is changing.</li><li>Identify every affected fixture, room, or system.</li><li>Record equipment information when it is visible and safe to access.</li><li>Avoid chemical drain cleaners, gas components, and unsafe electrical areas.</li><li>Call promptly when water or sewage is actively spreading.</li></ul></article><aside class="sidebar"><div class="sidebar-card"><h3>Need service now?</h3><p>Articles can help you understand a problem, but they cannot stop an active leak or clear a backup.</p><a class="btn btn-primary btn-small" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a href="${pageUrl('services')}">Explore plumbing services →</a><a href="${pageUrl('faq')}">Read plumbing FAQs →</a></div></aside></div></section>${cta('Talk with Frost & Kretsch Plumbing.')}</main>${footer()}`;
}

function contactPageCustomer(){
  return `${header()}<main id="main"><section class="hero" style="--hero:url('images/team-office-staff-wide-v5.jpg');--hero-position:center 58%"><div class="wrap"><div class="hero-content"><div class="eyebrow">Contact Frost &amp; Kretsch Plumbing</div><h1>Contact Frost & Kretsch Plumbing in Chesterfield, MI.</h1><p>Call for urgent plumbing help or send the service details for a planned appointment. The more complete the description, the easier it is to prepare the right type of visit.</p><div class="hero-actions"><a class="btn btn-primary phone-cta" href="${business.phoneHref}">Call ${business.phoneDisplay}</a><a class="btn btn-secondary" href="#service-request">Request service</a></div></div></div></section><section class="section" id="service-request"><div class="wrap contact-layout"><div class="contact-form-panel"><div class="eyebrow">Request plumbing service</div><h2>Share the problem and the best way to reach you.</h2><p>For an active leak, sewage backup, gas odor, burst pipe, failed sump system, or another condition that may worsen while you wait, call instead of relying on an online request.</p><form class="contact-form" aria-label="Request plumbing service" onsubmit="return false"><div class="field-grid"><label>First name <span aria-hidden="true">*</span><input type="text" autocomplete="given-name" required></label><label>Last name <span aria-hidden="true">*</span><input type="text" autocomplete="family-name" required></label><label>Phone <span aria-hidden="true">*</span><input type="tel" autocomplete="tel" required></label><label>Email <span aria-hidden="true">*</span><input type="email" autocomplete="email" required></label><label>Service address <span aria-hidden="true">*</span><input type="text" autocomplete="street-address" required></label><label>City <span aria-hidden="true">*</span><input type="text" autocomplete="address-level2" required></label></div><label>Property type<select><option>Home</option><option>Business</option><option>Managed property</option><option>Other</option></select></label><label>Service needed<select><option>Not sure</option><option>Emergency plumbing</option><option>Drain or sewer</option><option>Water heater</option><option>Sump pump</option><option>Leak or pipe</option><option>Gas line</option><option>Water treatment</option><option>Fixture plumbing</option><option>Commercial plumbing</option></select></label><div class="field-grid"><label>When did the problem begin?<input type="text"></label><label>Is water or sewage actively spreading?<select><option>Not sure</option><option>Yes</option><option>No</option></select></label></div><label>Message <span aria-hidden="true">*</span><textarea rows="6" required></textarea></label><label>Preferred contact method<select><option>Phone</option><option>Email</option><option>Text</option></select></label><label class="consent-field"><input type="checkbox"> <span>I agree to receive service-related text messages. Message and data rates may apply.</span></label><button class="btn btn-primary" type="submit">Send service request</button></form></div><aside class="contact-sidebar"><div class="sidebar-card"><div class="eyebrow">Contact details</div><h2>Frost &amp; Kretsch Plumbing</h2><p>${business.address}</p><p><a href="${business.phoneHref}">${business.phoneDisplay}</a></p><p><a href="mailto:${business.email}">${business.email}</a></p><p>Urgent plumbing calls are accepted 24 hours a day, seven days a week.</p></div><div class="map-card"><div><strong>Chesterfield headquarters</strong><br>${business.address}</div></div></aside></div></section><section class="section section-alt"><div class="wrap split"><div class="split-media"><img src="assets/images/team-crew-van-close-v16.jpg" alt="Frost and Kretsch Plumbing crew and service van"></div><div class="split-copy"><div class="eyebrow">Helpful details</div><h2>What to include with a service request.</h2><ul class="checklist"><li>Exact service address and property type</li><li>Every fixture, room, or system affected</li><li>When the condition began and whether it is getting worse</li><li>Whether water or sewage is actively spreading</li><li>Equipment type or visible model information when known</li><li>Previous cleaning, repair, camera, or inspection findings</li><li>Access instructions, pets, tenants, or property contacts</li><li>Photos when they can be taken safely</li></ul></div></div></section><section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">After you contact us</div><h2 class="section-title">From service request to the next step.</h2></div></div><div class="process"><div class="step"><h3>We review the condition</h3><p>The details help identify the urgency, likely plumbing specialty, and information needed for the visit.</p></div><div class="step"><h3>Coverage is confirmed</h3><p>The office confirms the property address, service coverage, and the available scheduling path.</p></div><div class="step"><h3>The plumber evaluates</h3><p>On-site findings guide the appropriate repair, replacement, cleaning, inspection, testing, or excavation recommendation.</p></div><div class="step"><h3>You review the next step</h3><p>The proposed work should connect directly to the condition that was found and explain any related access or follow-up needs.</p></div></div></div></section><section class="section section-alt"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Service area</div><h2>Based in Chesterfield and serving three counties.</h2><p>Frost &amp; Kretsch Plumbing serves homes, businesses, facilities, and managed properties across Macomb, Oakland, and Wayne counties. Call with the exact address to confirm coverage.</p></article><aside class="sidebar"><div class="sidebar-card"><h3>Need urgent help?</h3><a class="btn btn-primary btn-small" href="${business.phoneHref}">Call ${business.phoneDisplay}</a></div></aside></div></section>${faq([['Should I call or use the form?','Call for urgent or actively damaging conditions. Use the form for planned service, questions, and non-urgent appointment requests.'],['Can I send photos?','Ask the office about the best way to share them. Photos can help with preparation, but they do not replace an on-site diagnosis.'],['Do you provide commercial plumbing service?','Yes. Include the property type, affected areas, business hours, access requirements, and any shutdown or tenant coordination needs.'],['Where is the company located?',`Frost & Kretsch Plumbing is located at ${business.address}.`]])}${cta('Urgent plumbing problem? Call now.')}</main>${footer()}`;
}

function notFoundPageCustomer(){
  return `${header()}<main id="main"><section class="simple-hero"><div class="wrap"><div class="eyebrow">Page not found</div><h1>We could not find the page you requested.</h1><p>The address may have changed or the page may no longer be available. Use one of the links below to keep moving.</p><div class="hero-actions"><a class="btn btn-primary" href="${pageUrl('services')}">Explore plumbing services</a><a class="btn btn-outline" href="${pageUrl('contact')}">Contact the team</a></div></div></section><section class="section"><div class="wrap">${utilityCardGrid([['Find a plumbing service','Emergency plumbing, drain cleaning, sewer inspection and repair, water heaters, sump pumps, leak detection, gas lines, water treatment, fixtures, and commercial plumbing.'],['Confirm service coverage','Frost & Kretsch Plumbing serves properties across Macomb, Oakland, and Wayne counties from its Chesterfield headquarters.'],['Get answers','Read common questions about emergencies, drains, sewers, equipment, leaks, scheduling, and coverage.'],['Call the team',`Need help finding the right service or dealing with an urgent condition? Call ${business.phoneDisplay}.`]])}<div class="hero-actions" style="justify-content:center;margin-top:28px"><a class="btn btn-outline" href="${pageUrl('service-areas')}">View service area</a><a class="btn btn-outline" href="${pageUrl('faq')}">Visit the FAQ</a><a class="btn btn-primary" href="${business.phoneHref}">Call now</a></div></div></section>${cta('Still not sure where to go? Tell us what is happening.')}</main>${footer()}`;
}

function applicationPageCustomer(){
  const roles=[
    ['Plumbing service and installation','Residential or commercial troubleshooting, repairs, equipment, fixtures, piping, and installation work.'],
    ['Drain, sewer, and excavation','Drain cleaning, hydro jetting, camera inspection, locating, underground repair, and excavation support.'],
    ['Apprentice and field support','Opportunities to build practical skills, support experienced technicians, and learn the standards expected on customer properties.'],
    ['Dispatch and customer support','Scheduling, service coordination, customer communication, recordkeeping, and support for the field team.']
  ];
  return `${header()}<main id="main"><section class="hero" style="--hero:url('images/team-full-plus-two-polos-v5.jpg');--hero-position:center 48%"><div class="wrap"><div class="hero-content"><div class="eyebrow">Careers at Frost &amp; Kretsch Plumbing</div><h1>Plumbing jobs at Frost & Kretsch Plumbing in Chesterfield, MI.</h1><p>Tell us about your experience, training, and the kind of work you want to pursue with a Chesterfield-based plumbing company serving homes and businesses across Southeast Michigan.</p><div class="hero-actions"><a class="btn btn-primary" href="#employment-interest">Share your interest</a><a class="btn btn-secondary" href="${pageUrl('about')}">Learn about the company</a></div></div></div></section><section class="section"><div class="wrap content-grid"><article class="article-copy"><div class="eyebrow">Work that matters to customers</div><h2>Plumbing service depends on skilled work and clear communication.</h2><p>Frost &amp; Kretsch Plumbing supports homeowners, businesses, facilities, and managed properties across Macomb, Oakland, and Wayne counties. The work ranges from everyday fixture and pipe repairs to drains, sewers, water heaters, sump systems, gas piping, water treatment, excavation, and commercial plumbing.</p><p>Every role contributes to the customer experience. Field work requires technical judgment, safe practices, care around the property, and an ability to explain what was found. Office and support work requires accurate information, organized scheduling, and useful communication with customers and technicians.</p><h3>What matters on the team</h3><ul><li>Show up prepared and communicate clearly.</li><li>Treat customers, coworkers, and properties with respect.</li><li>Follow safe work practices and ask questions when conditions are unclear.</li><li>Take responsibility for accurate information and quality work.</li><li>Protect finished spaces, tools, equipment, and company vehicles.</li><li>Keep learning as plumbing systems, equipment, and service needs change.</li></ul></article><aside class="sidebar"><div class="sidebar-card"><h3>Company headquarters</h3><p>Frost &amp; Kretsch Plumbing<br>${business.address}</p><a href="${business.phoneHref}">${business.phoneDisplay}</a><a href="mailto:${business.email}">${business.email}</a></div></aside></div></section><section class="section section-alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Areas of interest</div><h2 class="section-title">Where your experience could fit.</h2></div></div>${utilityCardGrid(roles)}</div></section><section class="section" id="employment-interest"><div class="wrap contact-layout"><div class="contact-form-panel"><div class="eyebrow">General employment interest</div><h2>Introduce yourself.</h2><p>Share the information below so Frost &amp; Kretsch Plumbing can learn about your background and the work that interests you. Submitting an inquiry does not guarantee an interview, an opening, or employment.</p><form class="contact-form" aria-label="General employment interest" onsubmit="return false"><div class="field-grid"><label>First name <span aria-hidden="true">*</span><input type="text" autocomplete="given-name" required></label><label>Last name <span aria-hidden="true">*</span><input type="text" autocomplete="family-name" required></label><label>Phone <span aria-hidden="true">*</span><input type="tel" autocomplete="tel" required></label><label>Email <span aria-hidden="true">*</span><input type="email" autocomplete="email" required></label><label>City<input type="text" autocomplete="address-level2"></label><label>State<input type="text" autocomplete="address-level1" value="Michigan"></label></div><label>Area of interest <span aria-hidden="true">*</span><select required><option value="">Select one</option><option>Plumbing service or installation</option><option>Drain, sewer, or excavation</option><option>Apprentice or field support</option><option>Dispatch, customer service, or office support</option><option>Other</option></select></label><div class="field-grid"><label>Years of relevant experience<input type="text" inputmode="numeric"></label><label>License, certifications, or training<input type="text"></label><label>Current or most recent role<input type="text"></label><label>Resume or work history<input type="file" accept=".pdf,.doc,.docx"></label></div><label>Tell us about your experience and the work that interests you <span aria-hidden="true">*</span><textarea rows="7" required></textarea></label><div class="field-grid"><label>Authorized to work in the United States?<select><option value="">Select one</option><option>Yes</option><option>No</option></select></label><label>Valid driver's license?<select><option value="">Select one</option><option>Yes</option><option>No</option><option>Not applicable to role</option></select></label></div><label class="consent-field"><input type="checkbox" required> <span>I certify that the information I provide is accurate and understand that submitting an employment inquiry does not guarantee an interview or employment.</span></label><button class="btn btn-primary" type="submit">Submit employment interest</button></form></div><aside class="contact-sidebar"><div class="sidebar-card"><div class="eyebrow">Frost &amp; Kretsch Plumbing</div><h2>A Chesterfield-based plumbing team.</h2><p>Residential, commercial, drain, sewer, equipment, underground, and emergency plumbing service across Macomb, Oakland, and Wayne counties.</p></div></aside></div></section>${faq([['Does submitting the form guarantee an interview?','No. The form allows you to share general employment interest. An interview depends on current needs, qualifications, and the fit for an available role.'],['Can I submit interest in more than one type of work?','Yes. Choose the closest area of interest and describe any additional plumbing, drain, sewer, excavation, apprentice, dispatch, customer-service, or office experience in the message.'],['What should I include with my resume?','Include relevant work history, training, licenses or certifications, the type of plumbing or support work you have performed, and current contact information.'],['Where is the company based?',`Frost & Kretsch Plumbing is based at ${business.address} and serves customers across Macomb, Oakland, and Wayne counties.`]])}${cta('Ready to introduce yourself? Share your employment interest.')}</main>${footer()}`;
}

renderers.reviews=reviewsPageCustomer;
renderers['financing-coupons']=financingCouponsPageCustomer;
renderers.faq=faqPageCustomer;
renderers.blog=blogPageCustomer;
renderers.contact=contactPageCustomer;
renderers['404']=notFoundPageCustomer;
renderers.application=applicationPageCustomer;

Object.assign(pageMeta,{
  reviews:['Customer Reviews | Frost & Kretsch Plumbing','Read current customer feedback for Frost & Kretsch Plumbing in Chesterfield, Michigan.'],
  'financing-coupons':['Plumbing Coupons & Payment Options | Frost & Kretsch','Review current plumbing coupons and ask about available payment options for qualifying work.'],
  faq:['Plumbing FAQ | Frost & Kretsch Plumbing | Chesterfield, MI','Answers to common questions about emergency plumbing, drains, sewers, water heaters, sump pumps, scheduling, and service areas from Frost & Kretsch Plumbing.'],
  blog:['Plumbing Tips & Advice Blog | Frost & Kretsch Plumbing','Plumbing tips from Frost & Kretsch Plumbing: drains, sewers, water heaters, sump pumps, leaks, and how to handle plumbing emergencies in Southeast Michigan.'],
  contact:['Contact Us | Frost & Kretsch Plumbing | Chesterfield, MI','Call (586) 675-0097 or request service online. Frost & Kretsch Plumbing, 47212 Jefferson Ave, Chesterfield, MI 48047. 24/7 emergency plumbing available.'],
  '404':['Page Not Found | Frost & Kretsch Plumbing','Find plumbing services, service coverage, FAQs, and contact information from Frost & Kretsch Plumbing.'],
  application:['Plumbing Jobs in Chesterfield, MI | Frost & Kretsch Plumbing','Looking for a plumbing job in Southeast Michigan? Learn about working at Frost & Kretsch Plumbing in Chesterfield and send us your information.']
});

(function polishUtilityLayouts(){
  const utilitySlugs=['financing-coupons','faq','blog','contact','404','application'];

  utilitySlugs.forEach(slug=>{
    const render=renderers[slug];
    if(!render)return;
    renderers[slug]=()=>{
      const template=document.createElement('template');
      template.innerHTML=render();

      if(['financing-coupons','faq','blog','404'].includes(slug)){
        template.content.querySelectorAll('.simple-hero .btn-outline').forEach(button=>{
          button.classList.remove('btn-outline');
          button.classList.add('btn-secondary');
        });
      }

      if(slug==='faq'){
        template.content.querySelectorAll('.faq-topic-section').forEach((section,index)=>{
          if(index%2===1)section.classList.remove('section-alt');
        });
      }

      if(slug==='blog'){
        template.content.querySelectorAll('.offering-grid').forEach(grid=>grid.classList.add('balanced-six-grid'));
      }

      if(slug==='contact'){
        template.content.querySelector('.contact-layout')?.classList.add('contact-page-layout');
      }

      if(slug==='application'){
        template.content.querySelectorAll('a[href^="mailto:"]').forEach(link=>link.remove());
        const layout=template.content.querySelector('#employment-interest .contact-layout');
        const panel=template.content.querySelector('#employment-interest .contact-form-panel');
        const form=template.content.querySelector('#employment-interest .contact-form');
        layout?.classList.add('application-layout');
        panel?.classList.add('application-form-panel');

        if(form){
          form.classList.add('application-form');
          const children=[...form.children];
          const contactGrid=children[0];
          const areaLabel=children[1];
          const experienceGrid=children[2];
          const experienceLabel=children[3];
          const eligibilityGrid=children[4];
          const consent=children[5];
          const submitButton=children[6];

          const createGroup=title=>{
            const fieldset=document.createElement('fieldset');
            fieldset.className='application-fieldset';
            const legend=document.createElement('legend');
            legend.textContent=title;
            fieldset.append(legend);
            return fieldset;
          };

          const contactGroup=createGroup('Contact information');
          contactGrid?.classList.add('application-contact-grid');
          if(contactGrid)contactGroup.append(contactGrid);

          const experienceGroup=createGroup('Experience and area of interest');
          [areaLabel,experienceGrid,experienceLabel].forEach(node=>{if(node)experienceGroup.append(node);});

          const eligibilityGroup=createGroup('Work eligibility');
          [eligibilityGrid,consent].forEach(node=>{if(node)eligibilityGroup.append(node);});

          [contactGroup,experienceGroup,eligibilityGroup].forEach(group=>form.insertBefore(group,submitButton||null));
          const textarea=form.querySelector('textarea');
          if(textarea)textarea.rows=4;
        }
      }

      return template.innerHTML;
    };
  });
}());

(function polishAssignedContentPages(){
  const slugs=['southfield','grosse-pointe','about','privacy','terms'];

  slugs.forEach(slug=>{
    const render=renderers[slug];
    if(!render)return;
    renderers[slug]=()=>{
      const template=document.createElement('template');
      template.innerHTML=render();

      if(slug==='southfield'){
        const heading=template.content.querySelector('.hero h1');
        if(heading)heading.textContent='Plumber in Southfield, MI, for homes and businesses.';
      }

      if(slug==='grosse-pointe'){
        const eyebrow=template.content.querySelector('.hero .eyebrow');
        const intro=template.content.querySelector('.hero-content>p');
        if(eyebrow)eyebrow.textContent='Grosse Pointe service coverage';
        if(intro)intro.textContent='Call with the property address and plumbing problem to confirm current service availability before scheduling.';
        template.content.querySelector('.principle-grid')?.classList.add('principle-grid--two');
        template.content.querySelectorAll('details').forEach(item=>{
          const summary=item.querySelector('summary');
          if(summary?.textContent.trim()==='Is this a Grosse Pointe office page?'){
            summary.textContent='How is service for a Grosse Pointe property arranged?';
            const answer=item.querySelector('p');
            if(answer)answer.textContent='Call with the exact address and plumbing problem. The team will confirm current coverage and the appropriate next step before scheduling.';
          }
        });
      }

      if(slug==='about'){
        template.content.querySelectorAll('.eyebrow').forEach(label=>{
          if(label.textContent.trim()==='A working plumbing company—not a directory')label.textContent='People, equipment, and follow-through';
        });
        template.content.querySelectorAll('p').forEach(paragraph=>{
          if(paragraph.textContent.includes('Location pages on this website describe service coverage')){
            paragraph.textContent='Customers across Macomb, Oakland, and Wayne counties work with the same Frost & Kretsch Plumbing team and main phone number.';
          }
        });
      }

      if(slug==='privacy'||slug==='terms'){
        const section=template.content.querySelector('main>.section');
        const copy=section?.querySelector('.article-copy');
        section?.classList.add('legal-section');
        copy?.classList.add('legal-copy');
        template.content.querySelectorAll('p').forEach(paragraph=>{
          if(paragraph.textContent.includes(business.email)){
            paragraph.innerHTML=`Frost &amp; Kretsch Plumbing<br>${business.address}<br>${business.phoneDisplay}`;
          }
        });
      }

      return template.innerHTML;
    };
  });
}());
