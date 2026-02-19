// Landing Page JavaScript

// Mobile menu functionality
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
}

function closeMobileMenu() {
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('active')) {
        if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            closeMobileMenu();
        }
    }
});

// Smooth scroll functions
function scrollToWaitlist() {
    const waitlistSection = document.getElementById('waitlist');
    if (waitlistSection) {
        waitlistSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Focus on email input after scrolling
        setTimeout(() => {
            const emailInput = document.getElementById('email');
            if (emailInput) {
                emailInput.focus();
            }
        }, 500);
    }
}

function scrollToFeatures() {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
        featuresSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Form error handling
function showError(message) {
    const errorEl = document.getElementById('email-error');
    if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add('show');
        errorEl.setAttribute('aria-live', 'assertive');
        
        // Focus on input for accessibility
        const emailInput = document.getElementById('email');
        if (emailInput) {
            emailInput.focus();
            emailInput.setAttribute('aria-invalid', 'true');
        }
    }
}

function hideError() {
    const errorEl = document.getElementById('email-error');
    const emailInput = document.getElementById('email');
    
    if (errorEl) {
        errorEl.classList.remove('show');
        errorEl.textContent = '';
    }
    
    if (emailInput) {
        emailInput.removeAttribute('aria-invalid');
    }
}

// Waitlist form handling
const waitlistForm = document.getElementById('waitlistForm');
const waitlistSuccess = document.getElementById('waitlistSuccess');

if (waitlistForm) {
    const emailInput = document.getElementById('email');
    const submitButton = document.getElementById('submitButton');
    const buttonText = submitButton?.querySelector('.button-text');
    const buttonSpinner = submitButton?.querySelector('.button-spinner');
    
    // Clear error on input
    if (emailInput) {
        emailInput.addEventListener('input', () => {
            hideError();
        });
    }
    
    waitlistForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = emailInput?.value.trim() || '';
        
        // Validation
        if (!email) {
            showError('Please enter your email address');
            return;
        }
        
        if (!isValidEmail(email)) {
            showError('Please enter a valid email address');
            return;
        }
        
        hideError();
        
        // Disable button and show loading state
        if (submitButton) {
            submitButton.disabled = true;
            if (buttonText) buttonText.style.display = 'none';
            if (buttonSpinner) buttonSpinner.style.display = 'inline-flex';
        }
        
        try {
            // In a real implementation, you would send this to your backend API
            await simulateWaitlistSubmission(email);
            
            // Hide form and show success message
            waitlistForm.style.display = 'none';
            if (waitlistSuccess) {
                waitlistSuccess.style.display = 'block';
                waitlistSuccess.setAttribute('role', 'status');
                waitlistSuccess.setAttribute('aria-live', 'polite');
                
                // Scroll to success message
                waitlistSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            
        } catch (error) {
            showError('Something went wrong. Please try again.');
            
            // Re-enable button
            if (submitButton) {
                submitButton.disabled = false;
                if (buttonText) buttonText.style.display = 'inline-block';
                if (buttonSpinner) buttonSpinner.style.display = 'none';
            }
        }
    });
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Waitlist submission - saves email for later retrieval
async function simulateWaitlistSubmission(email) {
    // Simulate network delay for better UX
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Store email in localStorage (you can retrieve all emails later)
    const waitlist = JSON.parse(localStorage.getItem('payzie_waitlist') || '[]');
    
    // Check if email already exists
    if (!waitlist.find(e => e.email.toLowerCase() === email.toLowerCase())) {
        waitlist.push({
            email: email.toLowerCase(),
            timestamp: new Date().toISOString(),
            source: 'landing-page'
        });
        localStorage.setItem('payzie_waitlist', JSON.stringify(waitlist));
        
        // Log for debugging (you can check browser console)
        console.log('✅ Waitlist signup:', email);
        console.log('📊 Total signups:', waitlist.length);
    }
    
    // To retrieve all waitlist emails, run this in browser console:
    // JSON.parse(localStorage.getItem('payzie_waitlist') || '[]')
    
    // Or export all emails:
    // const emails = JSON.parse(localStorage.getItem('payzie_waitlist') || '[]').map(e => e.email).join('\n');
    // console.log(emails); // Copy and paste into a text file
}

// Add scroll effect to navbar and back-to-top button
let lastScroll = 0;
const navbar = document.querySelector('.navbar');
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Navbar shadow
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 12px rgba(44, 62, 80, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    // Back to top button
    if (backToTopButton) {
        if (currentScroll > 400) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    }
    
    lastScroll = currentScroll;
});

// Back to top functionality
if (backToTopButton) {
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Add fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards and steps
document.addEventListener('DOMContentLoaded', () => {
    const featureCards = document.querySelectorAll('.feature-card');
    const steps = document.querySelectorAll('.step');
    
    [...featureCards, ...steps].forEach((element, index) => {
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (!prefersReducedMotion) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        }
        observer.observe(element);
    });
    
    // Initialize smooth scroll behavior check
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        // Disable smooth scroll if user prefers reduced motion
        document.documentElement.style.scrollBehavior = 'auto';
    }
});

