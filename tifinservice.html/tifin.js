
// Save this part as script.js
// Main JavaScript behaviours: menu filter, responsive nav toggle, plan selection, and WhatsApp order generation.

// --- Wait until DOM ready ---
document.addEventListener('DOMContentLoaded', function(){
  // Elements we will use
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  const filterButtons = document.querySelectorAll('[data-filter]');
  const menuItems = document.querySelectorAll('#menuGrid .menu-item');
  const selectPlanBtns = document.querySelectorAll('.select-plan');
  const selectedPlanInput = document.getElementById('selectedPlan');
  const whatsappBtn = document.getElementById('whatsappOrderBtn');
  const orderForm = document.getElementById('orderForm');
  const yearSpan = document.getElementById('year');

  // Set current year in footer
  if(yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Mobile nav toggle behaviour
  if(navToggle){
    navToggle.addEventListener('click', function(){
      // toggle visibility of nav list
      navList.style.display = navList.style.display === 'flex' ? 'none' : 'flex';
    });
  }

  // Menu filter (All / Veg / Non-Veg)
  filterButtons.forEach(btn => {
    btn.addEventListener('click', function(){
      // visual active
      filterButtons.forEach(b=>b.classList.remove('active'));
      this.classList.add('active');

      const filter = this.dataset.filter; // all | veg | nonveg
      menuItems.forEach(item => {
        const type = item.dataset.type; // veg | nonveg
        if(filter === 'all'){
          item.style.display = '';
        } else if(filter === 'veg'){
          item.style.display = (type === 'veg') ? '' : 'none';
        } else if(filter === 'nonveg'){
          item.style.display = (type === 'nonveg') ? '' : 'none';
        }
      });
    });
  });

  // Clicking a plan will populate the plan field and scroll to order form
  selectPlanBtns.forEach(btn => {
    btn.addEventListener('click', function(){
      const plan = this.dataset.plan || '';
      selectedPlanInput.value = plan;
      // smooth scroll to order
      document.getElementById('order').scrollIntoView({behavior:'smooth'});
    });
  });

  // When WhatsApp order button is clicked, validate and open WhatsApp with prefilled message
  whatsappBtn.addEventListener('click', function(event){
    event.preventDefault();

    // collect form values
    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const email = document.getElementById('custEmail').value.trim();
    const address = document.getElementById('custAddress').value.trim();
    const plan = document.getElementById('selectedPlan').value.trim() || 'Not selected';
    const menupref = document.getElementById('menuPref').value;
    const notes = document.getElementById('notes').value.trim();

    // Simple validation
    if(!name){ alert('Please enter your name'); document.getElementById('custName').focus(); return; }
    if(!phone || !/^[0-9]{10}$/.test(phone)){ alert('Please enter a valid 10-digit phone number'); document.getElementById('custPhone').focus(); return; }
    if(!address){ alert('Please enter your full address'); document.getElementById('custAddress').focus(); return; }

    // Construct message text
    const messageLines = [];
    messageLines.push('👋 Hello Tanishka Tifin Team,');
    messageLines.push('I would like to place an order.');
    messageLines.push('');
    messageLines.push('Name: ' + name);
    messageLines.push('Phone: ' + phone);
    if(email) messageLines.push('Email: ' + email);
    messageLines.push('Address: ' + address);
    messageLines.push('Plan: ' + plan);
    messageLines.push('Menu Preference: ' + menupref);
    if(notes) messageLines.push('Notes: ' + notes);
    messageLines.push('');
    messageLines.push('Please confirm availability and delivery time. Thank you.');

    const message = messageLines.join('\n');

    // WhatsApp number to open (include country code for India: 91)
    const waNumber = '918055718152';

    // Use wa.me link with encoded message
    const waLink = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(message);

    // Open WhatsApp in new tab/window
    window.open(waLink, '_blank');
  });

});
