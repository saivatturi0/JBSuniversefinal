document.addEventListener('DOMContentLoaded', () => {

  // Mobile navigation
  const hamburger = document.querySelector('.hamburger');

  const nav = document.querySelector('.main-nav');

  if (hamburger && nav) {

    hamburger.addEventListener('click', () => nav.classList.toggle('active'));

    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('active')));

  }


  // More dropdown on touch/mobile
  document.querySelectorAll('.nav-dropdown-toggle').forEach(toggle => {

    toggle.addEventListener('click', e => {

      e.preventDefault();

      const parent = toggle.closest('.nav-dropdown');

      const open = parent.classList.toggle('open');

      toggle.setAttribute('aria-expanded', String(open));

    });

  });


  // Product data for the details modal
  const productsData = {

    'off-grid': { category: 'SOLAR ENERGY', name: 'Off-Grid Solar Systems', image: 'images/offgrid.png', desc: 'Independent battery-backed solar systems for reliable power where grid access is limited or unavailable.', features: ['Energy independence', 'Battery storage', 'MPPT charge control', 'Scalable system design'] },

    'on-grid': { category: 'SOLAR ENERGY', name: 'On-Grid Solar Systems', image: 'images/ongrid solar.png', desc: 'Grid-connected solar systems designed to reduce electricity costs and support efficient clean-energy generation.', features: ['Grid synchronization', 'Net-metering ready', 'High energy yield', 'Monitoring support'] },

    'residential': { category: 'SOLAR ENERGY', name: 'Residential & Commercial Solar Solutions', image: 'images/Residential & Commercial Solar Solutions.png', desc: 'Tailored rooftop solar solutions for homes, offices, retail spaces and commercial properties.', features: ['Custom system sizing', 'Rooftop installation', 'Energy-cost reduction', 'Professional commissioning'] },

    'industrial': { category: 'SOLAR ENERGY', name: 'Industrial Solar Solutions', image: 'images/Industrial Solar Solutions.png', desc: 'High-capacity solar installations designed for factories, warehouses and demanding industrial operations.', features: ['High-capacity generation', 'Engineered layouts', 'Industrial-grade components', 'Performance monitoring'] },

    'power-plants': { category: 'SOLAR ENERGY', name: 'Solar Power Plants', image: 'images/Solar Power Plants.jpg', desc: 'Utility-scale and captive solar power plant solutions built for dependable long-term clean energy generation.', features: ['Large-scale generation', 'Site engineering', 'Grid integration', 'Operations support'] },

    'ev-charging': { category: 'SOLAR ENERGY', name: 'Solar EV Charging Solutions', image: 'images/Solar EV Charging Solutions.webp', desc: 'Solar-powered EV charging infrastructure that connects clean generation with electric mobility.', features: ['Solar-assisted charging', 'Smart charging control', 'Scalable stations', 'Energy-efficient operation'] },

    'fencing': { category: 'SOLAR ENERGY', name: 'Solar Fencing', image: 'images/Solar Fencing.jpg', desc: 'Solar-powered perimeter security solutions for farms, properties and remote sites.', features: ['Off-grid operation', 'Perimeter protection', 'Low maintenance', 'Remote-site suitable'] },

    'solar-wind': { category: 'SOLAR ENERGY', name: 'Solar + Wind Off-Grid Systems', image: 'images/Solar + Wind Off-Grid Systems.jpg', desc: 'Hybrid renewable systems combining solar generation and wind power with storage for stronger off-grid resilience.', features: ['Hybrid generation', 'Battery storage', 'Better resource utilization', 'Remote-site operation'] },

    'water-heaters': { category: 'SOLAR ENERGY', name: 'Solar Water Heaters', image: 'images/Solar Water Heaters.webp', desc: 'Efficient solar thermal systems that use sunlight to provide dependable hot water with lower energy consumption.', features: ['Solar thermal collection', 'Hot-water storage', 'Lower energy use', 'Residential & commercial use'] },

    'street-lighting': { category: 'SOLAR ENERGY', name: 'Solar Street Lighting Solutions', image: 'images/Solar Street Lighting Solutions.webp', desc: 'Standalone solar street lighting designed for roads, campuses, communities and public spaces.', features: ['Autonomous lighting', 'LED illumination', 'Battery storage', 'Low operating cost'] },

    'cold-storage': { category: 'SOLAR ENERGY', name: 'Solar Cold Storage', image: 'images/Solar Cold Storage.jpg', desc: 'Solar-powered cold-storage solutions for agriculture, food handling and temperature-sensitive products.', features: ['Temperature control', 'Solar power integration', 'Agricultural applications', 'Reliable backup options'] },

    'solar-ac': { category: 'SOLAR ENERGY', name: 'Solar AC', image: 'images/Solar AC.jpg', desc: 'Solar-assisted air-conditioning solutions designed to reduce conventional electricity demand.', features: ['Solar integration', 'Efficient cooling', 'Smart power management', 'Suitable for buildings'] },

    'dryers': { category: 'SOLAR ENERGY', name: 'Solar Dryers', image: 'images/Solar Dryers.jpg', desc: 'Solar drying systems for agricultural and food-processing applications that help preserve product quality efficiently.', features: ['Controlled drying', 'Reduced fuel use', 'Agricultural applications', 'Hygienic enclosed design'] },

    'wind-turbine': { category: 'RENEWABLE ENERGY', name: 'Wind Turbine', image: 'images/wind energy.png', desc: 'Wind-energy generation solutions that complement solar and support diversified renewable power systems.', features: ['Clean generation', 'Hybrid-ready', 'Durable turbine design', 'Site-specific planning'] },

    'solar-cctv': { category: 'CCTV', name: 'Solar Powered CCTV', image: 'images/solar cctv.png', desc: 'Autonomous solar-powered surveillance for remote locations where conventional electrical infrastructure is unavailable.', features: ['Independent solar power', 'Remote monitoring', 'Night vision', 'Weather-resistant design'] },

    'fixed-cctv': { category: 'CCTV', name: 'Fixed Solar CCTV Cameras', image: 'images/Fixed Solar CCTV Cameras.jpg', desc: 'Fixed-position solar CCTV cameras for continuous monitoring of farms, facilities, roads and perimeters.', features: ['Fixed-angle surveillance', 'Solar power', 'Motion alerts', 'Remote locations'] },

    'ptz-cctv': { category: 'CCTV', name: 'PTZ (Pan-Tilt-Zoom) Solar CCTV Cameras', image: 'images/PTZ (Pan-Tilt-Zoom) Solar CCTV Camera.png', desc: 'Solar-powered PTZ surveillance with flexible viewing coverage for larger outdoor areas and critical sites.', features: ['Pan-tilt-zoom control', 'Wide-area coverage', 'Solar autonomy', 'Remote viewing'] },

    'wireless-cctv': { category: 'CCTV', name: 'Wireless Solar CCTV Cameras', image: 'images/Wireless Solar CCTV Cameras.jpg', desc: 'Wireless solar surveillance systems that simplify installation and monitoring across distributed locations.', features: ['Cable-free deployment', 'Solar power', 'Mobile alerts', 'Flexible placement'] },

    'solar-light-cctv': { category: 'CCTV', name: 'Solar Light with CCTV Camera', image: 'images/Solar Light with CCTV Camera.jpg', desc: 'Integrated solar street lighting and CCTV for illumination plus security in one compact outdoor system.', features: ['LED lighting', 'Integrated camera', 'Solar battery', 'Public-space security'] },

  };


  // Product modal setup
  const modalOverlay = document.createElement('div');

  modalOverlay.className = 'modal-overlay';

  modalOverlay.innerHTML = `<div class="product-modal"><div class="modal-header"><h3>Product Details</h3><button class="modal-close" aria-label="Close">&times;</button></div><div class="modal-body"><div class="modal-img-container"><img id="modalImg" src="" alt="Product Image"></div><div class="modal-details"><h4 id="modalCategory">Category</h4><h2 id="modalTitle">Product Name</h2><p id="modalDesc">Description</p><div class="modal-features"><h5>Key Features & Benefits</h5><ul id="modalFeaturesList"></ul></div><div class="modal-actions"><button id="modalEnquireBtn" class="btn btn-primary"><i class="fas fa-envelope"></i> Enquire Now</button><a id="modalWhatsAppBtn" href="#" target="_blank" rel="noopener" class="btn btn-gold" style="background-color:#25D366;color:#fff"><i class="fab fa-whatsapp"></i> WhatsApp</a></div></div></div></div>`;

  document.body.appendChild(modalOverlay);

  const closeModal = () => modalOverlay.classList.remove('active');

  modalOverlay.querySelector('.modal-close').addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal() });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal() });


  function goToContact(productName = 'General Enquiry') {

    window.location.href = `contact.html?product=${encodeURIComponent(productName)}`;

  }

  function openProductModal(id) {

    const product = productsData[id]; 
    if (!product) return;

    document.getElementById('modalImg').src = product.image;

    document.getElementById('modalCategory').textContent = product.category;

    document.getElementById('modalTitle').textContent = product.name;

    document.getElementById('modalDesc').textContent = product.desc;

    const list = document.getElementById('modalFeaturesList'); 
    list.innerHTML = '';

    product.features.forEach(f => { 
      const li = document.createElement('li'); 
      li.innerHTML = `<i class="fas fa-check-circle"></i> ${f}`; 
      list.appendChild(li); 
    });

    document.getElementById('modalWhatsAppBtn').href = `https://wa.me/918096544561?text=${encodeURIComponent(`Hello JBS UNIVERSE, I would like to enquire about ${product.name}. Please share more details, pricing, and specifications.`)}`;

    document.getElementById('modalEnquireBtn').onclick = () => goToContact(product.name);

    modalOverlay.classList.add('active');

  }

  document.querySelectorAll('.more-btn').forEach(btn => btn.addEventListener('click', e => { e.preventDefault(); openProductModal(btn.dataset.product) }));

  document.querySelectorAll('.enquire-card-btn').forEach(btn => btn.addEventListener('click', e => { e.preventDefault(); const n = btn.dataset.productName || 'General Enquiry'; const m = `Hello JBS UNIVERSE, I am interested to buy the product ${n}.`; window.open(`https://wa.me/918096544561?text=${encodeURIComponent(m)}`, '_blank', 'noopener'); }));

  document.querySelectorAll('.solar-product-card').forEach(card => {
    const openProductWhatsApp = () => { const n = card.dataset.productName || card.querySelector('.product-name')?.textContent.trim() || 'Solar Product'; const m = `Hello JBS UNIVERSE, I am interested to buy the product ${n}.`; window.open(`https://wa.me/918096544561?text=${encodeURIComponent(m)}`, '_blank', 'noopener'); };
    card.addEventListener('click', e => { if (!e.target.closest('a, button')) openProductWhatsApp(); });
    card.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a, button')) { e.preventDefault(); openProductWhatsApp(); } });
  });


  // Solar / CCTV / All product category filter
  const filterButtons = document.querySelectorAll('.product-filter-tab');

  const productCards = document.querySelectorAll('.premium-product-card');

  if (filterButtons.length) {

    const setProductFilter = (filter) => {

      filterButtons.forEach(btn => {

        const active = btn.dataset.filter === filter;

        btn.classList.toggle('active', active);

        btn.setAttribute('aria-selected', String(active));

      });

      productCards.forEach(card => {

        const match = filter === 'all' || card.dataset.category === filter;

        card.classList.toggle('is-hidden', !match);

      });

    };

    filterButtons.forEach(btn => btn.addEventListener('click', () => setProductFilter(btn.dataset.filter)));

    setProductFilter('all');

  }

  // Legacy category buttons
  const categoryButtons = document.querySelectorAll('.product-category-btn');

  if (categoryButtons.length) {

    categoryButtons.forEach(btn => btn.addEventListener('click', () => {

      const category = btn.dataset.productCategory;

      categoryButtons.forEach(b => b.classList.toggle('active', b === btn));

      document.querySelectorAll('.solar-product').forEach(c => c.classList.toggle('is-hidden', category !== 'solar'));

      document.querySelectorAll('.cctv-product').forEach(c => c.classList.toggle('is-hidden', category !== 'cctv'));

    }));

  }


  // Reveal Why JBS Universe content
  const whyMore = document.getElementById('whyViewMore');

  const whyExtras = document.querySelectorAll('.why-extra-card');

  if (whyMore && whyExtras.length) {

    whyMore.addEventListener('click', () => {

      const expanded = whyMore.classList.toggle('expanded');

      whyExtras.forEach(card => card.classList.toggle('is-visible', expanded));

      whyMore.innerHTML = expanded ? 'View Less <i class="fas fa-chevron-up"></i>' : 'View More <i class="fas fa-chevron-down"></i>';

    });

  }


  // Select product from URL parameters on contact page
  const productSelect = document.getElementById('selectProduct');

  const params = new URLSearchParams(window.location.search);

  const requestedProduct = params.get('product');

  if (productSelect && requestedProduct) {

    const option = [...productSelect.options].find(o => o.value.toLowerCase() === requestedProduct.toLowerCase() || o.textContent.toLowerCase() === requestedProduct.toLowerCase());

    if (option) productSelect.value = option.value;

  }


  // Contact form handling
  const contactForm = document.getElementById('contactForm');
  const formMsg = document.getElementById('formSuccessMsg');

  if (contactForm) {
    contactForm.addEventListener('submit', async e => {
      e.preventDefault();

      const name = document.getElementById('clientName')?.value.trim() || '';
      const phone = document.getElementById('clientPhone')?.value.trim() || '';
      const email = document.getElementById('clientEmail')?.value.trim() || '';
      const product = document.getElementById('selectProduct')?.value || 'Not specified';
      const message = document.getElementById('clientMessage')?.value.trim() || '';

      if (formMsg) {
        formMsg.style.display = 'none';
        formMsg.className = 'form-success-msg';
        formMsg.textContent = '';
      }

      // Product is optional; only fields marked * are required.
      if (!name || !phone || !email || !message) {
        if (formMsg) {
          formMsg.style.display = 'block';
          formMsg.style.color = '#e74c3c';
          formMsg.textContent = 'Please fill in your name, phone number, email address, and message.';
        }
        return;
      }

      const waMessage = [
        'New JBS UNIVERSE Website Enquiry',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Product / Solution: ${product}`,
        `Message: ${message}`
      ].join('\n');
      const waUrl = `https://wa.me/918096544561?text=${encodeURIComponent(waMessage)}`;

      // IMPORTANT: Open WhatsApp synchronously during the submit click.
      // Opening it after the email fetch completes is commonly blocked by popup blockers.
      const whatsappTab = window.open(waUrl, '_blank');

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      }

      try {
        // Email is a separate optional delivery channel; WhatsApp has already been opened.
        const response = await fetch('https://formsubmit.co/ajax/jbsuniverserjy@gmail.com', {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: new FormData(contactForm)
        });

        if (!response.ok) throw new Error('Email service failed');

        if (formMsg) {
          formMsg.style.display = 'block';
          formMsg.style.color = '#27ae60';
          formMsg.textContent = whatsappTab
            ? 'WhatsApp has been opened with your enquiry. Email submission was also successful.'
            : 'Email submission was successful. If WhatsApp did not open, use the WhatsApp link below.';
        }
        contactForm.reset();
      } catch (err) {
        if (formMsg) {
          formMsg.style.display = 'block';
          formMsg.style.color = '#e67e22';
          formMsg.textContent = whatsappTab
            ? 'Your enquiry was opened in WhatsApp. Email delivery could not be confirmed.'
            : 'Email delivery could not be confirmed. If WhatsApp did not open, use the WhatsApp link below.';
        }
        // Provide a user-clickable fallback if the browser blocked the new tab.
        if (!whatsappTab && formMsg) {
          const fallback = document.createElement('a');
          fallback.href = waUrl;
          fallback.target = '_blank';
          fallback.rel = 'noopener noreferrer';
          fallback.textContent = ' Open WhatsApp to send your enquiry';
          fallback.style.display = 'inline-block';
          fallback.style.marginTop = '8px';
          fallback.style.color = 'inherit';
          fallback.style.textDecoration = 'underline';
          formMsg.appendChild(fallback);
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Enquiry';
        }
      }
    });
  }


  // Testimonial scroll button
  const testimonialScroller = document.getElementById('testimonialScroller');

  const scrollTestimonials = document.getElementById('scrollTestimonials');

  if (testimonialScroller && scrollTestimonials) {

    scrollTestimonials.addEventListener('click', () => testimonialScroller.scrollBy({ left: testimonialScroller.clientWidth * 0.85, behavior: 'smooth' }));

  }

});