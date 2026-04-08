// ================= MENU TOGGLE =================
let menu = document.querySelector("#menu-bars");
let navbar = document.querySelector(".navbar");

menu.onclick = () => {
  menu.classList.toggle("fa-times");
  navbar.classList.toggle("active");
};

window.onscroll = () => {
  menu.classList.remove("fa-times");
  navbar.classList.remove("active");
};

// ================= SWIPER SLIDERS =================
// Home slider
new Swiper(".home-slider", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
});

// Review slider
new Swiper(".review-slider", {
  slidesPerView: 1,
  loop: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
});

// ================= EMAIL INPUT LOWERCASE =================
const emailInput = document.querySelector('input[type="email"]');
if(emailInput){
  emailInput.addEventListener("input", () => {
    emailInput.value = emailInput.value.toLowerCase();
  });
}
const bookingForm = document.getElementById("booking-form");
const bookingMessage = document.getElementById("booking-message");

if(bookingForm){
  bookingForm.addEventListener("submit", function(e){
    e.preventDefault();

    bookingMessage.style.color = "#333";
    bookingMessage.innerHTML = "Booking in process... ⏳";

    emailjs.sendForm("service_ycmxk29", "template_booking", this)
    .then(function(){
      bookingMessage.style.color = "green";
      bookingMessage.innerHTML = "Booking successful! ✅";
      bookingForm.reset();
    }, function(error){
      bookingMessage.style.color = "red";
      bookingMessage.innerHTML = "Booking failed ❌ " + error.text;
    });
  });
}


// ================= EMAILJS FORM SUBMIT =================
document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("contact-form");
  if(form){ // null check
    form.addEventListener("submit", function(e) {
      e.preventDefault();

      emailjs.sendForm(
        "service_ycmxk29",    // tera Service ID
        "template_uys9dob",   // tera Template ID
        this                  // form reference
      ).then(
        function() {
          alert("Message sent successfully! ✅");
          form.reset();
        },
        function(error) {
          alert("FAILED ❌ " + error.text);
        }
      );
    });
  }
});
document.querySelector(".booking form").addEventListener("submit", function(e){
  e.preventDefault();
  
  // Get current user
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  
  if(!currentUser){
    alert("❌ Please log in first to book an event!");
    document.getElementById("loginPopup").style.display = "flex";
    return;
  }
  
  // Get selected plan if available
  const selectedPlan = JSON.parse(localStorage.getItem("selectedPlan")) || {
    name: "Medium",
    price: 35000
  };
  
  // Capture booking data
  const bookingData = {
    name: document.getElementById("bookingName").value,
    email: document.getElementById("bookingEmail").value,
    phone: document.getElementById("bookingPhone").value,
    eventType: document.getElementById("bookingEventType").value,
    date: document.getElementById("bookingDate").value,
    location: document.getElementById("bookingLocation").value,
    message: document.getElementById("bookingMessage").value,
    status: "upcoming",
    bookingDate: new Date().toLocaleDateString(),
    planName: selectedPlan.name,
    price: selectedPlan.price,
    guests: 0
  };
  
  // Get existing bookings for this user
  const userBookings = JSON.parse(localStorage.getItem(currentUser.email + "_bookings")) || [];
  
  // Add new booking
  userBookings.push(bookingData);
  
  // Save to localStorage
  localStorage.setItem(currentUser.email + "_bookings", JSON.stringify(userBookings));
  
  // Clear selected plan
  localStorage.removeItem("selectedPlan");
  
  // Show success message
  alert("✅ Booking confirmed!\n\nYour event has been booked successfully on " + bookingData.date + "\nVisit your Dashboard to view details.");
  
  // Reset form
  this.reset();
  
  // Load dashboard to show updated booking
  loadDashboardData();
});

// ================= PRICING PLANS =================
const planBtns = document.querySelectorAll(".plan-btn");

planBtns.forEach(btn => {
  btn.addEventListener("click", function(){
    const priceBox = this.closest(".price-box");
    const planName = priceBox.querySelector(".title").textContent;
    const planPrice = priceBox.querySelector(".amount").textContent;
    
    // Store selected plan info
    localStorage.setItem("selectedPlan", JSON.stringify({
      name: planName,
      price: parseInt(planPrice.replace(/\D/g, ''))
    }));
    
    // Scroll to booking section
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    
    // Show notification
    setTimeout(() => {
      alert(`✨ You selected the ${planName.toUpperCase()} plan (₹${planPrice})!\n\nPlease fill the booking form with your details.`);
    }, 500);
  });
});

// ================= AUTHENTICATION SYSTEM =================

// Select elements
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const logoutBtn = document.getElementById("logoutBtn");
const loginPopup = document.getElementById("loginPopup");
const signupPopup = document.getElementById("signupPopup");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const closeLogin = document.getElementById("closeLogin");
const closeSignup = document.getElementById("closeSignup");
const switchToSignup = document.getElementById("switchToSignup");
const switchToLogin = document.getElementById("switchToLogin");

// Open popups
loginBtn.onclick = () => {
  loginPopup.style.display = "flex";
};

