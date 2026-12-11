// Added Dec 11, 2026: extra content for Residential, Commercial, and Service Areas pages (they were thinner than the service and city pages).
// Loads after utility-page-revisions.js. Adds one content section before the FAQ and extra FAQ questions.
(function(){
  const depth={
    residential:{
      eyebrow:'Plumbing for Tri-County homes',
      h2:'Home plumbing help from a local, owner-led team.',
      paras:[
        'Frost & Kretsch Plumbing has served homeowners across the Tri-County area since 2009. The company is owned and run by Dave Kretsch. We started in Warren, our headquarters is in Chesterfield, we have a Grosse Pointe location, and Troy is coming soon. That puts our plumbers close to homes all over Macomb, Oakland, and parts of Wayne County.',
        'Many homes here were built between the 1920s and the 1970s. They often still have cast-iron drains, clay sewer lines, and galvanized water lines that rust from the inside. Newer subdivisions have their own issues, like sump pumps that run hard in wet springs and water heaters that wear out around the ten-year mark. We see all of it, so we know what to look for.',
        'When you call, we start by finding the real cause. A slow drain might be one clog, or it might be a main sewer line full of roots. We use sewer cameras, leak detection, and hydro jetting to get it right the first time. Then we explain what we found in plain English and give you your options before any work begins.'
      ],
      cards:[
        ['Older pipes and drains','Cast-iron, clay, and galvanized lines in older homes can crack, rust, or fill with roots. A camera inspection shows what is going on.'],
        ['Wet basements','Heavy rain and high groundwater make a working sump pump and a battery backup a must for many Michigan basements.'],
        ['Hot water problems','We repair and replace tank and tankless water heaters and help you choose the right size for your household.'],
        ['Upgrades and remodels','New toilets, faucets, kitchen and bath fixtures, water softeners, filtration, and gas lines for new appliances.']
      ],
      faqs:[
        ['Do you work on older homes?','Yes. Much of our work is in older homes with cast-iron, clay, or galvanized piping. We find the problem first and protect finishes while we work.'],
        ['Can you tell me if I need a repair or a full replacement?','Yes. We inspect the system, show you what we found, and explain the repair and replacement options so you can decide.'],
        ['Do you install water softeners and filtration?','Yes. We install and service water softeners and whole-home filtration matched to your water and household.'],
        ['What areas do you serve for home plumbing?','The whole Tri-County area: Macomb, Oakland, and parts of Wayne County, including Warren, Sterling Heights, Troy, Royal Oak, Livonia, and the Grosse Pointes.']
      ]
    },
    commercial:{
      eyebrow:'Plumbing for businesses and properties',
      h2:'Commercial plumbing that keeps your doors open.',
      paras:[
        'When plumbing fails at a business, it costs more than a repair bill. Restrooms close, kitchens stop, and tenants call. Frost & Kretsch Plumbing has handled commercial plumbing across the Tri-County area since 2009. We plan the work around your hours, your customers, and your building so the disruption stays as small as possible.',
        'We work with restaurants, retail shops, offices, medical and professional buildings, churches and schools, apartment and condo buildings, warehouses, and property managers. Our own crews handle drain cleaning and hydro jetting, sewer camera inspection, sewer line repair and excavation, water heaters, gas lines, leak detection, and fixtures. You deal with one company from the first call to the finished job.',
        'Many businesses also need yearly backflow testing to stay in line with their water provider. We test, repair, and install backflow devices and help you keep the paperwork straight. For grease-heavy kitchen drains and high-use restrooms, regular maintenance cleaning can prevent the emergency call that shuts you down on a busy day.'
      ],
      cards:[
        ['Restaurants and kitchens','Grease buildup, floor drains, and high-use sinks. Hydro jetting and scheduled cleaning keep lines flowing.'],
        ['Apartments and condos','Shared stacks and mains affect many units. We find the source and coordinate access with managers and tenants.'],
        ['Offices and retail','Restroom, water heater, and fixture service planned around business hours when possible.'],
        ['Backflow compliance','Yearly backflow testing, repairs, and new device installation for businesses and irrigation systems.']
      ],
      faqs:[
        ['Do you offer 24/7 commercial plumbing?','Yes. Call any time for active leaks, sewage backups, or a plumbing failure that is shutting down your business.'],
        ['Can you work after hours to avoid disrupting customers?','In many cases, yes. Tell us your hours and shutdown limits when you call and we will plan the visit around them.'],
        ['Do you test backflow devices for businesses?','Yes. We provide yearly backflow testing, repair, and installation for commercial properties and irrigation systems.'],
        ['Do you work with property managers?','Yes. We serve apartment, condo, and commercial property managers and coordinate access with on-site contacts and tenants.']
      ]
    },
    'service-areas':{
      eyebrow:'Where we work',
      h2:'Plumbers across Macomb, Oakland, and Wayne County.',
      paras:[
        '<strong>Macomb County</strong> is home base. Our headquarters is in Chesterfield and our first location was in Warren, so we are in Warren, Sterling Heights, Clinton Township, St. Clair Shores, Shelby Township, Macomb Township, and the rest of the county every day. Homes range from post-war brick ranches in the south to newer subdivisions and rural properties up north.',
        '<strong>Oakland County</strong> is a big part of our work, and a Troy location is coming soon. We serve Troy, Royal Oak, Rochester Hills, Southfield, Madison Heights, Birmingham, Bloomfield Hills, Novi, Waterford, and dozens of other communities, from historic homes near Woodward to newer subdivisions and lake homes.',
        '<strong>Wayne County</strong> service is anchored by our Grosse Pointe location. We serve all five Grosse Pointes and Harper Woods, plus Livonia, Westland, Canton, Plymouth, and other western Wayne communities.',
        'Do not see your city listed? Call (586) 675-0097. If you are in the Tri-County area, there is a good chance we already work near you.'
      ],
      cards:[],
      faqs:[
        ['Do you have more than one location?','Yes. Our headquarters is in Chesterfield, our first location was in Warren, we have a Grosse Pointe location, and a Troy location is coming soon.'],
        ['Do you serve businesses as well as homes in every city?','Yes. We provide residential and commercial plumbing everywhere we serve, including 24/7 emergency service.']
      ]
    }
  };


  const titles={
    'water-heater':'Water Heater Repair & Installation | Frost & Kretsch',
    emergency:'24-Hour Emergency Plumber in SE Michigan | Frost & Kretsch',
    'drain-cleaning':'Drain Cleaning & Hydro Jetting in SE MI | Frost & Kretsch',
    'sewer-camera':'Sewer Camera Inspection & Cleaning | Frost & Kretsch',
    'sewer-line':'Sewer Line Repair & Replacement in SE MI | Frost & Kretsch',
    'sump-pump':'Sump Pump Repair & Battery Backups | Frost & Kretsch',
    'leak-pipe':'Leak Detection & Pipe Repair in SE MI | Frost & Kretsch',
    'gas-line':'Gas Line Installation & Repair in SE MI | Frost & Kretsch',
    'water-treatment':'Water Softeners & Filtration in SE MI | Frost & Kretsch',
    fixtures:'Toilet & Faucet Repair in SE MI | Frost & Kretsch',
    'service-areas':'Service Areas: Macomb, Oakland & Wayne | Frost & Kretsch',
    application:'Plumbing Jobs in SE Michigan | Frost & Kretsch Plumbing',
    'washington-township':'Plumber in Washington Township, MI | Frost & Kretsch'
  };
  const descs={
    residential:'Home plumbing repairs and installs across Macomb, Oakland, and Wayne: drains, sewers, water heaters, sump pumps, leaks, and fixtures. Call (586) 675-0097.',
    'drain-cleaning':'Clogged or backed-up drain? Drain cleaning and hydro jetting for homes and businesses across Macomb, Oakland, and Wayne. Call (586) 675-0097.',
    'sewer-line':'Sewer line repair and replacement with in-house excavation across Macomb, Oakland, and Wayne, backed by camera findings. Call (586) 675-0097.',
    'gas-line':'Gas line installation for new appliances, gas line repair, and pressure testing by a licensed Michigan plumbing contractor. Call (586) 675-0097.',
    fixtures:'Toilet, faucet, sink, disposal, and kitchen and bath plumbing repair and installation across Macomb, Oakland, and Wayne. Call (586) 675-0097.'
  };
  Object.entries(titles).forEach(([s,v])=>{if(pageMeta[s])pageMeta[s][0]=v;});
  Object.entries(descs).forEach(([s,v])=>{if(pageMeta[s])pageMeta[s][1]=v;});

  Object.entries(depth).forEach(([slug,data])=>{
    const base=renderers[slug];
    if(!base)return;
    renderers[slug]=()=>{
      const template=document.createElement('template');
      template.innerHTML=base();
      const doc=template.content;
      const section=document.createElement('section');
      section.className='section page-depth';
      section.innerHTML=`<div class="wrap"><div class="article-copy page-depth-copy"><div class="eyebrow">${esc(data.eyebrow)}</div><h2>${esc(data.h2)}</h2>${data.paras.map(p=>`<p>${p}</p>`).join('')}</div>${data.cards.length?`<div class="principle-grid principle-grid-4">${data.cards.map(([t,c])=>`<article class="principle-card"><h3>${esc(t)}</h3><p>${esc(c)}</p></article>`).join('')}</div>`:''}</div>`;
      const faqList=doc.querySelector('.faq-list');
      const faqSection=faqList?faqList.closest('section'):null;
      if(faqSection)faqSection.parentNode.insertBefore(section,faqSection);
      else (doc.querySelector('main')||doc).appendChild(section);
      if(faqList)data.faqs.forEach(([q,a])=>{const d=document.createElement('details');d.innerHTML=`<summary>${esc(q)}</summary><p>${esc(a)}</p>`;faqList.appendChild(d);});
      const wrap=document.createElement('div');wrap.appendChild(doc.cloneNode(true));
      return wrap.innerHTML;
    };
  });

  // Plain-English headings (Dec 11, 2026 audit): replace consultant-style headings with clear, keyword-friendly ones.
  const headingMap={
    'Residential plumbing services for Southeast Michigan homes.':'Residential plumbing for <span class="nowrap">Tri-County</span> homes.',
    'One visible problem may involve a connected system.':'Home plumbing problems, solved at the source.',
    'Plan the work around access, finishes, and the people living there.':'We treat your home with care.',
    'Plumbing access changes from one property to the next.':'Houses, condos, and rentals.',
    'Commercial plumbing services in Macomb, Oakland, and Wayne counties.':'Commercial plumbing for <span class="nowrap">Tri-County</span> businesses.',
    'The service plan must fit the building and the people using it.':'Plumbing service that works around your business.',
    'Service for the building systems involved.':'Commercial plumbing services.',
    'Keep the call moving from access to completion.':'How a commercial service call works.',
    'Different buildings require different coordination.':'Every building runs differently.',
    'Prepare the visit around how the property operates.':'Plumbing for the way your property operates.',
    'Plumbing service area: Macomb, Oakland, and Wayne counties.':'Where we work: Macomb, Oakland, and Wayne County.',
    'Confirm service coverage for your property.':'Cities we serve.',
    'Coverage planned around the property and the problem.':'One call covers it all.',
    'Prepare the service around the address and the problem.':'What happens when you call.',
    'Tell us what is affected—not only the closest city.':'Homes, businesses, and managed properties.',
    'Confirm plumbing service for your address':'Need a plumber near you? Call now.',
    'The service plan should fit the property.':'Homes, businesses, and everything in between.',
    'A practical path from symptoms to completed work.':'From your first call to the finished job.',
    'Built around trained people, service vehicles, and the equipment to solve the whole problem.':'Trained plumbers, a full fleet, and the right equipment.',
    'Experience is reinforced with ongoing training.':'Experienced plumbers who keep learning.',
    'One team for routine repairs, specialized service, and larger plumbing projects.':'One team, from small repairs to big projects.',
    'Advice supports—but does not replace—diagnosis.':'Tips help, but a plumber should take a look.',
    'The cleaning method should fit the line—not a sales script.':'The cleaning method should fit the line, not a sales pitch.',
    'Plan the full sewer project—not only the pipe repair.':'Plan the full sewer project, not only the pipe repair.',
    'Choose treatment from the water condition—not the equipment label.':'Choose treatment based on your water, not a sales pitch.',
    'A fixture problem may begin at the visible part—or in the connections below and behind it.':'The problem may be in the fixture or behind it.'
  };
  Object.keys(renderers).forEach(slug=>{
    const base=renderers[slug];
    renderers[slug]=()=>{
      let html=base();
      Object.entries(headingMap).forEach(([a,b])=>{html=html.split('>'+esc(a)+'<').join('>'+b+'<').split('>'+a+'<').join('>'+b+'<');});
      return html;
    };
  });
})();
