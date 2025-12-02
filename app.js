 const storageKey = 'bac_admin_demo_v1';
    const demo = {
      vehicles:[
        {id:1,name:'Honda City',category:'Sedan',reg:'MH12AB1234',capacity:4,rate:12,driverId:1},
        {id:2,name:'Toyota Innova',category:'SUV',reg:'MH14CD5678',capacity:7,rate:18,driverId:2}
      ],
      drivers:[
        {id:1,name:'Ramesh Kumar',phone:'9876543210',license:'DL-123456',status:'Available'},
        {id:2,name:'Sita Devi',phone:'9123456780',license:'DL-654321',status:'On Trip'}
      ],
      schedules:[
        {id:1,vehicleId:2,driverId:2,from:'Pune',to:'Mumbai',date:'2025-12-05 08:00',type:'Outstation',status:'Scheduled'}
      ],
      bookings:[
        {id:'BKG001',customer:'Amit',vehicleId:1,date:'2025-12-01',payment:'Paid',status:'Confirmed'}
      ],
     
      pricing:{base:200,perkm:10},
      org:{name:'Demo Travels',tz:'Telangana'}
    };

    function load(){
      const raw = localStorage.getItem(storageKey);
      if(raw){
        try { return JSON.parse(raw); } catch(e){ console.warn('Invalid storage, resetting'); localStorage.removeItem(storageKey); }
      }
      localStorage.setItem(storageKey, JSON.stringify(demo));
      return JSON.parse(JSON.stringify(demo));
    }
    function save(state){ localStorage.setItem(storageKey, JSON.stringify(state)); }
    let state = load();

    /* ---------- Helpers ---------- */
    const $ = s => document.querySelector(s);
    const $$ = s => Array.from(document.querySelectorAll(s));

    function el(tag, attrs={}, children=[]){
      const e = document.createElement(tag);
      for(const k in attrs){ 
        if(k === 'class') e.className = attrs[k];
        else if(k.startsWith('on') && typeof attrs[k] === 'function') e.addEventListener(k.slice(2), attrs[k]); 
        else e.setAttribute(k, attrs[k]);
      }
      if(typeof children === 'string') e.innerHTML = children; else children.forEach(c=> {
        if(typeof c === 'string') e.appendChild(document.createTextNode(c));
        else e.appendChild(c);
      });
      return e;
    }

    /* ---------- UI: Navigation ---------- */
    const navItems = $$('#nav .nav-item');
    navItems.forEach(it=>it.addEventListener('click', ()=>{
      navItems.forEach(n=>n.classList.remove('active'));
      it.classList.add('active');
      showView(it.dataset.view);
    }));

    function showView(id){
      $$('.view').forEach(v=>v.style.display='none');
      const view = $(`#${id}`);
      if(view) view.style.display='block';
      animateKpis();
    }

    /* ---------- KPIs / Counts ---------- */
    function refreshCounts(){
      $('#vehicles-count').textContent = state.vehicles.length;
      $('#drivers-count').textContent = state.drivers.length;
      $('#schedules-count').textContent = state.schedules.length;
      $('#bookings-count').textContent = state.bookings.length;
      $('#reviews-count').textContent = state.reviews.length;

      $('#kpi-vehicles').textContent = state.vehicles.length;
      $('#kpi-drivers').textContent = state.drivers.length;
      $('#kpi-bookings').textContent = state.bookings.length;
      const rev = state.bookings.reduce((s,b)=> s + (b.payment==='Paid'? 1200:0),0); // fake
      $('#kpi-revenue').textContent = '₹' + rev.toLocaleString();
    }

    /* ---------- RENDER TABLES ---------- */
    // function renderVehicles(){
    //   const tbody = $('#table-vehicles tbody'); tbody.innerHTML='';
    //   state.vehicles.forEach(v => {
    //     const tr = el('tr',{},[
    //       el('td',{},[document.createTextNode(v.name)]),
    //       el('td',{},[document.createTextNode(v.category)]),
    //       el('td',{},[document.createTextNode(v.reg)]),
    //       el('td',{},[document.createTextNode(v.capacity)]),
    //       el('td',{},[document.createTextNode('₹' + v.rate + '/km')]),
    //       el('td',{},[document.createTextNode((state.drivers.find(d=>d.id===v.driverId)||{name:'—'}).name)]),
    //       el('td',{},[el('button',{onclick:()=>openEditVehicle(v.id)},['Edit'])])
    //     ]);
    //     tbody.appendChild(tr);
    //   });
    // }

    // function renderDrivers(){
    //   const tbody = $('#table-drivers tbody'); tbody.innerHTML='';
    //   state.drivers.forEach(d=>{
    //     const tr = el('tr',{},[
    //       el('td',{},[document.createTextNode(d.name)]),
    //       el('td',{},[document.createTextNode(d.phone)]),
    //       el('td',{},[document.createTextNode(d.license)]),
    //       el('td',{},[document.createTextNode((state.vehicles.find(v=>v.driverId===d.id)||{name:'—'}).name)]),
    //       el('td',{},[el('span',{class:'pill'},d.status)]),
    //       el('td',{},[el('button',{onclick:()=>openEditDriver(d.id)},['Edit'])])
    //     ]);
    //     tbody.appendChild(tr);
    //   });
    // }
    function renderVehicles(){
  const tbody = $('#table-vehicles tbody'); 
  tbody.innerHTML='';
  state.vehicles.forEach(v => {
    const tr = el('tr',{},[
      el('td',{},[document.createTextNode(v.name)]),
      el('td',{},[document.createTextNode(v.category)]),
      el('td',{},[document.createTextNode(v.reg)]),
      el('td',{},[document.createTextNode(v.capacity)]),
      el('td',{},[document.createTextNode('₹' + v.rate + '/km')]),
      el('td',{},[document.createTextNode((state.drivers.find(d=>d.id===v.driverId)||{name:'—'}).name)]),
      el('td',{},[
        el('button',{class:'edit-btn', onclick:()=>openEditVehicle(v.id)},['Edit'])
      ])
    ]);
    tbody.appendChild(tr);
  });
}