signupBtn.onclick = () => {
  signupPopup.style.display = "flex";
};

// Close popups
closeLogin.onclick = () => {
  loginPopup.style.display = "none";
};

closeSignup.onclick = () => {
  signupPopup.style.display = "none";
};

// Click outside modal to close
window.onclick = (event) => {
  if(event.target == loginPopup){
    loginPopup.style.display = "none";
  }
  if(event.target == signupPopup){
    signupPopup.style.display = "none";
  }
};

// Switch between forms
switchToSignup.onclick = () => {
  loginPopup.style.display = "none";
  signupPopup.style.display = "flex";
};

switchToLogin.onclick = () => {
  signupPopup.style.display = "none";
  loginPopup.style.display = "flex";
};

// Sign Up handler
signupForm.addEventListener("submit", function(e){
  e.preventDefault();
  
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPassword").value;
  
  if(!name || !email || !password){
    alert("❌ Please fill all fields!");
    return;
  }
  
  // Check if user already exists
  const allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];
  if(allUsers.find(u => u.email === email)){
    alert("❌ Email already registered! Please sign in or use different email.");
    return;
  }
  
  // Save new user
  allUsers.push({name, email, password});
  localStorage.setItem("allUsers", JSON.stringify(allUsers));
  
  alert("✅ Account created successfully! Please sign in.");
  signupForm.reset();
  signupPopup.style.display = "none";
  loginPopup.style.display = "flex";
});

// Sign In handler
loginForm.addEventListener("submit", function(e){
  e.preventDefault();
  
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  
  if(!email || !password){
    alert("❌ Please fill all fields!");
    return;
  }
  
  // Check user credentials
  const allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];
  const user = allUsers.find(u => u.email === email && u.password === password);
  
  if(user){
    alert("✅ Welcome, " + user.name + "!");
    localStorage.setItem("currentUser", JSON.stringify(user));
    
    loginBtn.style.display = "none";
    signupBtn.style.display = "none";
    dashboardBtn.style.display = "block";
    logoutBtn.style.display = "block";
    logoutBtn.textContent = "👋 Logout (" + user.name + ")";
    
    loginForm.reset();
    loginPopup.style.display = "none";
  } else {
    alert("❌ Invalid email or password!");
  }
});

// Logout handler
logoutBtn.onclick = () => {
  localStorage.removeItem("currentUser");
  loginBtn.style.display = "block";
  signupBtn.style.display = "block";
  logoutBtn.style.display = "none";
  alert("👋 You have been logged out!");
};

// Check if user is already logged in
window.addEventListener("load", () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if(currentUser){
    loginBtn.style.display = "none";
    signupBtn.style.display = "none";
    logoutBtn.style.display = "block";
    logoutBtn.textContent = "👋 Logout (" + currentUser.name + ")";
    dashboardBtn.style.display = "block";
  }
});

// ================= DASHBOARD FUNCTIONALITY =================

const dashboardBtn = document.getElementById("dashboardBtn");
const dashboard = document.getElementById("dashboard");
const closeDashboardBtn = document.getElementById("closeDashboard");

// Dashboard open/close
dashboardBtn.addEventListener("click", () => {
  dashboard.style.display = "block";
  loadDashboardData();
});

closeDashboardBtn.addEventListener("click", () => {
  dashboard.style.display = "none";
});

// Close dashboard when clicking outside
dashboard.addEventListener("click", (e) => {
  if(e.target === dashboard){
    dashboard.style.display = "none";
  }
});

// Tab switching
const dashNavButtons = document.querySelectorAll(".dash-nav-btn");
const tabContents = document.querySelectorAll(".tab-content");

dashNavButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    // Remove active from all
    dashNavButtons.forEach(b => b.classList.remove("active"));
    tabContents.forEach(t => t.classList.remove("active"));
    
    // Add active to clicked
    btn.classList.add("active");
    const tab = document.getElementById(btn.dataset.tab);
    if(tab) tab.classList.add("active");
  });
});

// Load dashboard data
function loadDashboardData(){
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if(!currentUser) return;
  
  // Fill profile data
  document.getElementById("profileName").value = currentUser.name || "";
  document.getElementById("profileEmail").value = currentUser.email || "";
  
  // Load from localStorage or show demo data
  const userBookings = JSON.parse(localStorage.getItem(currentUser.email + "_bookings")) || [];
  const userData = JSON.parse(localStorage.getItem(currentUser.email + "_data")) || {
    phone: "",
    address: ""
  };
  
  document.getElementById("profilePhone").value = userData.phone || "";
  document.getElementById("profileAddress").value = userData.address || "";
  
  // Update stats
  document.getElementById("totalBookings").textContent = userBookings.length;
  document.getElementById("totalSpent").textContent = "₹" + (userBookings.reduce((sum, b) => sum + (b.price || 0), 0));
  document.getElementById("completedEvents").textContent = userBookings.filter(b => b.status === "completed").length;
  document.getElementById("upcomingEvents").textContent = userBookings.filter(b => b.status === "upcoming").length;
  
  // Load bookings
  loadBookings(userBookings);
  loadHistory(userBookings);
  loadInvoices(userBookings);
}

