// CampusXchange - Enhanced Application Engine with Law Gate Spotlight, Distance Radius Map & Live Image Upload

class CampusApp {
  constructor() {
    this.state = this.loadState();
    this.currentView = 'explore';
    this.activeChatId = 'chat-lpu-1';
    this.selectedCollegeId = this.state.selectedCollegeId || 'lpu';
    this.selectedCategory = 'all';
    this.selectedType = 'all'; // all | pg | sell | rent | free
    this.selectedHostelOrPg = 'All Locations (Hostels & PGs)';
    this.selectedRadius = 'all'; // all | 200m | 500m | 1km | city
    this.verifiedOnly = false;
    this.searchQuery = '';
    this.seniorClearanceOnly = false;
    this.viewMode = 'desktop';
    this.isDarkMode = false;
    this.currentModalProduct = null;
    this.customUploadedImage = '';

    this.init();
  }

  loadState() {
    const saved = localStorage.getItem('campusxchange_db_v5');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved state, using seed data', e);
      }
    }
    return JSON.parse(JSON.stringify(INITIAL_DATA));
  }

  saveState() {
    localStorage.setItem('campusxchange_db_v5', JSON.stringify(this.state));
  }

  init() {
    if (localStorage.getItem('campusxchange_theme') === 'dark' || 
        (!('campusxchange_theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      this.isDarkMode = true;
      document.documentElement.classList.add('dark');
    }

    this.setupEventListeners();
    this.renderCollegeOptions();
    this.renderHostelAndPgOptions();
    this.renderCategories();
    this.renderFeed();
    this.renderNoticeBoard();
    this.renderTestimonials();
    this.renderFAQs();
    this.updateChatBadge();
    lucide.createIcons();
  }

  setupEventListeners() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase();
        this.renderFeed();
      });
    }

    const collegeSelect = document.getElementById('college-selector-select');
    if (collegeSelect) {
      collegeSelect.addEventListener('change', (e) => {
        this.selectedCollegeId = e.target.value;
        this.state.selectedCollegeId = e.target.value;
        this.saveState();
        this.renderHostelAndPgOptions();
        this.renderFeed();
        const selectedCol = this.state.colleges.find(c => c.id === this.selectedCollegeId);
        this.showToast(`🏫 Switched to ${selectedCol.name}`);
      });
    }

    const locationSelect = document.getElementById('hostel-filter-select');
    if (locationSelect) {
      locationSelect.addEventListener('change', (e) => {
        this.selectedHostelOrPg = e.target.value;
        this.renderFeed();
      });
    }

    // Type filter pills
    document.querySelectorAll('[data-type-filter]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('[data-type-filter]').forEach(b => {
          b.classList.remove('bg-indigo-600', 'text-white', 'shadow-sm');
          b.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-200');
        });
        const target = e.currentTarget;
        target.classList.add('bg-indigo-600', 'text-white', 'shadow-sm');
        target.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-200');
        this.selectedType = target.dataset.typeFilter;
        this.renderFeed();
      });
    });
  }

  renderCollegeOptions() {
    const select = document.getElementById('college-selector-select');
    if (!select) return;
    select.innerHTML = this.state.colleges.map(col => {
      return `<option value="${col.id}" ${col.id === this.selectedCollegeId ? 'selected' : ''}>${col.name} (${col.city})</option>`;
    }).join('');
  }

  renderHostelAndPgOptions() {
    const select = document.getElementById('hostel-filter-select');
    if (!select) return;

    const currentCollege = this.state.colleges.find(c => c.id === this.selectedCollegeId) || this.state.colleges[0];
    
    let optionsHtml = `<option value="All Locations (Hostels & PGs)">All Locations (Hostels & PGs)</option>`;
    
    optionsHtml += `<optgroup label="🏢 On-Campus (UniMall, Hostels & Blocks)">`;
    currentCollege.hostels.forEach(h => {
      optionsHtml += `<option value="${h}">${h}</option>`;
    });
    optionsHtml += `</optgroup>`;

    optionsHtml += `<optgroup label="🏠 Day Scholar PGs & Flats (Law Gate / City)">`;
    currentCollege.pgAreas.forEach(area => {
      optionsHtml += `<option value="${area}">${area}</option>`;
    });
    optionsHtml += `</optgroup>`;

    select.innerHTML = optionsHtml;
    this.selectedHostelOrPg = 'All Locations (Hostels & PGs)';
  }

  setView(viewName) {
    this.currentView = viewName;
    
    document.querySelectorAll('[data-nav-view]').forEach(btn => {
      if (btn.dataset.navView === viewName) {
        btn.classList.add('text-indigo-600', 'dark:text-indigo-400', 'font-semibold', 'border-b-2', 'border-indigo-600');
        btn.classList.remove('text-slate-600', 'dark:text-slate-400', 'border-transparent');
      } else {
        btn.classList.remove('text-indigo-600', 'dark:text-indigo-400', 'font-semibold', 'border-b-2', 'border-indigo-600');
        btn.classList.add('text-slate-600', 'dark:text-slate-400', 'border-transparent');
      }
    });

    document.querySelectorAll('[data-mobile-nav]').forEach(btn => {
      if (btn.dataset.mobileNav === viewName) {
        btn.classList.add('text-indigo-600', 'dark:text-indigo-400');
        btn.classList.remove('text-slate-400', 'dark:text-slate-500');
      } else {
        btn.classList.remove('text-indigo-600', 'dark:text-indigo-400');
        btn.classList.add('text-slate-400', 'dark:text-slate-500');
      }
    });

    document.getElementById('view-explore').classList.add('hidden');
    document.getElementById('view-chat').classList.add('hidden');
    document.getElementById('view-iso').classList.add('hidden');
    document.getElementById('view-profile').classList.add('hidden');

    const activePanel = document.getElementById('view-' + viewName);
    if (activePanel) {
      activePanel.classList.remove('hidden');
    }

    if (viewName === 'chat') {
      this.renderChatView();
    } else if (viewName === 'iso') {
      this.renderISOBoard();
    } else if (viewName === 'profile') {
      this.renderProfile();
    } else {
      this.renderFeed();
    }

    lucide.createIcons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('campusxchange_theme', 'dark');
      this.showToast('🌙 Switched to Dark Mode');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('campusxchange_theme', 'light');
      this.showToast('☀️ Switched to Light Mode');
    }
    lucide.createIcons();
  }

  toggleViewMode() {
    const mainWrapper = document.getElementById('main-viewport-wrapper');
    const toggleText = document.getElementById('viewmode-toggle-text');

    if (this.viewMode === 'desktop') {
      this.viewMode = 'mobile';
      mainWrapper.className = 'mobile-frame-container';
      document.getElementById('app-container').className = 'phone-mockup';
      document.getElementById('mobile-notch').classList.remove('hidden');
      document.getElementById('mobile-bottom-bar').classList.remove('hidden');
      document.getElementById('desktop-header-nav').classList.add('hidden');
      if (toggleText) toggleText.innerText = 'Desktop View';
      this.showToast('📱 Switched to Mobile App Frame');
    } else {
      this.viewMode = 'desktop';
      mainWrapper.className = 'bg-slate-50 dark:bg-slate-950 min-h-screen';
      document.getElementById('app-container').className = 'desktop-view p-4 md:p-6';
      document.getElementById('mobile-notch').classList.add('hidden');
      document.getElementById('mobile-bottom-bar').classList.add('hidden');
      document.getElementById('desktop-header-nav').classList.remove('hidden');
      if (toggleText) toggleText.innerText = 'Mobile App View';
      this.showToast('💻 Switched to Full Desktop View');
    }
    lucide.createIcons();
  }

  toggleVerifiedOnly() {
    this.verifiedOnly = !this.verifiedOnly;
    const btn = document.getElementById('verified-toggle-btn');
    if (btn) {
      if (this.verifiedOnly) {
        btn.classList.add('bg-emerald-600', 'text-white', 'border-emerald-600');
        btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
        this.showToast('🛡️ Filtered: Only Student Identity Verified Listings');
      } else {
        btn.classList.remove('bg-emerald-600', 'text-white', 'border-emerald-600');
        btn.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
        this.showToast('Showing all student listings');
      }
    }
    this.renderFeed();
  }

  filterByRadius(radius) {
    this.selectedRadius = radius;
    ['all', '200m', '500m', '1km', 'city'].forEach(r => {
      const btn = document.getElementById(`radius-btn-${r}`);
      if (btn) {
        if (r === radius) {
          btn.classList.add('bg-indigo-600', 'text-white');
          btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
        } else {
          btn.classList.remove('bg-indigo-600', 'text-white');
          btn.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
        }
      }
    });

    const labels = {
      'all': 'All Campus Distances',
      '200m': '⚡ Within 200m (Law Gate Main Hub)',
      '500m': '🚶 Within 500m Walk from Gate 1 & 2',
      '1km': '🚴 Within 1 KM (Maheru & Chaheru)',
      'city': '🚌 Phagwara & Jalandhar City Route'
    };

    this.showToast(`📍 Distance Filter: ${labels[radius]}`);
    this.renderFeed();
  }

  openMapModal() {
    const modal = document.getElementById('campus-map-modal');
    if (modal) modal.classList.remove('hidden');
    lucide.createIcons();
  }

  closeMapModal() {
    const modal = document.getElementById('campus-map-modal');
    if (modal) modal.classList.add('hidden');
  }

  handleCustomImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      this.customUploadedImage = e.target.result;
      const hiddenInput = document.getElementById('uploaded-image-url-input');
      if (hiddenInput) hiddenInput.value = this.customUploadedImage;

      const previewBox = document.getElementById('upload-preview-container');
      if (previewBox) {
        previewBox.innerHTML = `
          <div class="flex items-center gap-3">
            <img src="${this.customUploadedImage}" class="w-12 h-12 rounded-xl object-cover border-2 border-indigo-500">
            <div class="text-left text-xs">
              <span class="text-emerald-600 font-bold flex items-center gap-1"><i data-lucide="check-circle" class="w-3.5 h-3.5"></i> Photo Uploaded Successfully!</span>
              <p class="text-slate-500">${file.name} (${Math.round(file.size/1024)} KB)</p>
            </div>
          </div>
        `;
        lucide.createIcons();
      }
      this.showToast('📷 Live Photo Uploaded Successfully!');
    };
    reader.readAsDataURL(file);
  }

  renderCategories() {
    const catContainer = document.getElementById('categories-container');
    if (!catContainer) return;

    catContainer.innerHTML = this.state.categories.map(cat => {
      const isActive = this.selectedCategory === cat.id;
      return `
        <button 
          onclick="app.filterByCategory('${cat.id}')" 
          class="flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
            isActive 
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' 
              : 'bg-white dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700/60 hover:border-indigo-300'
          }">
          <i data-lucide="${cat.icon}" class="w-4 h-4"></i>
          <span>${cat.name}</span>
          <span class="text-xs px-2 py-0.5 rounded-full ${
            isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
          }">${cat.count}</span>
        </button>
      `;
    }).join('');
  }

  filterByCategory(catId) {
    this.selectedCategory = catId;
    this.renderCategories();
    this.renderFeed();
    lucide.createIcons();
  }

  filterByLawGate(filterType) {
    document.querySelectorAll('.lawgate-tab-btn').forEach(btn => {
      btn.classList.remove('lawgate-tab-active');
      btn.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
    });

    const activeMap = {
      'all': 'lg-filter-all',
      'boys_ac': 'lg-filter-boys',
      'girls': 'lg-filter-girls',
      'balcony': 'lg-filter-balcony',
      'flatmate': 'lg-filter-flat',
      'budget': 'lg-filter-budget'
    };

    const targetBtn = document.getElementById(activeMap[filterType] || 'lg-filter-all');
    if (targetBtn) {
      targetBtn.classList.add('lawgate-tab-active');
      targetBtn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
    }

    this.selectedCategory = 'pg_rooms';
    this.selectedType = 'all';
    this.selectedHostelOrPg = 'All Locations (Hostels & PGs)';

    if (filterType === 'all') {
      this.searchQuery = '';
      this.showToast('📍 Showing All Law Gate & Day Scholar PGs');
    } else if (filterType === 'boys_ac') {
      this.searchQuery = 'punjabi mess';
      this.showToast('❄️ Filtered: Boys AC Room with 3-Time Punjabi Mess');
    } else if (filterType === 'girls') {
      this.searchQuery = 'girls';
      this.showToast('🌸 Filtered: Girls Luxury Studio at Law Gate');
    } else if (filterType === 'balcony') {
      this.searchQuery = 'balcony';
      this.showToast('🌅 Filtered: Private Balcony Single Room');
    } else if (filterType === 'flatmate') {
      this.selectedType = 'flatmate';
      this.searchQuery = '';
      this.showToast('👥 Filtered: Model Town & Flatmates');
    } else if (filterType === 'budget') {
      this.searchQuery = 'maheru';
      this.showToast('💰 Filtered: Maheru Budget Single Room (₹3,500)');
    }

    this.renderCategories();
    this.renderFeed();

    const grid = document.getElementById('products-grid');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  getFilteredProducts() {
    return this.state.products.filter(item => {
      if (this.selectedCategory !== 'all' && item.category !== this.selectedCategory) {
        return false;
      }
      if (this.selectedType !== 'all') {
        if (this.selectedType === 'pg' && item.category !== 'pg_rooms') return false;
        if (this.selectedType === 'free' && item.type !== 'free') return false;
        if (this.selectedType !== 'pg' && this.selectedType !== 'free' && item.type !== this.selectedType) return false;
      }
      if (this.selectedHostelOrPg !== 'All Locations (Hostels & PGs)' && item.hostel !== this.selectedHostelOrPg) {
        return false;
      }
      if (this.verifiedOnly && (!item.postedBy || !item.postedBy.verified)) {
        return false;
      }
      if (this.selectedRadius !== 'all') {
        const dist = (item.distanceFromGate || item.hostel || '').toLowerCase();
        if (this.selectedRadius === '200m' && !dist.includes('200m')) return false;
        if (this.selectedRadius === '500m' && !dist.includes('200m') && !dist.includes('300m') && !dist.includes('400m') && !dist.includes('500m')) return false;
        if (this.selectedRadius === '1km' && !dist.includes('maheru') && !dist.includes('chaheru') && !dist.includes('1.')) return false;
        if (this.selectedRadius === 'city' && !dist.includes('phagwara') && !dist.includes('jalandhar') && !dist.includes('rama mandi')) return false;
      }
      if (this.searchQuery) {
        const titleMatch = item.title.toLowerCase().includes(this.searchQuery);
        const descMatch = item.description.toLowerCase().includes(this.searchQuery);
        const tagMatch = (item.tags || []).some(t => t.toLowerCase().includes(this.searchQuery));
        const roomMatch = (item.roomNo || '').toLowerCase().includes(this.searchQuery);
        const locationMatch = (item.hostel || '').toLowerCase().includes(this.searchQuery);
        if (!titleMatch && !descMatch && !tagMatch && !roomMatch && !locationMatch) {
          return false;
        }
      }
      return true;
    });
  }

  renderFeed() {
    const grid = document.getElementById('products-grid');
    const countEl = document.getElementById('products-count-badge');
    if (!grid) return;

    const filtered = this.getFilteredProducts();
    if (countEl) countEl.innerText = `${filtered.length} Live Listings`;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full py-16 text-center bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 p-8">
          <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <i data-lucide="search-x" class="w-8 h-8"></i>
          </div>
          <h3 class="text-lg font-semibold text-slate-800 dark:text-slate-100">No items or PG rooms found</h3>
          <p class="text-slate-500 dark:text-slate-400 text-sm mt-1 max-w-md mx-auto">
            Try switching to "All Locations" or clear search filter.
          </p>
          <button onclick="app.resetFilters()" class="mt-5 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition">
            Reset All Filters
          </button>
        </div>
      `;
      lucide.createIcons();
      return;
    }

    grid.innerHTML = filtered.map(item => {
      let typeBadge = '';
      if (item.category === 'pg_rooms' || item.type === 'pg_rent') {
        typeBadge = `<span class="px-2.5 py-1 rounded-full text-xs font-bold tag-pg flex items-center gap-1"><i data-lucide="home" class="w-3 h-3"></i> PG Room / Flat</span>`;
      } else if (item.type === 'flatmate') {
        typeBadge = `<span class="px-2.5 py-1 rounded-full text-xs font-bold tag-flatmate flex items-center gap-1"><i data-lucide="users" class="w-3 h-3"></i> Flatmate Wanted</span>`;
      } else if (item.type === 'sell') {
        typeBadge = `<span class="px-2.5 py-1 rounded-full text-xs font-semibold tag-sell flex items-center gap-1"><i data-lucide="tag" class="w-3 h-3"></i> For Sale</span>`;
      } else if (item.type === 'rent') {
        typeBadge = `<span class="px-2.5 py-1 rounded-full text-xs font-semibold tag-rent flex items-center gap-1"><i data-lucide="repeat" class="w-3 h-3"></i> Rent Available</span>`;
      } else {
        typeBadge = `<span class="px-2.5 py-1 rounded-full text-xs font-bold tag-free flex items-center gap-1 pulse-badge"><i data-lucide="gift" class="w-3.5 h-3.5"></i> 100% FREE Notes</span>`;
      }

      let priceDisplay = '';
      if (item.category === 'pg_rooms' || item.type === 'pg_rent' || item.type === 'flatmate') {
        priceDisplay = `
          <div>
            <span class="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">₹${item.price || item.rentRate}</span>
            <span class="text-xs text-slate-500 dark:text-slate-400 font-normal">/month</span>
          </div>
        `;
      } else if (item.type === 'sell') {
        priceDisplay = `
          <div class="flex items-baseline gap-1.5">
            <span class="text-xl font-bold text-slate-900 dark:text-white">₹${item.price}</span>
            ${item.originalPrice ? `<span class="text-xs text-slate-400 line-through">₹${item.originalPrice}</span>` : ''}
          </div>
        `;
      } else if (item.type === 'rent') {
        priceDisplay = `
          <div>
            <span class="text-xl font-bold text-amber-600 dark:text-amber-400">₹${item.rentRate}</span>
            <span class="text-xs text-slate-500 dark:text-slate-400 font-normal">/${item.rentUnit}</span>
          </div>
        `;
      } else {
        priceDisplay = `
          <span class="text-lg font-black text-emerald-600 dark:text-emerald-400">₹0 (FREE GIVEAWAY)</span>
        `;
      }

      return `
        <div class="product-card bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden flex flex-col cursor-pointer group"
             onclick="app.openProductModal('${item.id}')">
          
          <div class="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
            <img src="${item.images[0]}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
            
            <div class="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
              ${typeBadge}
              ${item.isSeniorClearance ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-white shadow-sm flex items-center gap-1"><i data-lucide="sparkles" class="w-2.5 h-2.5"></i> Senior Clearance</span>` : ''}
            </div>

            <button onclick="event.stopPropagation(); app.toggleSaveProduct('${item.id}')" 
                    class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md flex items-center justify-center text-slate-700 dark:text-slate-200 hover:scale-110 transition">
              <i data-lucide="heart" class="w-4 h-4 ${item.saved ? 'fill-red-500 text-red-500' : ''}"></i>
            </button>

            <div class="absolute bottom-2.5 left-2.5 right-2.5 px-2.5 py-1.5 rounded-xl bg-black/70 backdrop-blur-md text-white text-xs flex items-center justify-between">
              <span class="flex items-center gap-1 font-medium truncate">
                <i data-lucide="map-pin" class="w-3 h-3 text-indigo-400 flex-shrink-0"></i>
                <span class="truncate">${item.hostel}</span>
              </span>
              <span class="text-[11px] text-indigo-200 font-mono flex-shrink-0 bg-indigo-900/60 px-1.5 py-0.5 rounded">${item.distanceFromGate || item.roomNo}</span>
            </div>
          </div>

          <div class="p-4 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                <span class="font-medium text-indigo-600 dark:text-indigo-400 uppercase tracking-wider text-[11px]">${item.condition}</span>
                <span>${item.postedAgo}</span>
              </div>
              
              <h4 class="font-semibold text-slate-900 dark:text-slate-100 text-sm leading-snug line-clamp-2 mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                ${item.title}
              </h4>

              ${item.amenities ? `
                <div class="flex flex-wrap gap-1 mb-2">
                  ${item.amenities.slice(0, 3).map(a => `<span class="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">✓ ${a}</span>`).join('')}
                  ${item.amenities.length > 3 ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-500">+${item.amenities.length - 3}</span>` : ''}
                </div>
              ` : ''}
            </div>

            <div class="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between mt-auto">
              ${priceDisplay}

              <div class="flex items-center gap-1.5">
                <img src="${item.postedBy.avatar}" alt="${item.postedBy.name}" class="w-6 h-6 rounded-full object-cover border border-indigo-200 dark:border-indigo-800">
                <span class="text-xs text-slate-600 dark:text-slate-300 font-medium truncate max-w-[80px]">${item.postedBy.name.split(' ')[0]}</span>
                ${item.postedBy.verified ? `<i data-lucide="shield-check" class="w-3.5 h-3.5 text-emerald-500"></i>` : ''}
              </div>
            </div>

          </div>
        </div>
      `;
    }).join('');

    lucide.createIcons();
  }

  renderNoticeBoard() {
    const container = document.getElementById('notice-board-container');
    if (!container) return;

    container.innerHTML = this.state.noticeBoard.map(n => `
      <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 space-y-1.5">
        <div class="flex items-center justify-between">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">${n.tag}</span>
          <span class="text-[10px] text-slate-400 font-mono">${n.time}</span>
        </div>
        <h5 class="font-bold text-sm text-slate-900 dark:text-white">${n.title}</h5>
        <p class="text-xs text-slate-600 dark:text-slate-300">${n.desc}</p>
      </div>
    `).join('');
  }

  renderTestimonials() {
    const container = document.getElementById('testimonials-container');
    if (!container) return;

    container.innerHTML = this.state.testimonials.map(t => `
      <div class="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 space-y-3">
        <p class="text-xs md:text-sm text-slate-200 italic leading-relaxed">"${t.text}"</p>
        <div class="flex items-center gap-3 pt-2 border-t border-white/10">
          <img src="${t.avatar}" class="w-9 h-9 rounded-full object-cover border border-indigo-400">
          <div>
            <h6 class="font-bold text-xs text-white">${t.name}</h6>
            <p class="text-[10px] text-indigo-200">${t.branch} • ${t.role}</p>
          </div>
        </div>
      </div>
    `).join('');
  }

  renderFAQs() {
    const container = document.getElementById('faq-container');
    if (!container) return;

    container.innerHTML = this.state.faqs.map((f, idx) => `
      <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/60 space-y-2">
        <h5 class="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <span class="w-5 h-5 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">${idx + 1}</span>
          <span>${f.q}</span>
        </h5>
        <p class="text-xs text-slate-600 dark:text-slate-300 pl-7 leading-relaxed">${f.a}</p>
      </div>
    `).join('');
  }

  resetFilters() {
    this.selectedCategory = 'all';
    this.selectedType = 'all';
    this.selectedHostelOrPg = 'All Locations (Hostels & PGs)';
    this.selectedRadius = 'all';
    this.verifiedOnly = false;
    this.searchQuery = '';
    this.seniorClearanceOnly = false;
    
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
    
    const hostelSelect = document.getElementById('hostel-filter-select');
    if (hostelSelect) hostelSelect.value = 'All Locations (Hostels & PGs)';

    this.renderCategories();
    this.renderFeed();
    this.showToast('Filters reset');
  }

  toggleSaveProduct(productId) {
    const item = this.state.products.find(p => p.id === productId);
    if (item) {
      item.saved = !item.saved;
      this.saveState();
      this.renderFeed();
      if (this.currentView === 'profile') this.renderProfile();
      this.showToast(item.saved ? '❤️ Added to Saved Wishlist' : 'Removed from Saved Items');
    }
  }

  openProductModal(productId) {
    const item = this.state.products.find(p => p.id === productId);
    if (!item) return;
    this.currentModalProduct = item;

    const modal = document.getElementById('product-detail-modal');
    const content = document.getElementById('product-modal-content');
    if (!modal || !content) return;

    let priceSection = '';
    if (item.category === 'pg_rooms' || item.type === 'pg_rent' || item.type === 'flatmate') {
      priceSection = `
        <div class="p-3.5 bg-indigo-50/80 dark:bg-indigo-950/40 rounded-2xl border border-indigo-200 dark:border-indigo-900/60 flex items-center justify-between">
          <div>
            <div class="text-xs text-indigo-700 dark:text-indigo-300 font-medium">Monthly Rent (Direct / Zero Brokerage)</div>
            <div class="text-2xl font-black text-indigo-900 dark:text-indigo-100">₹${item.price || item.rentRate} <span class="text-xs font-normal text-slate-500">/month</span></div>
          </div>
          <div class="text-right">
            <div class="text-xs text-slate-500 dark:text-slate-400">Security Deposit</div>
            <div class="text-sm font-semibold text-slate-800 dark:text-slate-200">₹${item.securityDeposit || '1 Month Rent'}</div>
          </div>
        </div>
      `;
    } else if (item.type === 'sell') {
      priceSection = `
        <div class="p-3.5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
          <div>
            <div class="text-xs text-slate-500 dark:text-slate-400">Selling Price</div>
            <div class="flex items-baseline gap-2">
              <span class="text-2xl font-bold text-slate-900 dark:text-white">₹${item.price}</span>
              ${item.originalPrice ? `<span class="text-sm text-slate-400 line-through">₹${item.originalPrice} original</span>` : ''}
            </div>
          </div>
          <span class="px-3 py-1 rounded-xl text-xs font-semibold tag-sell">Negotiable</span>
        </div>
      `;
    } else if (item.type === 'rent') {
      priceSection = `
        <div class="p-3.5 bg-amber-50 dark:bg-amber-950/40 rounded-2xl border border-amber-200 dark:border-amber-900/60 flex items-center justify-between">
          <div>
            <div class="text-xs text-amber-700 dark:text-amber-400 font-medium">Rental Rate</div>
            <div class="text-2xl font-bold text-amber-900 dark:text-amber-200">₹${item.rentRate} <span class="text-xs font-normal text-slate-500">/${item.rentUnit}</span></div>
          </div>
          <div class="text-right">
            <div class="text-xs text-slate-500 dark:text-slate-400">Refundable Deposit</div>
            <div class="text-sm font-semibold text-slate-800 dark:text-slate-200">₹${item.securityDeposit}</div>
          </div>
        </div>
      `;
    } else {
      priceSection = `
        <div class="p-3.5 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 flex items-center justify-between">
          <div>
            <div class="text-xs text-emerald-700 dark:text-emerald-400 font-medium">Senior Pass-it-on Giveaway</div>
            <div class="text-2xl font-bold text-emerald-800 dark:text-emerald-200">₹0 (100% Free)</div>
          </div>
          <span class="px-3 py-1 rounded-xl text-xs font-semibold tag-free">Direct Pickup</span>
        </div>
      `;
    }

    content.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div>
          <div class="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mb-3 relative">
            <img id="modal-main-img" src="${item.images[0]}" alt="${item.title}" class="w-full h-full object-cover">
            ${item.distanceFromGate ? `<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-600 text-white shadow-md flex items-center gap-1"><i data-lucide="footprints" class="w-3 h-3"></i> ${item.distanceFromGate}</span>` : ''}
          </div>

          ${item.images.length > 1 ? `
            <div class="flex gap-2 mb-4 overflow-x-auto pb-1">
              ${item.images.map((img) => `
                <button onclick="document.getElementById('modal-main-img').src='${img}'" class="w-16 h-16 rounded-xl overflow-hidden border-2 border-indigo-500 flex-shrink-0">
                  <img src="${img}" class="w-full h-full object-cover">
                </button>
              `).join('')}
            </div>
          ` : ''}

          <div class="p-3 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 text-indigo-900 dark:text-indigo-200 text-xs space-y-1.5">
            <div class="flex items-center gap-1.5 font-semibold text-indigo-700 dark:text-indigo-300">
              <i data-lucide="map-pin" class="w-4 h-4 text-indigo-600 dark:text-indigo-400"></i>
              <span>Location / Recommended Pickup Spot</span>
            </div>
            <p class="pl-5 text-slate-700 dark:text-slate-300"><strong>${item.hostel}</strong> (${item.roomNo})</p>
            ${item.pickupSpot ? `<p class="pl-5 text-indigo-600 dark:text-indigo-400 font-medium">📍 Handover Spot: ${item.pickupSpot}</p>` : ''}
            ${item.flatmateGender ? `<p class="pl-5 text-purple-700 dark:text-purple-300 font-medium">Preference: ${item.flatmateGender}</p>` : ''}
          </div>
        </div>

        <div class="flex flex-col justify-between space-y-4">
          <div>
            <div class="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span class="font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">${item.condition}</span>
              <span>Posted ${item.postedAgo}</span>
            </div>

            <h3 class="text-xl font-bold text-slate-900 dark:text-white leading-tight mb-3">
              ${item.title}
            </h3>

            <div class="mb-4">
              ${priceSection}
            </div>

            ${item.amenities ? `
              <div class="mb-3">
                <h5 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Amenities & Facilities Included</h5>
                <div class="grid grid-cols-2 gap-1.5">
                  ${item.amenities.map(a => `
                    <div class="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1.5 rounded-lg">
                      <i data-lucide="check-circle" class="w-3.5 h-3.5 text-emerald-500 flex-shrink-0"></i>
                      <span>${a}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <div class="mb-4">
              <h5 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Description</h5>
              <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                ${item.description}
              </p>
            </div>

            <div class="flex flex-wrap gap-1.5 mb-4">
              ${(item.tags || []).map(t => `<span class="px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">#${t}</span>`).join('')}
            </div>
          </div>

          <div class="p-3.5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80">
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center gap-2.5">
                <img src="${item.postedBy.avatar}" class="w-10 h-10 rounded-full object-cover border-2 border-indigo-500">
                <div>
                  <div class="flex items-center gap-1.5">
                    <span class="font-semibold text-sm text-slate-900 dark:text-white">${item.postedBy.name}</span>
                    ${item.postedBy.verified ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center gap-0.5"><i data-lucide="shield-check" class="w-3 h-3 text-emerald-600"></i> LPU Verified</span>` : ''}
                  </div>
                  <div class="text-xs text-slate-500 dark:text-slate-400">${item.postedBy.branch}</div>
                </div>
              </div>
              <div class="text-right">
                <div class="flex items-center gap-1 text-amber-500 font-bold text-sm justify-end">
                  <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i>
                  <span>${item.postedBy.rating}</span>
                </div>
                <span class="text-[10px] text-slate-400">Trust Score</span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2.5">
              <button onclick="app.startChatWithSeller('${item.id}')" class="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium text-sm flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20 transition">
                <i data-lucide="message-circle" class="w-4 h-4"></i>
                <span>${item.category === 'pg_rooms' ? 'Chat / Book Visit' : 'Chat with Seller'}</span>
              </button>
              
              <button onclick="app.openOfferPrompt('${item.id}')" class="w-full py-2.5 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 text-white dark:text-slate-900 rounded-xl font-medium text-sm flex items-center justify-center gap-1.5 transition">
                <i data-lucide="badge-percent" class="w-4 h-4"></i>
                <span>${item.category === 'pg_rooms' ? 'Negotiate Rent' : 'Make Fast Offer'}</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    `;

    modal.classList.remove('hidden');
    lucide.createIcons();
  }

  closeProductModal() {
    const modal = document.getElementById('product-detail-modal');
    if (modal) modal.classList.add('hidden');
    this.currentModalProduct = null;
  }

  startChatWithSeller(productId) {
    this.closeProductModal();
    const item = this.state.products.find(p => p.id === productId);
    if (!item) return;

    let existingChat = this.state.chats.find(c => c.productId === productId);
    if (!existingChat) {
      const newChat = {
        id: `chat-${Date.now()}`,
        productId: item.id,
        otherUser: {
          id: item.postedBy.id || `user-${Date.now()}`,
          name: item.postedBy.name,
          branch: item.postedBy.branch,
          hostel: `${item.hostel} (${item.roomNo})`,
          verified: item.postedBy.verified,
          avatar: item.postedBy.avatar,
          onlineStatus: 'Active now'
        },
        productSnippet: {
          id: item.id,
          title: item.title,
          price: item.price || item.rentRate,
          rentUnit: item.rentUnit,
          type: item.type,
          image: item.images[0]
        },
        unreadCount: 0,
        lastMessage: 'Started conversation',
        lastMessageTime: 'Just now',
        offerStatus: 'none',
        messages: [
          {
            id: `m-${Date.now()}`,
            sender: 'them',
            text: item.category === 'pg_rooms' 
              ? `Haanji! '${item.title}' ke baare me puch rahe the na? Shaam ko 6:30 PM Law Gate aake room dekh sakte ho.` 
              : `Hi! Haan '${item.title}' available hai BH/GH me, bolo kya puchna hai?`,
            time: 'Just now',
            status: 'read'
          }
        ]
      };
      this.state.chats.unshift(newChat);
      this.saveState();
      this.activeChatId = newChat.id;
    } else {
      this.activeChatId = existingChat.id;
    }

    this.setView('chat');
    this.showToast(`💬 Connected to ${item.postedBy.name}`);
  }

  openOfferPrompt(productId) {
    const item = this.state.products.find(p => p.id === productId);
    if (!item) return;

    const offerVal = prompt(`Enter your price offer for '${item.title}' (Current rate: ₹${item.price || item.rentRate}):`, item.price ? (item.price > 1000 ? item.price - 300 : item.price - 50) : item.rentRate);
    if (offerVal && !isNaN(offerVal)) {
      this.closeProductModal();
      this.startChatWithSeller(productId);
      
      setTimeout(() => {
        this.sendChatMessage(`Bhai ₹${offerVal} me deal finalize karega kya? UniMall / Gate pe pickup kar lunga!`, true, `Offered: ₹${offerVal}`);
      }, 300);
    }
  }

  renderChatView() {
    const threadsList = document.getElementById('chat-threads-list');
    const chatContainer = document.getElementById('chat-active-panel');
    if (!threadsList || !chatContainer) return;

    threadsList.innerHTML = this.state.chats.map(chat => {
      const isSelected = chat.id === this.activeChatId;
      return `
        <div onclick="app.selectChat('${chat.id}')" 
             class="p-3.5 rounded-2xl cursor-pointer transition-all border ${
               isSelected 
                 ? 'bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800 shadow-sm' 
                 : 'bg-white dark:bg-slate-900 border-slate-200/70 dark:border-slate-800 hover:border-slate-300'
             } flex items-center gap-3 relative mb-2">
          
          <div class="relative flex-shrink-0">
            <img src="${chat.otherUser.avatar}" class="w-12 h-12 rounded-full object-cover border-2 border-indigo-400">
            <span class="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900"></span>
          </div>

          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between mb-0.5">
              <h5 class="font-semibold text-sm text-slate-900 dark:text-white truncate flex items-center gap-1">
                ${chat.otherUser.name}
                ${chat.otherUser.verified ? `<i data-lucide="shield-check" class="w-3 h-3 text-emerald-500"></i>` : ''}
              </h5>
              <span class="text-[11px] text-slate-400">${chat.lastMessageTime}</span>
            </div>

            <p class="text-xs text-slate-500 dark:text-slate-400 truncate mb-1">
              ${chat.lastMessage}
            </p>

            <div class="flex items-center gap-1.5 text-[11px] text-indigo-600 dark:text-indigo-400 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-md truncate max-w-fit">
              <i data-lucide="${chat.productSnippet.type === 'pg_rent' || chat.productSnippet.type === 'flatmate' ? 'home' : 'shopping-bag'}" class="w-3 h-3 flex-shrink-0"></i>
              <span class="truncate">${chat.productSnippet.title}</span>
            </div>
          </div>

          ${chat.unreadCount > 0 ? `
            <span class="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
              ${chat.unreadCount}
            </span>
          ` : ''}
        </div>
      `;
    }).join('');

    const activeChat = this.state.chats.find(c => c.id === this.activeChatId) || this.state.chats[0];
    if (!activeChat) {
      chatContainer.innerHTML = `<div class="p-12 text-center text-slate-400">No active chats</div>`;
      return;
    }

    activeChat.unreadCount = 0;
    this.saveState();
    this.updateChatBadge();

    chatContainer.innerHTML = `
      <div class="p-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900">
        <div class="flex items-center gap-3">
          <div class="relative">
            <img src="${activeChat.otherUser.avatar}" class="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700">
            <span class="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-slate-900"></span>
          </div>
          <div>
            <h4 class="font-semibold text-sm text-slate-900 dark:text-white flex items-center gap-1">
              ${activeChat.otherUser.name}
              ${activeChat.otherUser.verified ? `<i data-lucide="shield-check" class="w-3.5 h-3.5 text-emerald-500"></i>` : ''}
            </h4>
            <p class="text-xs text-slate-500 dark:text-slate-400">${activeChat.otherUser.hostel} • ${activeChat.otherUser.branch}</p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <button onclick="app.showMeetupModal()" class="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-100 flex items-center gap-1.5 transition">
            <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
            <span>Suggest Meetup / Room Visit</span>
          </button>
        </div>
      </div>

      <div class="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div class="flex items-center gap-2.5 min-w-0">
          <img src="${activeChat.productSnippet.image}" class="w-9 h-9 rounded-lg object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0">
          <div class="min-w-0">
            <p class="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">${activeChat.productSnippet.title}</p>
            <p class="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
              ${activeChat.productSnippet.type === 'pg_rent' || activeChat.productSnippet.type === 'flatmate' ? `Rent: ₹${activeChat.productSnippet.price}/month` : (activeChat.productSnippet.type === 'free' ? '₹0 Free Giveaway' : `Price: ₹${activeChat.productSnippet.price}`)}
            </p>
          </div>
        </div>

        <div class="flex items-center gap-1.5 flex-shrink-0">
          <button onclick="app.openProductModal('${activeChat.productId}')" class="px-2.5 py-1 text-xs rounded-lg bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 font-medium hover:bg-slate-50">
            View Listing
          </button>
        </div>
      </div>

      <div id="chat-messages-container" class="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-100/50 dark:bg-slate-950/40">
        ${activeChat.messages.map(msg => {
          const isMe = msg.sender === 'me';
          return `
            <div class="flex flex-col ${isMe ? 'items-end' : 'items-start'}">
              ${msg.isOffer ? `
                <div class="offer-box p-3 rounded-2xl text-xs max-w-[85%] shadow-sm mb-1">
                  <div class="font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1 mb-1">
                    <i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-500"></i>
                    <span>Official Offer / Proposal</span>
                  </div>
                  <p class="text-slate-700 dark:text-slate-200 font-semibold mb-2">${msg.offerText}</p>
                  <div class="flex gap-2">
                    <button onclick="app.acceptCurrentOffer('${activeChat.id}')" class="px-3 py-1 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 text-xs flex items-center gap-1">
                      <i data-lucide="check" class="w-3 h-3"></i> Accept Deal
                    </button>
                  </div>
                </div>
              ` : `
                <div class="max-w-[80%] px-3.5 py-2.5 text-sm shadow-sm ${isMe ? 'bubble-me' : 'bubble-them'}">
                  ${msg.text}
                </div>
              `}
              <span class="text-[10px] text-slate-400 px-1 mt-1 font-mono">${msg.time}</span>
            </div>
          `;
        }).join('')}
      </div>

      <div class="px-3 py-2 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-2 overflow-x-auto no-scrollbar">
        ${this.state.quickChips.map(chip => `
          <button onclick="app.sendChatMessage('${chip}')" 
                  class="flex-shrink-0 px-3 py-1 rounded-full text-xs bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-600 dark:hover:text-indigo-400 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition">
            ${chip}
          </button>
        `).join('')}
      </div>

      <div class="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <form onsubmit="event.preventDefault(); app.handleMessageSubmit();" class="flex items-center gap-2">
          <input id="chat-text-input" type="text" placeholder="Type a message or price negotiation..." 
                 class="flex-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
          
          <button type="submit" class="w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shadow-sm shadow-indigo-600/30 transition flex-shrink-0">
            <i data-lucide="send" class="w-4 h-4"></i>
          </button>
        </form>
      </div>
    `;

    lucide.createIcons();
    this.scrollChatToBottom();
  }

  selectChat(chatId) {
    this.activeChatId = chatId;
    this.renderChatView();
  }

  scrollChatToBottom() {
    setTimeout(() => {
      const container = document.getElementById('chat-messages-container');
      if (container) container.scrollTop = container.scrollHeight;
    }, 50);
  }

  handleMessageSubmit() {
    const input = document.getElementById('chat-text-input');
    if (!input || !input.value.trim()) return;
    const text = input.value.trim();
    input.value = '';
    this.sendChatMessage(text);
  }

  sendChatMessage(text, isOffer = false, offerText = '') {
    const activeChat = this.state.chats.find(c => c.id === this.activeChatId);
    if (!activeChat) return;

    const newMsg = {
      id: `m-${Date.now()}`,
      sender: 'me',
      text: text,
      isOffer: isOffer,
      offerText: offerText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };

    activeChat.messages.push(newMsg);
    activeChat.lastMessage = text;
    activeChat.lastMessageTime = 'Just now';
    this.saveState();
    this.renderChatView();

    this.simulateHostelReply(activeChat, text);
  }

  simulateHostelReply(chat, userQuery) {
    setTimeout(() => {
      const query = (userQuery || '').toLowerCase();
      const product = chat.productSnippet;
      const isPg = product.type === 'pg_rent' || product.type === 'flatmate';
      let replyText = '';

      if (query.includes('kitne') || query.includes('kam') || query.includes('discount') || query.includes('dega') || 
          query.includes('price') || query.includes('offer') || query.includes('₹') || query.includes('rs') || 
          query.includes('budget') || query.includes('final') || query.includes('sasta')) {
        
        if (isPg) {
          replyText = `Bhai rent ₹${product.price}/month genuine hai kyunki 3-time unlimited mess food + 150 Mbps WiFi sab included hai. Agar semester bhar rahoge toh owner se ₹300/mo kam karwa dunga!`;
        } else if (product.price > 500) {
          const discountPrice = product.price - 50;
          replyText = `Bhai ₹${product.price} already genuine student rate hai, par chal tere liye ₹${discountPrice} me final karte hain. Sham ko UniMall pe deal done karein?`;
        } else {
          replyText = `Bhai ₹${product.price} ekdum fix aur lowest hai. Bilkul fresh condition me hai, UniMall pe aake dekh lo khud pasand aa jayega!`;
        }
      } else if (query.includes('kahan') || query.includes('kaha') || query.includes('milte') || query.includes('meet') || 
               query.includes('unimall') || query.includes('bh') || query.includes('gh') || query.includes('gate') || 
               query.includes('law gate') || query.includes('block') || query.includes('aana') || query.includes('location')) {
        
        if (isPg) {
          replyText = `Bhai Law Gate me Chai Sutta Bar ke bilkul opposite wali building hai. 6:30 PM aao, main main gate pe receive kar lunga!`;
        } else {
          replyText = `Bhai evening 7:30 PM UniMall Food Court ya BH-5 / GH-3 gate ke paas milte hain! Time batao jo suit kare.`;
        }
      } else if (query.includes('working') || query.includes('chal') || query.includes('kharab') || query.includes('theek') || 
               query.includes('bill') || query.includes('box') || query.includes('warranty') || query.includes('defect') || query.includes('condition')) {
        
        replyText = `Bhai 100% proper working condition me hai, zero issue! Handover lene se pehle room pe ya UniMall pe khud on karke pura test kar lena.`;
      } else if (query.includes('food') || query.includes('mess') || query.includes('khana') || query.includes('wifi') || 
               query.includes('curfew') || query.includes('restriction') || query.includes('washroom') || query.includes('ac')) {
        
        replyText = `Haan bhai, 3-time pure North Indian mess food included hai (lunch hostel me bhi pack karwa sakte ho), 150 Mbps WiFi hai aur Law Gate pe koi curfew restriction nahi hai!`;
      } else if (query.includes('available') || query.includes('hai kya') || query.includes('bik') || query.includes('sold') || 
               query.includes('hold') || query.includes('lena')) {
        
        replyText = `Haan bhai bilkul available hai! Ek do logo ne pucha tha par tum confirm bol rahe ho toh main tumhare liye hold kar raha hu.`;
      } else if (query.includes('hi') || query.includes('hello') || query.includes('hey') || query.includes('bhai') || query.includes('namaste')) {
        replyText = `Hey brother! Haan '${product.title}' ke baare me puch rahe the na? Aaj free ho toh UniMall ya BH Gate pe milte hain.`;
      } else {
        replyText = isPg 
          ? `Haan bhai pakka! Room dekhna ho ya koi aur doubt ho toh batao, Law Gate pe shaam ko mil sakte hain.`
          : `Haan bhai done! Main LPU campus me hi hu abhi, batao kab UniMall ya Block 34 ke paas handover karein?`;
      }

      chat.messages.push({
        id: `m-${Date.now()}`,
        sender: 'them',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'read'
      });

      chat.lastMessage = replyText;
      chat.lastMessageTime = 'Just now';
      this.saveState();
      
      if (this.currentView === 'chat' && this.activeChatId === chat.id) {
        this.renderChatView();
      } else {
        chat.unreadCount += 1;
        this.updateChatBadge();
      }
      this.showToast(`💬 Reply from ${chat.otherUser.name.split(' ')[0]}: "${replyText.slice(0, 32)}..."`);
    }, 1100);
  }

  acceptCurrentOffer(chatId) {
    const chat = this.state.chats.find(c => c.id === chatId);
    if (!chat) return;

    chat.messages.push({
      id: `m-${Date.now()}`,
      sender: 'me',
      text: '🎉 Deal Accepted! Let\'s coordinate pickup / room visit at UniMall.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'read'
    });
    chat.offerStatus = 'accepted';
    this.saveState();
    this.renderChatView();
    this.showToast('🤝 Deal Officially Closed!');
  }

  showMeetupModal() {
    const spot = prompt('Pick meetup / room visit spot in LPU:\n1. UniMall Central Food Court\n2. BH-5 / BH-6 Main Gate\n3. GH-3 / GH-4 Reception\n4. Block 34 Entrance\n5. Law Gate Main Entry\n\nType spot:', 'UniMall Central Food Court');
    if (spot) {
      this.sendChatMessage(`📍 Meetup Spot: ${spot}. Time confirm karo bhai!`);
    }
  }

  updateChatBadge() {
    const totalUnread = this.state.chats.reduce((acc, c) => acc + (c.unreadCount || 0), 0);
    const badge = document.getElementById('chat-unread-badge');
    const mobileBadge = document.getElementById('mobile-chat-badge');
    if (badge) {
      badge.innerText = totalUnread;
      badge.style.display = totalUnread > 0 ? 'flex' : 'none';
    }
    if (mobileBadge) {
      mobileBadge.style.display = totalUnread > 0 ? 'block' : 'none';
    }
  }

  renderISOBoard() {
    const container = document.getElementById('iso-requests-grid');
    if (!container) return;

    container.innerHTML = this.state.isoRequests.map(req => {
      return `
        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-2.5">
              <img src="${req.author.avatar}" class="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700">
              <div>
                <h5 class="font-semibold text-sm text-slate-900 dark:text-white">${req.author.name}</h5>
                <p class="text-xs text-slate-500 dark:text-slate-400">${req.author.hostel} • ${req.author.room} • ${req.author.timeAgo}</p>
              </div>
            </div>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500 text-white flex items-center gap-1"><i data-lucide="clock" class="w-3 h-3"></i> ${req.urgency}</span>
          </div>

          <p class="text-slate-800 dark:text-slate-200 text-sm font-medium leading-snug">
            "${req.title}"
          </p>

          <div class="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 flex items-center justify-between text-xs">
            <span class="text-amber-800 dark:text-amber-300 font-medium flex items-center gap-1">
              <i data-lucide="gift" class="w-3.5 h-3.5"></i> Reward / Rent:
            </span>
            <span class="font-semibold text-amber-900 dark:text-amber-200">${req.reward}</span>
          </div>

          <div class="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div class="text-xs font-bold text-slate-400 uppercase tracking-wider">Responses (${req.replies.length})</div>
            ${req.replies.map(r => `
              <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span><strong>${r.name}:</strong> ${r.text}</span>
                <span class="text-[10px] text-slate-400">${r.time}</span>
              </div>
            `).join('')}
          </div>

          <button onclick="app.replyToISO('${req.id}')" class="w-full py-2 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-600 dark:text-indigo-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition">
            <i data-lucide="message-square-plus" class="w-3.5 h-3.5"></i>
            <span>Reply to Request</span>
          </button>
        </div>
      `;
    }).join('');

    lucide.createIcons();
  }

  replyToISO(isoId) {
    const req = this.state.isoRequests.find(r => r.id === isoId);
    if (!req) return;

    const replyMsg = prompt(`Reply to ${req.author.name}'s request for '${req.title}':`, `Bhai mere pass hai, UniMall / BH5 aake le jao!`);
    if (replyMsg) {
      req.replies.push({
        name: `${this.state.currentUser.name} (You)`,
        text: replyMsg,
        time: 'Just now'
      });
      this.saveState();
      this.renderISOBoard();
      this.showToast('🚀 Reply posted to community board!');
    }
  }

  openNewISOModal() {
    const title = prompt('What item / PG / flatmate do you urgently need in LPU? (e.g. Need cycle pump near BH5 / Need flatmate for Law Gate):');
    if (!title) return;

    const reward = prompt('Details / Monthly budget / Reward:', 'Free cold coffee at UniMall ☕');

    const newReq = {
      id: `iso-${Date.now()}`,
      title: title,
      category: 'General',
      author: {
        name: this.state.currentUser.name,
        hostel: this.state.currentUser.hostel,
        room: this.state.currentUser.roomNo,
        avatar: this.state.currentUser.avatar,
        timeAgo: 'Just now'
      },
      urgency: 'Urgent',
      reward: reward || 'Hostel Karma ⭐',
      commentsCount: 0,
      replies: []
    };

    this.state.isoRequests.unshift(newReq);
    this.saveState();
    this.renderISOBoard();
    this.showToast('📢 Your request has been broadcasted!');
  }

  openPostModal() {
    const modal = document.getElementById('post-listing-modal');
    if (modal) modal.classList.remove('hidden');
    lucide.createIcons();
  }

  closePostModal() {
    const modal = document.getElementById('post-listing-modal');
    if (modal) modal.classList.add('hidden');
  }

  handlePostSubmit(event) {
    event.preventDefault();
    const form = event.target;

    const title = form.title.value;
    const category = form.category.value;
    const type = form.type.value;
    const price = Number(form.price.value) || 0;
    const condition = form.condition.value;
    const hostel = form.hostel.value;
    const roomNo = form.roomNo.value;
    const description = form.description.value;
    const isSeniorClearance = form.isSeniorClearance.checked;
    
    // Check if user uploaded a live photo, or picked preset image
    const customImage = form.uploadedImageUrl ? form.uploadedImageUrl.value : '';
    const presetImage = form.imagePreset ? form.imagePreset.value : 'https://images.unsplash.com/photo-1594213114663-d94db9b17125?w=800&auto=format&fit=crop&q=80';
    const finalImage = customImage || this.customUploadedImage || presetImage;

    const newProduct = {
      id: `prod-${Date.now()}`,
      title: title,
      category: category,
      type: type,
      price: price,
      originalPrice: price ? Math.round(price * 1.5) : null,
      rentRate: price,
      rentUnit: type === 'pg_rent' || type === 'flatmate' ? 'month' : 'day',
      securityDeposit: type === 'pg_rent' ? price : 500,
      condition: condition,
      hostel: hostel,
      roomNo: roomNo,
      pickupSpot: hostel.includes('BH') || hostel.includes('GH') ? 'UniMall / Hostel Gate' : 'Law Gate Main Entry',
      distanceFromGate: type === 'pg_rent' || type === 'flatmate' ? '200m from Gate 1' : 'Near Gate 1',
      amenities: type === 'pg_rent' || type === 'flatmate' ? ['WiFi', 'AC', '3-Time Mess Food', 'Zero Brokerage'] : (type === 'free' ? ['Handwritten Notes', 'PDF Included'] : null),
      postedBy: {
        id: this.state.currentUser.id,
        name: this.state.currentUser.name,
        branch: this.state.currentUser.branch,
        verified: true,
        rating: 5.0,
        dealsCompleted: this.state.currentUser.dealsCompleted,
        avatar: this.state.currentUser.avatar,
        phone: '+91 98765 00000'
      },
      images: [finalImage],
      description: description,
      tags: ['LPU Verified', type === 'pg_rent' ? 'Law Gate PG' : 'UniMall Meetup'],
      postedAgo: 'Just now',
      urgent: isSeniorClearance,
      isSeniorClearance: isSeniorClearance,
      likes: 0,
      saved: false
    };

    this.state.products.unshift(newProduct);
    
    const cat = this.state.categories.find(c => c.id === category);
    if (cat) cat.count += 1;
    const allCat = this.state.categories.find(c => c.id === 'all');
    if (allCat) allCat.count += 1;

    this.saveState();
    this.closePostModal();
    form.reset();
    this.customUploadedImage = '';
    
    this.renderCategories();
    this.renderFeed();
    this.showToast('🎉 Your listing is live on LPU Campus & Law Gate Marketplace!');
  }

  renderProfile() {
    const profileContainer = document.getElementById('view-profile');
    if (!profileContainer) return;

    const mySaved = this.state.products.filter(p => p.saved);
    const myPostings = this.state.products.filter(p => p.postedBy.id === this.state.currentUser.id || p.postedBy.name === this.state.currentUser.name);

    profileContainer.innerHTML = `
      <div class="max-w-4xl mx-auto space-y-6">
        
        <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-sm">
          <div class="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div class="relative">
              <img src="${this.state.currentUser.avatar}" class="w-24 h-24 rounded-full object-cover border-4 border-indigo-500 shadow-md">
              <span class="absolute bottom-0 right-0 p-1.5 bg-emerald-500 text-white rounded-full ring-4 ring-white dark:ring-slate-900">
                <i data-lucide="shield-check" class="w-4 h-4"></i>
              </span>
            </div>

            <div class="flex-1 text-center md:text-left space-y-2">
              <div class="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div>
                  <h3 class="text-2xl font-bold text-slate-900 dark:text-white flex items-center justify-center md:justify-start gap-2">
                    ${this.state.currentUser.name}
                    <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                      <i data-lucide="shield-check" class="w-3.5 h-3.5 text-emerald-600"></i> LPU Verified Student
                    </span>
                  </h3>
                  <p class="text-sm text-slate-500 dark:text-slate-400">${this.state.currentUser.branch} • ${this.state.currentUser.hostel} (${this.state.currentUser.roomNo})</p>
                </div>

                <div class="flex items-center justify-center gap-3">
                  <div class="px-4 py-2 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-center">
                    <div class="text-lg font-bold text-indigo-600 dark:text-indigo-400">${this.state.currentUser.coins}</div>
                    <div class="text-[10px] text-slate-400 uppercase font-semibold">Campus Karma</div>
                  </div>
                  <div class="px-4 py-2 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-center">
                    <div class="text-lg font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1 justify-center">
                      <i data-lucide="star" class="w-4 h-4 fill-amber-400"></i> ${this.state.currentUser.rating}
                    </div>
                    <div class="text-[10px] text-slate-400 uppercase font-semibold">Trust Score</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h4 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <i data-lucide="heart" class="w-5 h-5 text-red-500 fill-red-500"></i>
              <span>Saved Items & PG Rooms (${mySaved.length})</span>
            </h4>
          </div>

          ${mySaved.length === 0 ? `
            <div class="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-400 text-sm">
              No saved items yet. Click the heart icon on any listing to save!
            </div>
          ` : `
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              ${mySaved.map(item => `
                <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-3 flex gap-3 items-center cursor-pointer hover:border-indigo-400 transition"
                     onclick="app.openProductModal('${item.id}')">
                  <img src="${item.images[0]}" class="w-16 h-16 rounded-xl object-cover flex-shrink-0">
                  <div class="flex-1 min-w-0">
                    <h6 class="font-semibold text-xs text-slate-900 dark:text-white truncate">${item.title}</h6>
                    <div class="text-xs font-bold text-indigo-600 dark:text-indigo-400 mt-1">
                      ${item.type === 'free' ? 'Free' : `₹${item.price || item.rentRate}${item.category === 'pg_rooms' ? '/mo' : ''}`}
                    </div>
                    <div class="text-[10px] text-slate-400 truncate">${item.hostel}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>

        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h4 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <i data-lucide="layers" class="w-5 h-5 text-indigo-600"></i>
              <span>My Active Listings (${myPostings.length})</span>
            </h4>
            <button onclick="app.openPostModal()" class="px-3 py-1.5 bg-indigo-600 text-white rounded-xl text-xs font-medium hover:bg-indigo-700">
              + Post New
            </button>
          </div>

          ${myPostings.length === 0 ? `
            <div class="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-400 text-sm">
              You haven't posted any listings yet.
            </div>
          ` : `
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              ${myPostings.map(item => `
                <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-3 flex gap-3 items-center cursor-pointer hover:border-indigo-400 transition"
                     onclick="app.openProductModal('${item.id}')">
                  <img src="${item.images[0]}" class="w-16 h-16 rounded-xl object-cover flex-shrink-0">
                  <div class="flex-1 min-w-0">
                    <h6 class="font-semibold text-xs text-slate-900 dark:text-white truncate">${item.title}</h6>
                    <div class="text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                      ₹${item.price || item.rentRate}
                    </div>
                    <div class="text-[10px] text-indigo-500 font-mono">Active • ${item.likes} views</div>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>

      </div>
    `;

    lucide.createIcons();
  }

  showToast(message) {
    const toast = document.getElementById('toast-notification');
    const toastText = document.getElementById('toast-text');
    if (!toast || !toastText) return;

    toastText.innerText = message;
    toast.classList.remove('translate-y-24', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
      toast.classList.add('translate-y-24', 'opacity-0');
      toast.classList.remove('translate-y-0', 'opacity-100');
    }, 2800);
  }
}

let app;
window.addEventListener('DOMContentLoaded', () => {
  app = new CampusApp();
});
