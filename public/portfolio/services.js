(() => {
  const categories = [
    ['Restaurants & retail', [
      'Digital menus & QR menus', 'Online food ordering', 'POS & counter billing',
      'Kitchen display systems', 'Inventory & stock management', 'Recipe costing systems',
      'Table reservations', 'Delivery management', 'Customer loyalty programmes', 'Multi-branch management'
    ]],
    ['Websites & e-commerce', [
      'Business websites', 'Restaurant & café websites', 'E-commerce stores', 'Landing pages',
      'Personal portfolios', 'Corporate websites', 'Booking & reservation websites', 'Website redesigns',
      'WordPress & Shopify development', 'Interactive & 3D websites'
    ]],
    ['Software & apps', [
      'Custom web applications', 'SaaS development', 'Android & iOS applications', 'Desktop applications',
      'Admin panels & dashboards', 'Backend & API development', 'Database design', 'ERP & business management systems'
    ]],
    ['AI & automation', [
      'AI-powered web applications', 'AI chatbots', 'WhatsApp automation', 'n8n / Make / Zapier automation',
      'AI document processing', 'AI recommendation systems', 'Custom AI agents'
    ]],
    ['Design & branding', [
      'UI/UX design', 'Figma design & prototyping', 'Logo design', 'Brand identity & guidelines',
      'Social media graphics', 'Restaurant menu design', 'Motion graphics & animations', 'Product mockups & presentations'
    ]],
    ['Marketing & SEO', [
      'Search engine optimisation (SEO)', 'Local SEO', 'Google Business Profile setup', 'Google Ads',
      'Facebook & Instagram ads', 'Social media management', 'Email marketing', 'Website analytics & tracking',
      'Content writing & copywriting'
    ]],
    ['Hosting & infrastructure', [
      'Domain registration & setup', 'Website hosting & deployment', 'Cloud server setup', 'Business email setup',
      'SSL & HTTPS configuration', 'Website migration', 'Database hosting & management', 'Automated backups',
      'Website speed optimisation', 'CI/CD deployment pipelines'
    ]],
    ['Maintenance & support', [
      'Website maintenance', 'Monthly maintenance packages', 'Bug fixing & debugging', 'Website security updates',
      'Existing software improvements', 'Code review & refactoring', 'Performance optimisation', 'Software testing & QA'
    ]],
    ['Specialised business systems', [
      'School & college management', 'Hospital & clinic management', 'Hotel & resort management',
      'Real estate platforms', 'Salon & appointment management', 'Gym & fitness management',
      'HR, attendance & payroll', 'Accounting & invoicing', 'Learning management systems',
      'Marketplace & multi-vendor platforms'
    ]]
  ];

  const catalogue = document.getElementById('catalogue');
  const input = document.getElementById('service-search');
  const clear = document.getElementById('clear-services');
  const notice = document.getElementById('service-count');
  const groups = document.getElementById('service-groups');
  const total = categories.reduce((sum, [,items]) => sum + items.length, 0);
  const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replaceAll('optimization','optimisation').replace(/[^a-z0-9]/g, '');
  const aliases = {
    'POS & counter billing': 'point of sale till cash register',
    'Android & iOS applications': 'mobile apps iphone',
    'Desktop applications': 'desktop apps',
    'AI-powered web applications': 'AI web apps',
    'Restaurant & café websites': 'restaurants cafes',
    'Custom web applications': 'web apps',
    'Digital menus & QR menus': 'qr code menu',
    'Inventory & stock management': 'inventory tracking stock tracker',
    'Admin panels & dashboards': 'sales dashboard',
    'Kitchen display systems': 'kds',
    'Accounting & invoicing': 'invoices',
    'Booking & reservation websites': 'appointments'
  };
  const tokenize = text => text.split(/[^a-zA-Z0-9é]+/).map(normalize).filter(Boolean);
  const shortTerms = new Set(['ai', 'ios', 'hr', 'qr', 'ad', 'ui', 'ux', 'qa', 'pos', 'api', 'seo', 'erp', 'ssl', '3d']);
  const sections = categories.map(([title, items]) => {
    const section = document.createElement('details');
    section.className = 'service-group';
    section.innerHTML = '<summary><span></span><small></small><svg aria-hidden="true"><use href="#plus"/></svg></summary><ul></ul>';
    section.querySelector('span').textContent = title;
    const count = section.querySelector('small');
    const list = section.querySelector('ul');
    const entries = items.map(item => {
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.href = 'https://wa.me/923316265176?text=' + encodeURIComponent('Hi Yahya, I saw “' + item + '” on your portfolio. Can we discuss a quote for my business?');
      link.setAttribute('aria-label', 'Ask about ' + item + ' on WhatsApp');
      link.textContent = item;
      link.append(document.getElementById('service-icon').content.cloneNode(true));
      row.append(link);
      list.append(row);
      const terms = item + ' ' + (aliases[item] || '');
      return {row, key: normalize(terms), tokens: tokenize(terms)};
    });
    groups.append(section);
    return {section, key: normalize(title), count, entries, priorOpen: false};
  });

  let searching = false;
  function filterServices() {
    const query = input.value.trim();
    const words = query.split(/\s+/).map(normalize).filter(Boolean);
    const fullQuery = normalize(query);
    const filtering = words.length > 0;
    let found = 0;
    for (const group of sections) {
      if (!searching && filtering) group.priorOpen = group.section.open;
      const categoryMatch = fullQuery === group.key;
      let hits = 0;
      for (const {row, key, tokens} of group.entries) {
        const match = categoryMatch || words.every(word => shortTerms.has(word) ? tokens.includes(word) : key.includes(word));
        row.hidden = !match;
        if (match) hits++;
      }
      group.count.textContent = hits;
      group.section.hidden = !hits;
      if (filtering) group.section.open = hits > 0;
      else if (searching) group.section.open = group.priorOpen;
      found += hits;
    }
    searching = filtering;
    clear.hidden = !input.value;
    notice.textContent = !filtering ? total + ' services in ' + categories.length + ' categories'
      : !found ? 'No matches. Try another term or clear the search.'
      : found + (found === 1 ? ' service found' : ' services found');
    document.getElementById('service-empty').hidden = found > 0;
  }
  input.addEventListener('input',filterServices);
  clear.addEventListener('click', () => {
    input.value = '';
    filterServices();
    input.focus();
  });
  function showCatalogue() {
    if (location.hash === '#catalogue') catalogue.open = true;
  }
  window.addEventListener('hashchange',showCatalogue);
  document.getElementById('browse-services').addEventListener('click', () => { catalogue.open = true; });
  filterServices();
  catalogue.querySelector('summary span').textContent = 'Browse all ' + total + ' services';
  catalogue.hidden = false;
  showCatalogue();
  if (catalogue.open) catalogue.scrollIntoView({behavior: 'instant'});
})();