function loadBookings(bookings){
  const bookingsList = document.getElementById("bookingsList");
  
  if(bookings.length === 0){
    bookingsList.innerHTML = '<p class="empty-msg">No bookings yet. <a href="#booking">Book an event now!</a></p>';
    return;
  }
  
  bookingsList.innerHTML = bookings.map(b => `
    <div class="booking-item">
      <h4>${b.eventType || "Event"} - ${b.planName || "Custom"}</h4>
      <p><strong>Date:</strong> ${b.date || "Not specified"}</p>
      <p><strong>Location:</strong> ${b.location || "Not specified"}</p>
      <p><strong>Guests:</strong> ${b.guests || "0"}</p>
      <p><strong>Status:</strong> <span style="color: ${b.status === 'upcoming' ? '#4CAF50' : '#FF9800'}">${b.status || "pending"}</span></p>
      <p><strong>Amount:</strong> ₹${b.price || "0"}</p>
    </div>
  `).join("");
}

function loadHistory(bookings){
  const historyList = document.getElementById("historyList");
  const completedBookings = bookings.filter(b => b.status === "completed");
  
  if(completedBookings.length === 0){
    historyList.innerHTML = '<p class="empty-msg">No event history yet.</p>';
    return;
  }
  
  historyList.innerHTML = completedBookings.map(b => {
    const budgetBreakdown = {
      venue: Math.round(b.price * 0.35) || 0,
      catering: Math.round(b.price * 0.30) || 0,
      decoration: Math.round(b.price * 0.15) || 0,
      entertainment: Math.round(b.price * 0.15) || 0,
      others: Math.round(b.price * 0.05) || 0
    };
    
    return `
    <div class="history-item">
      <h4>${b.eventType || "Event"} - ${b.planName || "Custom"}</h4>
      <p><strong>Date:</strong> ${b.date || "Not specified"}</p>
      <p><strong>Location:</strong> ${b.location || "Not specified"}</p>
      <p><strong>Guests Attended:</strong> ${b.guests || "0"}</p>
      
      <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #444;">
        <h5 style="color: var(--theme-color); margin-bottom: 0.8rem;">📊 Budget Breakdown:</h5>
        <p style="font-size: 0.9rem; margin: 0.3rem 0;">🏛️ Venue: ₹${budgetBreakdown.venue}</p>
        <p style="font-size: 0.9rem; margin: 0.3rem 0;">🍽️ Catering: ₹${budgetBreakdown.catering}</p>
        <p style="font-size: 0.9rem; margin: 0.3rem 0;">🎨 Decoration: ₹${budgetBreakdown.decoration}</p>
        <p style="font-size: 0.9rem; margin: 0.3rem 0;">🎵 Entertainment: ₹${budgetBreakdown.entertainment}</p>
        <p style="font-size: 0.9rem; margin: 0.3rem 0;">📦 Others: ₹${budgetBreakdown.others}</p>
        
        <div style="margin-top: 0.8rem; padding-top: 0.8rem; border-top: 1px solid #333;">
          <p><strong>💰 Total Cost:</strong> <span style="color: var(--theme-color); font-weight: bold;">₹${b.price || "0"}</span></p>
        </div>
      </div>
      
      <p style="margin-top: 1rem;"><strong>⭐ Rating:</strong> ${b.rating || "Not rated yet"}</p>
    </div>
  `;
  }).join("");
}

function loadInvoices(bookings){
  const invoicesList = document.getElementById("invoicesList");
  
  if(bookings.length === 0){
    invoicesList.innerHTML = '<p class="empty-msg">No invoices yet.</p>';
    return;
  }
  
  invoicesList.innerHTML = bookings.map((b, idx) => `
    <div class="invoice-item">
      <h4>Invoice #${1001 + idx}</h4>
      <p><strong>Event:</strong> ${b.eventType || "Event"} - ${b.planName || "Custom Plan"}</p>
      <p><strong>Date:</strong> ${b.date || "Not specified"}</p>
      <p><strong>Amount:</strong> ₹${b.price || "0"}</p>
      <p><strong>Status:</strong> <span style="color: #4CAF50">Paid</span></p>
      <p style="margin-top: 1rem;"><button class="btn-save" style="padding: 0.5rem 1rem; font-size: 0.9rem;">Download Invoice</button></p>
    </div>
  `).join("");
}

// Save profile changes
document.querySelector(".btn-save").addEventListener("click", () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if(!currentUser) return;
  
  const userData = {
    phone: document.getElementById("profilePhone").value,
    address: document.getElementById("profileAddress").value
  };
  
  localStorage.setItem(currentUser.email + "_data", JSON.stringify(userData));
  alert("✅ Profile updated successfully!");
});

// Update logout handler to also show dashboard button
logoutBtn.onclick = () => {
  localStorage.removeItem("currentUser");
  loginBtn.style.display = "block";
  signupBtn.style.display = "block";
  logoutBtn.style.display = "none";
  dashboardBtn.style.display = "none";
  dashboard.style.display = "none";
  alert("👋 You have been logged out!");
};