function renderDrivers(){
  const tbody = $('#table-drivers tbody'); 
  tbody.innerHTML='';
  state.drivers.forEach(d=>{
    const tr = el('tr',{},[
      el('td',{},[document.createTextNode(d.name)]),
      el('td',{},[document.createTextNode(d.phone)]),
      el('td',{},[document.createTextNode(d.license)]),
      el('td',{},[document.createTextNode((state.vehicles.find(v=>v.driverId===d.id)||{name:'—'}).name)]),
      el('td',{},[el('span',{class:'pill'},d.status)]),
      el('td',{},[
        el('button',{class:'edit-btn', onclick:()=>openEditDriver(d.id)},['Edit'])
      ])
    ]);
    tbody.appendChild(tr);
  });
}


    // function renderSchedules(){
    //   const tbody = $('#table-schedules-admin tbody'); tbody.innerHTML='';
    //   state.schedules.forEach(s=>{
    //     const veh = state.vehicles.find(v=>v.id===s.vehicleId) || {name:'—'};
    //     const drv = state.drivers.find(d=>d.id===s.driverId) || {name:'—'};
    //     const tr = el('tr',{},[
    //       el('td',{},[document.createTextNode(veh.name)]),
    //       el('td',{},[document.createTextNode(drv.name)]),
    //       el('td',{},[document.createTextNode(s.from)]),
    //       el('td',{},[document.createTextNode(s.to)]),
    //       el('td',{},[document.createTextNode(s.date)]),
    //       el('td',{},[document.createTextNode(s.type)]),
    //       el('td',{},[el('button',{onclick:()=>removeSchedule(s.id)},['Remove'])])
    //     ]);
    //     tbody.appendChild(tr);
    //   });
    // }
    function renderSchedules(){
  const tbody = $('#table-schedules-admin tbody'); 
  tbody.innerHTML = '';
  state.schedules.forEach(s => {
    const veh = state.vehicles.find(v => v.id === s.vehicleId) || {name:'—'};
    const drv = state.drivers.find(d => d.id === s.driverId) || {name:'—'};
    const tr = el('tr', {}, [
      el('td', {}, [document.createTextNode(veh.name)]),
      el('td', {}, [document.createTextNode(drv.name)]),
      el('td', {}, [document.createTextNode(s.from)]),
      el('td', {}, [document.createTextNode(s.to)]),
      el('td', {}, [document.createTextNode(s.date)]),
      el('td', {}, [document.createTextNode(s.type)]),
      el('td', {}, [
        el('button', {
          class: 'schedule-remove-btn',
          onclick: () => removeSchedule(s.id)
        }, ['Remove'])
      ])
    ]);
    tbody.appendChild(tr);
  });
}


    function renderSchedulesTiny(){
      const tbody = $('#table-schedules tbody'); tbody.innerHTML='';
      state.schedules.slice(0,5).forEach(s=>{
        const veh = state.vehicles.find(v=>v.id===s.vehicleId) || {name:'—'};
        const drv = state.drivers.find(d=>d.id===s.driverId) || {name:'—'};
        const tr = el('tr',{},[
          el('td',{},[document.createTextNode(veh.name)]),
          el('td',{},[document.createTextNode(drv.name)]),
          el('td',{},[document.createTextNode(s.from + ' → ' + s.to)]),
          el('td',{},[document.createTextNode(s.date)]),
          el('td',{},[document.createTextNode(s.status)])
        ]);
        tbody.appendChild(tr);
      });
    }

    function renderBookings(){
      const tbody = $('#table-bookings tbody'); tbody.innerHTML='';
      state.bookings.forEach(b=>{
        const v = state.vehicles.find(x=>x.id===b.vehicleId) || {name:'—'};
        const tr = el('tr',{},[
          el('td',{},[document.createTextNode(b.id)]),
          el('td',{},[document.createTextNode(b.customer)]),
          el('td',{},[document.createTextNode(v.name)]),
          el('td',{},[document.createTextNode(b.date)]),
          el('td',{},[document.createTextNode(b.payment)]),
          el('td',{},[document.createTextNode(b.status)])
        ]);
        tbody.appendChild(tr);
      });
    }

    function renderReviews(){
      const wrap = $('#reviews-list'); wrap.innerHTML='';
      state.reviews.forEach(r=>{
        const v = state.vehicles.find(x=>x.id===r.vehicleId)||{name:'—'};
        const card = el('div',{class:'empty'},[
          el('div',{},[el('strong',{},r.customer + ' — '), document.createTextNode(v.name + ' • ' + r.rating + '★')]),
          el('div',{},r.text)
        ]);
        wrap.appendChild(card);
      });

      // admin reviews list
      const adminWrap = $('#reviews-admin-list'); adminWrap.innerHTML='';
      state.reviews.forEach(r=>{
        const row = el('div',{},[
          // el('div',{},[el('strong',{},r.customer + ' '), document.createTextNode('• ' + r.text)]),
          // el('div',{},[el('button',{onclick:()=>hideReview(r.id)},[''])])
        ]);
        adminWrap.appendChild(row);
      });
    }
    

    /* ---------- CRUD Actions & Modal ---------- */
    function openModal(title, contentHtml){
      $('#modal-title').textContent = title;
      $('#modal-body').innerHTML = contentHtml;
      $('#overlay').classList.add('active');
      setTimeout(()=>{ $('#overlay .modal').style.transform='none'; },50);
    }
    function closeModal(){
      $('#overlay').classList.remove('active');
      // Clear modal content after animation
      setTimeout(()=>{ $('#modal-body').innerHTML = ''; }, 300);
    }
    $('#modal-close').addEventListener('click', closeModal);
    $('#overlay').addEventListener('click', (e)=>{ if(e.target.id==='overlay') closeModal(); });

    // Add vehicle
    $('#btn-add-vehicle').addEventListener('click', ()=>{
      openModal('Add Vehicle', `
        <div class="form-row">
          <div>
            <label>Name</label>
            <input id="f-v-name" />
          </div>
          <div>
            <label>Category</label>
            <input id="f-v-cat" />
          </div>
          <div>
            <label>Reg. No</label>
            <input id="f-v-reg" />
          </div>
          <div>
            <label>Capacity</label>
            <input id="f-v-cap" type="number" />
          </div>
          <div>
            <label>Rate/km</label>
            <input id="f-v-rate" type="number" />
          </div>
          <div>
            <label>Assign Driver</label>
            <select id="f-v-driver"><option value="">--none--</option>${state.drivers.map(d=>`<option value="${d.id}">${d.name}</option>`).join('')}</select>
          </div>
        </div>
        <div style="height:12px"></div>
        <button class="action-btn" id="save-vehicle">Save</button>
      `);
      // ensure handler attached after DOM insertion
      setTimeout(()=> {
        $('#save-vehicle').addEventListener('click', ()=>{
          const v = {
            id: Date.now(),
            name:($('#f-v-name').value || 'Unnamed').trim(),
            category:($('#f-v-cat').value || '—').trim(),
            reg:($('#f-v-reg').value || '—').trim(),
            capacity:parseInt($('#f-v-cap').value||4,10),
            rate:parseInt($('#f-v-rate').value||12,10),
            driverId: parseInt($('#f-v-driver').value) || null
          };
          state.vehicles.push(v); save(state); refreshAll(); closeModal();
        });
      }, 40);
    });

    function openEditVehicle(id){
      const v = state.vehicles.find(x=>x.id===id); if(!v) return;
      openModal('Edit Vehicle', `
        <div class="form-row">
          <div>
            <label>Name</label>
            <input id="f-v-name" value="${escapeHtml(v.name)}" />
          </div>
          <div>
            <label>Category</label>
            <input id="f-v-cat" value="${escapeHtml(v.category)}" />
          </div>
          <div>
            <label>Reg. No</label>
            <input id="f-v-reg" value="${escapeHtml(v.reg)}" />
          </div>
          <div>
            <label>Capacity</label>
            <input id="f-v-cap" type="number" value="${v.capacity}" />
          </div>
          <div>
            <label>Rate/km</label>
            <input id="f-v-rate" type="number" value="${v.rate}" />
          </div>
          <div>
            <label>Assign Driver</label>
            <select id="f-v-driver"><option value="">--none--</option>${state.drivers.map(d=>`<option value="${d.id}" ${d.id===v.driverId? 'selected': '' }>${escapeHtml(d.name)}</option>`).join('')}</select>
          </div>
        </div>
        <div style="height:12px"></div>
        <button class="action-btn" id="save-vehicle">Save</button>
        <button class="action-btn" id="del-vehicle" style="background:${'var(--danger)'};color:#fff">Delete</button>
      `);
      setTimeout(()=>{
        $('#save-vehicle').addEventListener('click', ()=>{
          v.name = $('#f-v-name').value.trim() || v.name;
          v.category = $('#f-v-cat').value.trim() || v.category;
          v.reg = $('#f-v-reg').value.trim() || v.reg;
          v.capacity = parseInt($('#f-v-cap').value||v.capacity,10);
          v.rate = parseInt($('#f-v-rate').value||v.rate,10);
          v.driverId = parseInt($('#f-v-driver').value) || null;
          save(state); refreshAll(); closeModal();
        });
        $('#del-vehicle').addEventListener('click', ()=>{
          if(confirm('Delete this vehicle?')) {
            state.vehicles = state.vehicles.filter(x=>x.id!==v.id);
            // unassign from schedules/bookings if needed (simple approach)
            state.schedules = state.schedules.filter(s => s.vehicleId !== v.id);
            state.bookings = state.bookings.map(b => b.vehicleId===v.id ? {...b, vehicleId:null} : b);
            save(state); refreshAll(); closeModal();
          }
        });
      },40);
    }

    // Drivers
    $('#btn-add-driver').addEventListener('click', ()=>{
      openModal('Add Driver', `
        <div class="form-row">
          <div>
            <label>Name</label>
            <input id="f-d-name" />
          </div>
          <div>
            <label>Phone</label>
            <input id="f-d-phone" />
          </div>
          <div>
            <label>License</label>
            <input id="f-d-license" />
          </div>
          <div>
            <label>Status</label>
            <select id="f-d-status"><option>Available</option><option>On Trip</option><option>On Leave</option></select>
          </div>
        </div>
        <div style="height:12px"></div>
        <button class="action-btn" id="save-driver">Save</button>
      `);
      setTimeout(()=> {
        $('#save-driver').addEventListener('click', ()=>{
          const d = {
            id: Date.now(),
            name:($('#f-d-name').value || 'Driver').trim(),
            phone:($('#f-d-phone').value || '').trim(),
            license:($('#f-d-license').value || '').trim(),
            status:($('#f-d-status').value || 'Available')
          };
          state.drivers.push(d); save(state); refreshAll(); closeModal();
        });
      },40);
    });

    function openEditDriver(id){
      const d = state.drivers.find(x=>x.id===id); if(!d) return;
      openModal('Edit Driver', `
        <div class="form-row">
          <div>
            <label>Name</label>
            <input id="f-d-name" value="${escapeHtml(d.name)}" />
          </div>
          <div>
            <label>Phone</label>
            <input id="f-d-phone" value="${escapeHtml(d.phone)}" />
          </div>
          <div>
            <label>License</label>
            <input id="f-d-license" value="${escapeHtml(d.license)}" />
          </div>
          <div>
            <label>Status</label>
            <select id="f-d-status"><option ${d.status==='Available'?'selected':''}>Available</option><option ${d.status==='On Trip'?'selected':''}>On Trip</option><option ${d.status==='On Leave'?'selected':''}>On Leave</option></select>
          </div>
        </div>
        <div style="height:12px"></div>
        <button class="action-btn" id="save-driver">Save</button>
        <button class="action-btn" id="del-driver" style="background:${'var(--danger)'};color:#fff">Delete</button>
      `);
      setTimeout(()=>{
        $('#save-driver').addEventListener('click', ()=>{
          d.name=$('#f-d-name').value.trim() || d.name;
          d.phone=$('#f-d-phone').value.trim() || d.phone;
          d.license=$('#f-d-license').value.trim() || d.license;
          d.status=$('#f-d-status').value;
          save(state); refreshAll(); closeModal();
        });
        $('#del-driver').addEventListener('click', ()=>{
          if(confirm('Delete this driver?')) {
            // unassign vehicles that reference this driver
            state.vehicles.forEach(v => { if(v.driverId === d.id) v.driverId = null; });
            // remove schedules of this driver
            state.schedules = state.schedules.filter(s => s.driverId !== d.id);
            state.drivers = state.drivers.filter(x=>x.id!==d.id);
            save(state); refreshAll(); closeModal();
          }
        });
      },40);
    }

    // Schedule create
    $('#btn-create-schedule').addEventListener('click', ()=>{
      openModal('Create Schedule', `
        <div class="form-row">
          <div>
            <label>Vehicle</label>
            <select id="f-s-vehicle">${state.vehicles.map(v=>`<option value="${v.id}">${escapeHtml(v.name)}</option>`).join('')}</select>
          </div>
          <div>
            <label>Driver</label>
            <select id="f-s-driver">${state.drivers.map(d=>`<option value="${d.id}">${escapeHtml(d.name)}</option>`).join('')}</select>
          </div>
          <div>
            <label>From</label>
            <input id="f-s-from" />
          </div>
          <div>
            <label>To</label>
            <input id="f-s-to" />
          </div>
          <div>
            <label>Date & Time</label>
            <input id="f-s-date" placeholder="YYYY-MM-DD HH:mm" />
          </div>
          <div>
            <label>Type</label>
            <select id="f-s-type"><option>Outstation</option><option>Local</option></select>
          </div>
        </div>
        <div style="height:12px"></div>
        <button class="action-btn" id="save-schedule">Save</button>
      `);
      setTimeout(()=>{
        $('#save-schedule').addEventListener('click', ()=>{
          const s = {
            id:Date.now(),
            vehicleId:parseInt($('#f-s-vehicle').value,10),
            driverId:parseInt($('#f-s-driver').value,10),
            from:$('#f-s-from').value.trim()||'—',
            to:$('#f-s-to').value.trim()||'—',
            date:$('#f-s-date').value.trim()||'',
            type:$('#f-s-type').value,
            status:'Scheduled'
          };
          state.schedules.push(s); save(state); refreshAll(); closeModal();
        });
      },40);
    });

    function removeSchedule(id){ 
      if(confirm('Remove schedule?')) {
        state.schedules = state.schedules.filter(s=>s.id!==id); save(state); refreshAll();
      }
    }
    function hideReview(id){ 
      if(confirm('Hide this review?')) {
        state.reviews = state.reviews.filter(r=>r.id!==id); save(state); refreshAll();
      }
    }

    /* ---------- Pricing & Settings ---------- */
    $('#save-pricing').addEventListener('click', ()=>{
      state.pricing.base = parseInt($('#pricing-base').value,10) || state.pricing.base; 
      state.pricing.perkm = parseInt($('#pricing-perkm').value,10) || state.pricing.perkm; 
      state.org.name = ($('#org-name').value || state.org.name);
      state.org.tz = ($('#org-tz').value || state.org.tz);
      save(state); alert('Saved');
    });

    /* ---------- Search ---------- */
    $('#global-search').addEventListener('input', (e)=>{
      const q = e.target.value.toLowerCase().trim();
      if(!q){ renderVehicles(); renderDrivers(); renderSchedules(); renderBookings(); return; }
      // Filter vehicles table
      const filteredV = state.vehicles.filter(v=> (v.name+v.reg+v.category).toLowerCase().includes(q));
      const tbody = $('#table-vehicles tbody'); tbody.innerHTML='';
      filteredV.forEach(v=> tbody.appendChild(el('tr',{},[
        el('td',{},v.name),el('td',{},v.category),el('td',{},v.reg),el('td',{},v.capacity+''),el('td',{},'₹'+v.rate+''),el('td',{},(state.drivers.find(d=>d.id===v.driverId)||{name:'—'}).name)
      ])));
      // drivers
      const fd = state.drivers.filter(d=> (d.name + d.phone).toLowerCase().includes(q)); const tbd = $('#table-drivers tbody'); tbd.innerHTML=''; 
      fd.forEach(d=> tbd.appendChild(el('tr',{},[
        el('td',{},d.name),el('td',{},d.phone),el('td',{},d.license),el('td',{},(state.vehicles.find(v=>v.driverId===d.id)||{name:'—'}).name),el('td',{},d.status)
      ])));
    });

    /* ---------- Animations: KPI number roll ---------- */
    function animateKpis(){
      // animate numbers to target values
      const kv = parseInt(state.vehicles.length,10);
      const kd = parseInt(state.drivers.length,10);
      const kb = parseInt(state.bookings.length,10);
      const kr = state.bookings.reduce((s,b)=> s + (b.payment==='Paid'? 1200:0),0);
      animateNumber($('#kpi-vehicles'),kv);
      animateNumber($('#kpi-drivers'),kd);
      animateNumber($('#kpi-bookings'),kb);
      animateNumber($('#kpi-revenue'),kr,true);
    }
    function animateNumber(elm,target,isCurrency=false){
      if(!elm) return;
      const start = parseInt(elm.dataset.current || 0,10) || 0;
      const duration=700; const startTime = performance.now();
      function step(t){
        const p = Math.min(1,(t-startTime)/duration);
        const eased = p<.5? 2*p*p : -1 + (4-2*p)*p; // rough ease
        const val = Math.floor(start + (target-start)*eased);
        elm.textContent = isCurrency? '₹' + val.toLocaleString() : val;
        if(p<1) requestAnimationFrame(step);
        else elm.dataset.current = String(target);
      }
      requestAnimationFrame(step);
    }

    /* ---------- Micro UX: keyboard shortcuts ---------- */
    window.addEventListener('keydown', (e)=>{ if(e.key==='/' && document.activeElement !== $('#global-search')){ e.preventDefault(); $('#global-search').focus(); }});

    /* ---------- Init / Refresh ---------- */
    function refreshAll(){ 
      renderVehicles(); renderDrivers(); renderSchedules(); renderBookings(); renderReviews(); renderSchedulesTiny(); refreshCounts();
      // populate pricing inputs
      $('#pricing-base').value = state.pricing.base; $('#pricing-perkm').value = state.pricing.perkm; $('#org-name').value = state.org.name; $('#org-tz').value = state.org.tz;
      // simple refresh of nav badges
      navItems.forEach(n => {
        const view = n.dataset.view;
        if(view === 'vehicles') $('#vehicles-count').textContent = state.vehicles.length;
        if(view === 'drivers') $('#drivers-count').textContent = state.drivers.length;
        if(view === 'schedules') $('#schedules-count').textContent = state.schedules.length;
        if(view === 'bookings') $('#bookings-count').textContent = state.bookings.length;
        if(view === 'reviews') $('#reviews-count').textContent = state.reviews.length;
      });
    }

    refreshAll(); animateKpis();

    /* ---------- Small startup flourish animation ---------- */
    setTimeout(()=>{
      $$('.card').forEach((c,i)=> c.style.animationDelay = (i*120)+'ms');
      $$('.animated-list li').forEach((l,i)=> l.style.animationDelay = (i*90)+'ms');
    },60);

    /* Accessibility hint: make sidebar collapsible on small screens */
    // (left as an exercise for server integration)

    // Expose to window for debug
    window.bacState = state;

    /* ---------- Utilities ---------- */
    function escapeHtml(str = '') {
      return String(str).replace(/[&<>"']/g, function(m) {
        return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]);
      });
    }
