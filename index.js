/*=========================================
AOS INITIALIZATION
=========================================*/
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
}

/*=========================================
HEADER SCROLL EFFECT
=========================================*/
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

/*=========================================
MOBILE MENU CONTROLS
=========================================*/
const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");
const mobileMenu = document.querySelector(".mobile-menu");

if (menuBtn && closeBtn && mobileMenu) {
    const openMenu = () => {
        mobileMenu.classList.add("active");
        document.body.style.overflow = "hidden";
    };

    const closeMenu = () => {
        mobileMenu.classList.remove("active");
        document.body.style.overflow = "auto";
    };

    menuBtn.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", closeMenu);

    document.querySelectorAll(".mobile-menu a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (e) => {
        if (
            mobileMenu.classList.contains("active") &&
            !mobileMenu.contains(e.target) &&
            !menuBtn.contains(e.target)
        ) {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 992) {
            closeMenu();
        }
    });
}

/*=========================================
ACTIVE NAVIGATION HIGHLIGHT
=========================================*/
const page = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".navbar a, .mobile-menu a").forEach(link => {
    const href = link.getAttribute("href");
    if (href === page) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }
});

/*=========================================
HERO PARALLAX EFFECT
=========================================*/
const heroImage = document.querySelector(".hero-right img");
if (heroImage) {
    document.addEventListener("mousemove", (e) => {
        const x = (window.innerWidth / 2 - e.clientX) / 45;
        const y = (window.innerHeight / 2 - e.clientY) / 45;
        heroImage.style.transform = `translate(${x}px, ${y}px)`;
    });
}

/*=========================================
MODULES TAB SWITCHER
=========================================*/
const tabBtns = document.querySelectorAll(".tab-btn");
const moduleDetail = document.querySelector(".module-detail");