// Legal Documents Modal
const PRIVACY_POLICY = `
<h1>🔒 Privacy Policy</h1>

<h2>1. Introduction</h2>
<p>Welcome to Payzie ("we," "our," or "us"). We respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and share information when you use our mobile application (the "App").</p>
<p>By using Payzie, you consent to the data practices described in this policy. If you do not agree, please do not use the App.</p>

<h2>2. Information We Collect</h2>
<h3>A. Location Data (The Core Functionality)</h3>
<p>To provide you with nearby deals, Payzie collects your precise location data.</p>
<ul>
    <li><strong>Foreground:</strong> We track your location while the app is open to show deals on the Home screen.</li>
    <li><strong>Background:</strong> If you enable "Always Allow" permissions, we collect location data even when the app is closed or not in use. This is strictly to trigger notifications when you enter a supported geofence (e.g., a Mall or Store).</li>
    <li><strong>Storage:</strong> We do not store your historical location trails permanently. We only process your current position to match it against our database of merchant locations.</li>
</ul>

<h3>B. Financial Preferences (User Wallet)</h3>
<p><strong>What we collect:</strong> The names of credit cards, bank clubs, or loyalty memberships you select (e.g., "Amex Gold," "Hever").</p>
<p><strong>What we DO NOT collect:</strong> We never collect, store, or process your actual credit card numbers, CVVs, expiration dates, or bank login credentials. We are an information aggregator, not a payment processor.</p>

<h3>C. Technical Data</h3>
<ul>
    <li><strong>Device Info:</strong> Model, OS version, and unique device identifiers (via Expo).</li>
    <li><strong>Analytics:</strong> Usage data (e.g., which deals you view or click) to improve our recommendation algorithm.</li>
</ul>

<h2>3. How We Use Your Data</h2>
<p>We use your data for the following purposes:</p>
<ul>
    <li><strong>Service Delivery:</strong> To identify and display deals relevant to your specific wallet and location.</li>
    <li><strong>Notifications:</strong> To send you push notifications about nearby offers or to verify if a deal worked (the "Savings Loop").</li>
    <li><strong>Improvement:</strong> To verify deal accuracy (crowdsourcing) based on user feedback.</li>
</ul>

<h2>4. Third-Party Data Processors</h2>
<p>We do not sell your personal data. We share data only with trusted infrastructure providers required to run the App:</p>
<ul>
    <li><strong>Supabase (Database & Auth):</strong> Used to securely store user profiles and preferences. (Servers may be located in the EU/US).</li>
    <li><strong>Expo (Push Notifications):</strong> Used to deliver alerts to your device.</li>
    <li><strong>Google/Apple (Maps):</strong> Used to render map interfaces.</li>
</ul>

<h2>5. Data Retention & Deletion</h2>
<p><strong>Retention:</strong> We retain your account data (Wallet selections, Savings history) as long as your account is active.</p>
<p><strong>Deletion:</strong> You have the right to delete your account at any time via the "Privacy Settings" screen in the App. Upon deletion, all your personal data is permanently removed from our servers immediately.</p>

<h2>6. Children's Privacy</h2>
<p>Payzie is not intended for users under the age of 18. We do not knowingly collect data from children.</p>

<h2>7. Contact Us</h2>
<p>For privacy-related inquiries or to exercise your data rights (GDPR/Israeli Privacy Protection Law), contact us at: <a href="mailto:taamirhd+payzie@gmail.com">taamirhd+payzie@gmail.com</a></p>
`;

const TERMS_OF_SERVICE = `
<h1>⚖️ Terms of Service</h1>

<h2>1. Acceptance of Terms</h2>
<p>By downloading, accessing, or using Payzie, you agree to be bound by these Terms. If you do not agree, you must uninstall the App immediately.</p>

<h2>2. Disclaimer of Warranties (The "As Is" Clause)</h2>
<p>Payzie is an information aggregator, not a financial institution or merchant.</p>
<ul>
    <li><strong>Accuracy:</strong> We strive for accuracy, but we do not guarantee that the deals, discounts, or operating hours displayed are correct. Merchants may change offers without notice.</li>
    <li><strong>No Liability for Savings:</strong> We are not liable if a merchant refuses to honor a deal, coupon, or discount presented in the App. The final price is always determined by the merchant.</li>
    <li><strong>Service Availability:</strong> We do not guarantee uninterrupted access to the App.</li>
</ul>

<h2>3. User Responsibilities</h2>
<p>You agree not to:</p>
<ul>
    <li>Use the App for any illegal purpose.</li>
    <li>Attempt to reverse engineer, decompile, or scrape data from the App.</li>
    <li>Input false information regarding which credit cards you own.</li>
</ul>

<h2>4. Intellectual Property</h2>
<p>All content, design, graphics, and code in Payzie are the property of Payzie and are protected by copyright laws.</p>

<h2>5. Limitation of Liability</h2>
<p>To the fullest extent permitted by applicable law, Payzie and its affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or goodwill, arising out of your use of the App.</p>

<h2>6. Governing Law</h2>
<p>These Terms shall be governed by the laws of the State of Israel. Any disputes arising from these Terms shall be resolved exclusively in the competent courts of Tel Aviv-Yafo.</p>

<h2>7. Changes to Terms</h2>
<p>We reserve the right to modify these Terms at any time. We will notify users of significant changes via an in-app notification. Your continued use of the App constitutes acceptance of the new Terms.</p>
`;

function openPrivacyPolicy() {
    const modal = document.getElementById('legalModal');
    const content = document.getElementById('legalContent');
    if (modal && content) {
        content.innerHTML = PRIVACY_POLICY;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function openTermsOfService() {
    const modal = document.getElementById('legalModal');
    const content = document.getElementById('legalContent');
    if (modal && content) {
        content.innerHTML = TERMS_OF_SERVICE;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeLegalModal() {
    const modal = document.getElementById('legalModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('legalModal');
    if (modal && e.target === modal) {
        closeLegalModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('legalModal');
        if (modal && modal.style.display === 'flex') {
            closeLegalModal();
        }
    }
});