if (tabBtns.length && moduleDetail) {
    const moduleData = {
        finance: {
            title: "Financial Management & General Ledger",
            desc: "PurpERP Finance automates accounting processes, tracks expenditures, manages cash flow, and handles tax computations. Gain real-time financial visibility with standard auditing compliance tools. Fully integrated with international reporting standards and real-time bank reconciliation APIs.",
            features: ["Ledger Control", "Automated Billing & Invoicing", "Tax Automation & Local Compliance", "Multi-Currency Transactions Support", "Real-Time Balance Sheet Generation", "Tamper-Proof Audit Trial Logs", "Expense Tracking & Approvals", "Cash Flow Forecasting"],
            img: "assets/features.webp"
        },
        hr: {
            title: "Human Resources & Payroll Compliance",
            desc: "Seamlessly oversee recruitment pipelines, centralized employee directories, attendance tracking, leave requests, performance evaluations, and automated salary slip generation with local regulatory compliance. Includes self-service employee portal apps to streamline department communication.",
            features: ["Employee Directory & Profiles", "Automated Attendance Tracking", "Leave Request Approvals Workflow", "Local Tax & Payroll Calculation", "Self-Service Employee Portal", "Performance Reviews & Goal Setting", "Direct Salary Bank Transfers", "Contract Management"],
            img: "assets/about.webp"
        },
        supply: {
            title: "Supply Chain, Inventory & Warehousing",
            desc: "Optimize purchase ordering systems, warehouse inventory tracking, supplier directories, shipping coordination, and product fulfillment with real-time stock alert systems. Reduces freight overheads and minimizes shelf stockout cycles through advanced predictive stock replenishment models.",
            features: ["Real-Time Inventory Tracking", "Purchase Request Workflow", "Vendor Directory Management", "Order Fulfillment & Pick Lists", "Multi-Warehouse Routing Control", "Automatic Low Stock Alerting", "Supplier KPI Dashboard", "Barcode & RFID Tag Integration"],
            img: "assets/customers.webp"
        },
        crm: {
            title: "Customer Relationship Management (CRM)",
            desc: "Accelerate your sales pipeline with automatic lead distribution, revenue forecasting charts, transaction records, client email marketing, automated follow-ups, and helpdesk support ticketing systems. Connects your sales activity directly to backend billing and ledger modules.",
            features: ["Lead Scoring & Routing", "Pipeline Stage Tracker", "Activity Logging & Calendaring", "Targeted Email Campaigns", "Centralized Client Directories", "Service Helpdesk Ticketing", "Customer Portals Access", "Sales Representative KPI Reports"],
            img: "assets/hero.webp"
        }
    };

    const updateModuleContent = (key) => {
        const data = moduleData[key];
        if (!data) return;
        
        moduleDetail.innerHTML = `
            <div class="module-desc" data-aos="fade-right">
                <h3>${data.title}</h3>
                <p>${data.desc}</p>
                <div class="module-features-list">
                    ${data.features.map(f => `
                        <div class="module-feat">
                            <i class="fa-solid fa-circle-check"></i>
                            <span>${f}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="module-img" data-aos="fade-left">
                <img src="${data.img}" alt="${data.title}">
            </div>
        `;
        
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    };

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            updateModuleContent(btn.dataset.tab);
        });
    });
}

/*=========================================
PRICING PLANS TOGGLE (Monthly / Yearly)
=========================================*/
const priceToggle = document.querySelector(".pricing-toggle-wrap");
if (priceToggle) {
    const plans = {
        starter: { monthly: 49, yearly: 39 },
        growth: { monthly: 129, yearly: 99 },
        enterprise: { monthly: 299, yearly: 249 }
    };

    priceToggle.addEventListener("click", () => {
        priceToggle.classList.toggle("yearly");
        const isYearly = priceToggle.classList.contains("yearly");
        
        document.querySelectorAll(".pricing-card").forEach(card => {
            const planKey = card.dataset.plan;
            if (!planKey || !plans[planKey]) return;
            
            const price = isYearly ? plans[planKey].yearly : plans[planKey].monthly;
            card.querySelector(".amount").textContent = `$${price}`;
            card.querySelector(".period").textContent = isYearly ? "/mo, billed yearly" : "/mo";
        });
        
        calculateCustomPrice();
    });
}

/*=========================================
PRICING CALCULATOR
=========================================*/
const userSlider = document.getElementById("user-slider");
const storageSlider = document.getElementById("storage-slider");
const calcResultPrice = document.getElementById("calc-result-price");

function calculateCustomPrice() {
    if (!userSlider || !storageSlider || !calcResultPrice) return;
    
    const users = parseInt(userSlider.value);
    const storage = parseInt(storageSlider.value);
    
    const userPrice = users * 8;
    const storagePrice = storage * 0.5;
    
    let basePrice = userPrice + storagePrice;
    
    const isYearly = priceToggle ? priceToggle.classList.contains("yearly") : false;
    if (isYearly) {
        basePrice = Math.round(basePrice * 0.8);
    }
    
    calcResultPrice.textContent = `$${basePrice}`;
    
    const usersLabel = document.getElementById("users-count");
    const storageLabel = document.getElementById("storage-count");
    
    if (usersLabel) usersLabel.textContent = `${users} Users`;
    if (storageLabel) storageLabel.textContent = `${storage} GB`;
}

if (userSlider && storageSlider) {
    userSlider.addEventListener("input", calculateCustomPrice);
    storageSlider.addEventListener("input", calculateCustomPrice);
    calculateCustomPrice();
}

/*=========================================
CONTACT FORM VALIDATION
=========================================*/
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const phoneInput = document.getElementById("phone");
        const companyInput = document.getElementById("company");
        const messageInput = document.getElementById("message");
        
        const nameVal = nameInput.value.trim();
        const emailVal = emailInput.value.trim();
        const phoneVal = phoneInput.value.trim();
        const companyVal = companyInput ? companyInput.value.trim() : "";
        const messageVal = messageInput.value.trim();
        
        const namePattern = /^[A-Za-z ]{2,50}$/;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^[0-9]{10}$/;
        
        if (!nameVal || !emailVal || !phoneVal || !messageVal) {
            alert("Please fill in all the details.");
            return;
        }
        
        if (!namePattern.test(nameVal)) {
            alert("Name should only contain alphabets and be 2-50 characters long.");
            nameInput.focus();
            return;
        }
        
        if (!emailPattern.test(emailVal)) {
            alert("Please enter a valid email address.");
            emailInput.focus();
            return;
        }
        
        if (!phonePattern.test(phoneVal)) {
            alert("Phone number must contain exactly 10 digits.");
            phoneInput.focus();
            return;
        }
        
        if (messageVal.length < 10) {
            alert("Message must be at least 10 characters long.");
            messageInput.focus();
            return;
        }
        
        alert("Demo request submitted successfully! Our Enterprise specialist will contact you in 24 hours.");
        contactForm.reset();
        
        setTimeout(() => {
            window.location.href = "404.html";
        }, 1000);
    });
}

/*=========================================
LOGIN FORM HANDLING
=========================================*/
/* Login Role Selector */
const roleSelector = document.getElementById("role-selector");
const userLoginPanel = document.getElementById("user-login-panel");
const adminLoginPanel = document.getElementById("admin-login-panel");

function showLoginForm(role) {
    if (!roleSelector || !userLoginPanel || !adminLoginPanel) return;
    roleSelector.style.display = "none";
    userLoginPanel.classList.remove("active");
    adminLoginPanel.classList.remove("active");
    if (role === "user") userLoginPanel.classList.add("active");
    else if (role === "admin") adminLoginPanel.classList.add("active");
}

function showRoleSelector() {
    if (!roleSelector || !userLoginPanel || !adminLoginPanel) return;
    userLoginPanel.classList.remove("active");
    adminLoginPanel.classList.remove("active");
    roleSelector.style.display = "block";
}

/* User Login Form */
const userLoginForm = document.getElementById("user-login-form");
if (userLoginForm) {
    userLoginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("user-email");
        const passwordInput = document.getElementById("user-password");
        const emailVal = emailInput.value.trim();
        const passVal = passwordInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailVal || !passVal) { alert("Please fill in both email and password."); return; }
        if (!emailPattern.test(emailVal)) { alert("Please enter a valid email address."); emailInput.focus(); return; }
        if (passVal.length < 6) { alert("Password must be at least 6 characters long."); passwordInput.focus(); return; }

        alert("User Login Successful! Redirecting to your dashboard...");
        setTimeout(() => { window.location.href = "user-dashboard.html"; }, 1000);
    });
}

/* Admin Login Form */
const adminLoginForm = document.getElementById("admin-login-form");
if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("admin-email");
        const passwordInput = document.getElementById("admin-password");
        const codeInput = document.getElementById("admin-code");
        const emailVal = emailInput.value.trim();
        const passVal = passwordInput.value.trim();
        const codeVal = codeInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const codePattern = /^[0-9]{6}$/;

        if (!emailVal || !passVal || !codeVal) { alert("All fields are required for admin authentication."); return; }
        if (!emailPattern.test(emailVal)) { alert("Please enter a valid admin email address."); emailInput.focus(); return; }
        if (passVal.length < 8) { alert("Admin password must be at least 8 characters long."); passwordInput.focus(); return; }
        if (!codePattern.test(codeVal)) { alert("Two-factor code must be exactly 6 digits."); codeInput.focus(); return; }

        alert("Admin Authentication Successful! Redirecting to Admin Console...");
        setTimeout(() => { window.location.href = "admin-dashboard.html"; }, 1000);
    });
}
