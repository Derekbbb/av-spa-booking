// ===== VERSION: DEBUG-003 =====
// ===== DEFAULT TREATMENTS DATA =====
// Last updated: 2026-12-23 07:21 - Event listener fixes deployed
const DEFAULT_TREATMENTS = [
    // Individual Massages
    { id: 1, name: "Hand and Arm Massage", duration: 30, price: 350, therapist: "Available", category: "Massages" },
    { id: 2, name: "Foot & Lower Leg Massage", duration: 30, price: 350, therapist: "Available", category: "Massages" },
    { id: 3, name: "African Deep Scalp Massage", duration: 30, price: 380, therapist: "Available", category: "Massages" },
    { id: 4, name: "Head, Neck and Shoulder Massage", duration: 50, price: 570, therapist: "Available", category: "Massages" },
    { id: 5, name: "Back, Neck & Shoulders (30min)", duration: 30, price: 380, therapist: "Available", category: "Massages" },
    { id: 6, name: "Back, Neck & Shoulders (45min)", duration: 45, price: 520, therapist: "Available", category: "Massages" },
    { id: 7, name: "African Vineyard Full Body Massage", duration: 60, price: 680, therapist: "Available", category: "Massages" },
    { id: 8, name: "Back, Neck & Shoulder Massage Hot Stones", duration: 45, price: 585, therapist: "Available", category: "Massages" },
    { id: 9, name: "Spirit of Africa Rungu FBM Massage", duration: 60, price: 780, therapist: "Available", category: "Massages" },
    { id: 10, name: "African Rungu Warrior Massage", duration: 60, price: 880, therapist: "Available", category: "Massages" },
    { id: 11, name: "Full Body Massage Hot Stones", duration: 60, price: 780, therapist: "Available", category: "Massages" },
    { id: 12, name: "Manual Lymphatic Cupping Drainage", duration: 60, price: 790, therapist: "Available", category: "Massages" },
    { id: 13, name: "Full Body Exfoliation & Wrap", duration: 60, price: 680, therapist: "Available", category: "Massages" },
    { id: 14, name: "Back Exfoliation with Shower", duration: 30, price: 380, therapist: "Available", category: "Massages" },
    { id: 15, name: "Back Exfoliation & BNS", duration: 75, price: 840, therapist: "Available", category: "Massages" },
    { id: 16, name: "Mom-to-Be Massage", duration: 45, price: 530, therapist: "Available", category: "Massages" },
    { id: 17, name: "The Executive Refresh Massage", duration: 45, price: 450, therapist: "Available", category: "Massages" },
    
    // Gentlemen's Services
    { id: 18, name: "Precision Nose Wax", duration: 15, price: 60, therapist: "Available", category: "Grooming" },
    { id: 19, name: "Ear Wax Grooming", duration: 15, price: 60, therapist: "Available", category: "Grooming" },
    { id: 20, name: "The Gentleman's Facial & Grooming", duration: 60, price: 550, therapist: "Available", category: "Grooming" },
    { id: 21, name: "Gentleman's Back, Neck & Shoulder", duration: 45, price: 530, therapist: "Available", category: "Grooming" },
    { id: 22, name: "Gentleman's Full Body Massage", duration: 60, price: 720, therapist: "Available", category: "Grooming" },
    { id: 23, name: "Men's Hand or Foot Express Grooming", duration: 30, price: 280, therapist: "Available", category: "Grooming" },
    { id: 24, name: "The Boss Manicure or Pedicure", duration: 60, price: 400, therapist: "Available", category: "Grooming" },
    
    // Couples Treatments
    { id: 25, name: "Couples Massage", duration: 30, price: 680, therapist: "Available", category: "Couples" },
    { id: 26, name: "Couples Massage (45min)", duration: 45, price: 800, therapist: "Available", category: "Couples" },
    { id: 27, name: "The Celebration Couples", duration: 30, price: 550, therapist: "Available", category: "Couples" },
    { id: 28, name: "The Celebration Couples (45min)", duration: 45, price: 670, therapist: "Available", category: "Couples" },
    { id: 29, name: "The Harmonious Journey Couples", duration: 60, price: 990, therapist: "Available", category: "Couples" },
    { id: 30, name: "Vineyard Date Night (30min)", duration: 30, price: 680, therapist: "Available", category: "Couples" },
    { id: 31, name: "Vineyard Date Night (45min)", duration: 45, price: 800, therapist: "Available", category: "Couples" },
    
    // Facials
    { id: 32, name: "Hydrating Honeybush Skin Treatment", duration: 45, price: 450, therapist: "Available", category: "Facials" },
    { id: 33, name: "Lipid Rich Skin Treatment", duration: 60, price: 490, therapist: "Available", category: "Facials" },
    { id: 34, name: "Vitamin C Skin Treatment", duration: 60, price: 490, therapist: "Available", category: "Facials" },
    { id: 35, name: "Dermal Extraction Skin Treatment", duration: 60, price: 490, therapist: "Available", category: "Facials" },
    { id: 36, name: "Dermal Detoxification & Purifying", duration: 60, price: 490, therapist: "Available", category: "Facials" },
    { id: 37, name: "Vita-Gel Skin Treatment", duration: 60, price: 470, therapist: "Available", category: "Facials" },
    { id: 38, name: "Phytic Clay Skin Treatment", duration: 60, price: 490, therapist: "Available", category: "Facials" },
    { id: 39, name: "Phyto Enzyme Compounding (PEC)", duration: 60, price: 520, therapist: "Available", category: "Facials" },
    { id: 40, name: "Hand and Arm De-Aging Treatment", duration: 45, price: 450, therapist: "Available", category: "Facials" },
    { id: 41, name: "Eye Zone Treatment (Add-on)", duration: 15, price: 150, therapist: "Available", category: "Facials" },
    { id: 42, name: "Melano Bright (Pigmentation)", duration: 15, price: 150, therapist: "Available", category: "Facials" },
    { id: 43, name: "Niacinamide Treatment", duration: 15, price: 150, therapist: "Available", category: "Facials" },
    
    // Chemical Peels
    { id: 44, name: "AHA + Chemipeel Treatment", duration: 60, price: 690, therapist: "Available", category: "Peels" },
    { id: 45, name: "D-Age 5 Chemipeel Treatment", duration: 60, price: 690, therapist: "Available", category: "Peels" },
    { id: 46, name: "TCA 8% & 12% Chemipeel Treatment", duration: 45, price: 550, therapist: "Available", category: "Peels" },
    { id: 47, name: "DRM Resurface Peel", duration: 60, price: 750, therapist: "Available", category: "Peels" },
    
    // Manicures & Pedicures
    { id: 48, name: "Express Manicure", duration: 30, price: 280, therapist: "Available", category: "Nails" },
    { id: 49, name: "Express Pedicure", duration: 30, price: 280, therapist: "Available", category: "Nails" },
    { id: 50, name: "Luxurious Manicure", duration: 60, price: 395, therapist: "Available", category: "Nails" },
    { id: 51, name: "Luxurious Pedicure", duration: 60, price: 395, therapist: "Available", category: "Nails" },
    { id: 52, name: "Luxurious Pedicure with Gel-It", duration: 90, price: 495, therapist: "Available", category: "Nails" },
    { id: 53, name: "Gel Toes Removal", duration: 15, price: 40, therapist: "Available", category: "Nails" },
    { id: 54, name: "Phyto Heel Treatment with PEC", duration: 45, price: 480, therapist: "Available", category: "Nails" },
    { id: 55, name: "Heel Therapy", duration: 40, price: 460, therapist: "Available", category: "Nails" },
    
    // Wellness
    { id: 56, name: "Hot Rock Sauna", duration: 20, price: 120, therapist: "Available", category: "Wellness" },
    { id: 57, name: "Hydrotherapy", duration: 30, price: 150, therapist: "Available", category: "Wellness" },
    { id: 58, name: "Herbal Bath", duration: 15, price: 105, therapist: "Available", category: "Wellness" },
    { id: 59, name: "FIR Sauna Dome", duration: 45, price: 420, therapist: "Available", category: "Wellness" },
];

const TREATMENT_DESCRIPTIONS = {
    1: "A soothing hand and arm massage that stimulates circulation and helps relieve stress, pain, and discomfort in the hands, wrists, and arms.",
    2: "A relaxing massage for the feet, ankles, and calves to ease tiredness and soothe hard-working, sore feet and lower legs.",
    3: "A deeply relaxing scalp treatment using gentle pressure points and botanical oils to soothe the scalp and hair, ease stress, and encourage mental clarity.",
    4: "A relaxing head, neck, and shoulder massage to help soothe away stress.",
    5: "A relaxing back, neck, and shoulder massage designed to ease stress and leave you feeling rejuvenated.",
    6: "A longer back, neck, and shoulder massage designed to ease stress and leave you feeling rejuvenated.",
    7: "A relaxing full-body massage that helps relieve stress and promote circulation.",
    8: "A soothing back, neck, and shoulder massage designed to ease stress and leave you feeling rejuvenated.",
    9: "A full-body African massage using Rungu warrior sticks and deep-pressure strokes to support circulation and ease muscular pain and tension.",
    10: "Warm stones and oils are used in this full-body treatment to ease deep muscle tension, support circulation, and help relieve pain.",
    11: "A specialized lymphatic massage using light, rhythmic sweeping movements to encourage lymph flow, reduce swelling, and support healthy fluid balance.",
    12: "A full-body exfoliation and nourishing wrap that deeply cleanses and smooths the skin, leaving it soft and rejuvenated.",
    13: "A back exfoliation followed by a shower to cleanse and smooth the skin.",
    14: "A back exfoliation followed by a shower to cleanse and smooth the skin.",
    15: "A back exfoliation and shower followed by a 45-minute back, neck, and shoulder massage.",
    16: "A soothing prenatal massage with gentle aromatherapy to ease tension and encourage relaxation. Please tell the spa about your pregnancy and any relevant health conditions before treatment.",
    17: "A tailored facial for men's skin that deeply cleanses, exfoliates, and hydrates to reduce signs of fatigue and environmental stress.",
    18: "A quick, carefully performed wax to remove unwanted nasal hair for a clean, groomed appearance.",
    19: "A careful grooming treatment to safely remove unwanted ear hair for a neat, polished look.",
    20: "A men's facial with nose and ear waxing, combining relaxation and grooming in one treatment.",
    21: "A tension-relieving massage focused on the back, neck, and shoulders to ease tight muscles and support circulation and relaxation.",
    22: "A deeply relaxing full-body massage designed to relieve muscle tension, reduce stress, and promote overall well-being.",
    23: "Express grooming for either the hands or feet.",
    24: "A manicure or pedicure with nail care, filing, exfoliation, massage, and nail polish.",
    25: "A relaxing massage experience for two people.",
    26: "A longer relaxing massage experience for two people.",
    27: "Celebrate with a friend or loved one with a 30-minute back, neck, and shoulder massage plus a hot breakfast or light lunch. Beverages are excluded.",
    28: "Celebrate with a friend or loved one with a 45-minute back, neck, and shoulder massage plus a hot breakfast or light lunch. Beverages are excluded.",
    29: "A 30-minute foot or scalp massage, a Kalahari Honeybush facial or 30-minute back, neck, and shoulder massage, plus breakfast or a light lunch. Beverages are excluded.",
    30: "A romantic two-course dinner with a 30-minute back, neck, and shoulder massage. Beverages are excluded.",
    31: "A romantic two-course dinner with a 45-minute back, neck, and shoulder massage. Beverages are excluded.",
    32: "A nourishing treatment for dull or dehydrated skin, using plant extracts, oils, and enzymes. Suitable for all skin types, including sensitive and young skin.",
    33: "An ultra-hydrating treatment with botanical lipids, nutrients, and antioxidants to nourish the skin and support its moisture barrier. Not recommended for severely problematic skin.",
    34: "An antioxidant-rich Vitamin C treatment designed to support collagen and elastin, refine pores, and brighten and firm the skin. Recommended for all skin conditions.",
    35: "A deep-cleanse treatment combining cleansing, exfoliation, and extractions to remove impurities and dead skin buildup. Particularly suited to acne-prone or oily skin.",
    36: "A deep-cleansing and exfoliating treatment with an activated charcoal mask to help clear congested pores, reduce inflammation, and improve skin tone and texture. Not recommended for sensitive or sensitized skin.",
    37: "An AHA, peptide, and hyaluronic acid gel-mask treatment that supports cell renewal and leaves skin smooth, moisturized, and revitalized.",
    38: "A clay treatment with AHAs and BHAs to support collagen, skin rejuvenation, and a firmer appearance. Not recommended for sensitive or sensitized skin.",
    39: "An enzyme and alpha-hydroxy-acid treatment that exfoliates dead skin cells and supports skin renewal, leaving skin brighter and rejuvenated. Not recommended for sensitive or sensitized skin.",
    40: "A targeted hand and arm exfoliation using fruit and vegetable enzymes to remove dead skin cells, support skin renewal, and leave skin brighter and hydrated.",
    41: "A Vitamin C mask and hydrating collagen eye patch to hydrate, firm, and refresh the delicate skin around the eyes.",
    42: "A targeted add-on treatment for pigmentation.",
    43: "A targeted add-on treatment to improve skin hydration.",
    44: "An AHA chemical peel to support skin rejuvenation and reduce the appearance of fine lines. Not suitable for sensitive or sensitized skin.",
    45: "A de-aging chemical peel designed to reduce fine lines and wrinkles and even out skin tone. Not suitable for sensitive or sensitized skin.",
    46: "A TCA 8% or 12% chemical peel. The menu excludes this treatment for sensitive skin.",
    47: "A skin-resurfacing peel. Ask the spa whether it is suitable for your skin before booking.",
    48: "A 30-minute manicure including nail filing, buffing, and polish.",
    49: "A 30-minute pedicure including nail filing, buffing, and polish.",
    50: "A manicure with nail care, filing, exfoliation, massage, and polish.",
    51: "A pedicure with nail care, filing, exfoliation, massage, and polish.",
    52: "A luxurious pedicure with nail care, filing, exfoliation, massage, and a Gel-It overlay.",
    53: "A 15-minute gel polish removal treatment for toes.",
    54: "A deep heel exfoliation using glycolic acid and pumpkin enzymes to remove dead skin buildup and leave the skin smooth and hydrated.",
    55: "A pain-free treatment to remove stubborn hard skin while protecting healthy skin. Suitable for cracked heels and hard skin buildup; the menu also lists it as suitable for diabetics.",
    56: "A 20-minute hot rock sauna session. The menu advises that this treatment is not suitable for people with high blood pressure.",
    57: "A 30-minute hydrotherapy session. Bring a bathing costume and shower before using the spa facilities.",
    58: "A 15-minute herbal bath.",
    59: "A 45-minute FIR sauna dome session. The menu advises that sauna treatments are not suitable for people with high blood pressure.",
};

// ===== LOCAL STORAGE MANAGEMENT =====
class BookingSystem {
    constructor() {
        this.treatments = this.loadData('treatments') || [];
        this.bookings = this.loadData('bookings') || [];
        this.blockedSlots = this.loadData('blockedSlots') || [];
        this.selectedTreatments = [];
        this.selectedTreatment = null;
        this.selectedDate = null;
        this.selectedTime = null;
        
        // New: Multi-person booking
        this.numberOfPeople = 1;
        this.person1Treatments = [];
        this.person2Treatments = [];
        this.currentPersonSelecting = 'person1';
        this.person1Name = '';
        this.person2Name = '';
        
        // Initialize default treatments if empty
        if (this.treatments.length === 0) {
            this.treatments = JSON.parse(JSON.stringify(DEFAULT_TREATMENTS));
            this.saveData('treatments', this.treatments);
        }
    }

    saveData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    loadData(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    }

    addTreatment(name, duration, price, description, therapist, commission) {
        const treatment = {
            id: Date.now(),
            name,
            duration: parseInt(duration),
            price: parseFloat(price),
            description,
            therapist,
            commission: parseInt(commission) || 0,
            created: new Date().toISOString()
        };
        this.treatments.push(treatment);
        this.saveData('treatments', this.treatments);
        return treatment;
    }

    deleteTreatment(id) {
        this.treatments = this.treatments.filter(t => t.id !== id);
        this.saveData('treatments', this.treatments);
    }

    // Bookings saved on this device
    addBookings(bookings) {
        this.bookings.push(...bookings);
        this.saveData('bookings', this.bookings);
    }

    // Signed-in staff see the shared database; otherwise only this device's data
    staffBookings() {
        return this.staffData ? this.staffData.bookings : this.bookings;
    }

    staffBlocks() {
        return this.staffData ? this.staffData.blocks : this.blockedSlots;
    }

    deleteBooking(id) {
        this.bookings = this.bookings.filter(b => b.id !== id);
        this.saveData('bookings', this.bookings);
    }

    blockSlot(date, startTime, endTime, reason) {
        const block = {
            id: Date.now(),
            date,
            startTime,
            endTime,
            reason,
            created: new Date().toISOString()
        };
        this.blockedSlots.push(block);
        this.saveData('blockedSlots', this.blockedSlots);
        return block;
    }

    removeBlockedSlot(id) {
        this.blockedSlots = this.blockedSlots.filter(b => b.id !== id);
        this.saveData('blockedSlots', this.blockedSlots);
    }

    timeToMinutes(time) {
        const [hours, minutes] = time.split(':').map(Number);
        return hours * 60 + minutes;
    }

    minutesToTime(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
    }

    getTherapistBookings(therapist, date) {
        return this.staffBookings().filter(b =>
            b.therapist === therapist && b.date === date
        ).sort((a, b) => a.time.localeCompare(b.time));
    }

    getTherapistMonthlyEarnings(therapist) {
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        const monthlyBookings = this.staffBookings().filter(b => {
            if (b.therapist !== therapist) return false;
            const bookingDate = new Date(b.date);
            return bookingDate.getMonth() === currentMonth && bookingDate.getFullYear() === currentYear;
        });

        const treatment = this.treatments.find(t => t.therapist === therapist);
        const commission = treatment ? treatment.commission : 0;
        
        const totalRevenue = monthlyBookings.reduce((sum, b) => sum + b.price, 0);
        const earnings = (totalRevenue * commission) / 100;

        return {
            bookings: monthlyBookings.length,
            commission,
            totalRevenue,
            earnings
        };
    }
}

// Initialize
const system = new BookingSystem();

// Load default treatments on first visit
function initializeDefaultTreatments() {
    if (system.treatments.length === 0) {
        const defaultTreatments = [
            { name: "Swedish Massage", duration: 60, price: 450, description: "Classic full-body massage to relax muscles and improve circulation", therapist: "Sarah", commission: 20 },
            { name: "Deep Tissue Massage", duration: 60, price: 500, description: "Intensive massage targeting deeper muscle layers for tension relief", therapist: "Sarah", commission: 20 },
            { name: "Hot Stone Therapy", duration: 75, price: 550, description: "Relaxing treatment using heated stones for deep muscle relaxation", therapist: "Maria", commission: 20 },
            { name: "Facial Treatment", duration: 60, price: 400, description: "Professional facial cleansing, exfoliation and moisturizing", therapist: "Anna", commission: 20 },
            { name: "Body Scrub & Wrap", duration: 90, price: 600, description: "Full body exfoliation followed by luxurious wrap treatment", therapist: "Maria", commission: 20 },
            { name: "Aromatherapy Massage", duration: 60, price: 480, description: "Massage combined with essential oils for relaxation and wellness", therapist: "Sarah", commission: 20 },
            { name: "Reflexology", duration: 45, price: 350, description: "Therapeutic foot treatment targeting pressure points", therapist: "Anna", commission: 20 },
            { name: "Manicure", duration: 45, price: 300, description: "Professional nail care and polish application", therapist: "Lisa", commission: 20 },
            { name: "Pedicure", duration: 60, price: 350, description: "Professional foot care, nail treatment and polish", therapist: "Lisa", commission: 20 },
            { name: "Couples Massage", duration: 60, price: 850, description: "Relaxing massage for two in our private couples room", therapist: "Sarah & Maria", commission: 20 }
        ];
        
        defaultTreatments.forEach(t => {
            system.addTreatment(t.name, t.duration, t.price, t.description, t.therapist, t.commission);
        });
    }
}

// ===== PAGE NAVIGATION =====
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const page = e.target.dataset.page;
        showPage(page);
    });
});

function showPage(pageName) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById(pageName + '-page').classList.add('active');
    document.querySelector(`[data-page="${pageName}"]`).classList.add('active');

    if (pageName === 'therapist') {
        loadTherapistSelector();
    }
}

// ===== PEOPLE SELECTION =====
function initializePeopleSelectors() {
    console.log('🔧 initializePeopleSelectors() called');
    const people1Btn = document.getElementById('people-1-btn');
    const people2Btn = document.getElementById('people-2-btn');
    const currentPersonSelect = document.getElementById('current-person-select');
    const person1NameInput = document.getElementById('person1-name');
    const person2NameInput = document.getElementById('person2-name');
    
    console.log('people1Btn:', people1Btn, 'people2Btn:', people2Btn);
    
    if (!people1Btn || !people2Btn) {
        console.error('❌ FATAL: Button elements not found in DOM!');
        console.log('  - people1Btn exists:', !!people1Btn);
        console.log('  - people2Btn exists:', !!people2Btn);
        // Try again after a delay
        setTimeout(() => {
            console.log('Retrying after 500ms...');
            initializePeopleSelectors();
        }, 500);
        return;
    }
    
    if (people1Btn) {
        people1Btn.setAttribute('data-listener-attached', 'yes');
        people1Btn.addEventListener('click', handlePerson1Click);
    }
    
    if (people2Btn) {
        people2Btn.setAttribute('data-listener-attached', 'yes');
        people2Btn.addEventListener('click', handlePerson2Click);
    }
    
    if (currentPersonSelect) {
        currentPersonSelect.addEventListener('change', (e) => {
            system.currentPersonSelecting = e.target.value;
            system.selectedTreatments = system.currentPersonSelecting === 'person1' ? system.person1Treatments : system.person2Treatments;
            loadTreatments();
            updateTreatmentSummary();
        });
    }
    
    if (person1NameInput) {
        person1NameInput.addEventListener('input', updatePersonDropdownLabels);
    }
    if (person2NameInput) {
        person2NameInput.addEventListener('input', updatePersonDropdownLabels);
    }

    const person1EmailInput = document.getElementById('person1-email');
    const person2EmailInput = document.getElementById('person2-email');
    const person2EmailSame = document.getElementById('person2-email-same');
    if (person1EmailInput && person2EmailInput && person2EmailSame) {
        person2EmailSame.addEventListener('change', () => {
            person2EmailInput.disabled = person2EmailSame.checked;
            person2EmailInput.value = person2EmailSame.checked ? person1EmailInput.value : '';
        });
        person1EmailInput.addEventListener('input', () => {
            if (person2EmailSame.checked) {
                person2EmailInput.value = person1EmailInput.value;
            }
        });
    }
}

// ===== HANDLER FUNCTIONS =====
function setSinglePersonFieldsVisible(visible) {
    const display = visible ? '' : 'none';
    const customerName = document.getElementById('customer-name');
    customerName.style.display = display;
    customerName.required = visible;
    document.getElementById('shared-contact-fields').style.display = display;
    document.getElementById('customer-email').required = visible;
    document.getElementById('customer-phone').required = visible;
    document.getElementById('group-size-field').style.display = display;
    document.getElementById('group-size').required = visible;
}

function handlePerson1Click() {
    try {
        console.log('👤 1 Person button clicked');
        system.numberOfPeople = 1;
        system.person1Treatments = [];
        system.person2Treatments = [];
        system.currentPersonSelecting = 'person1';
        
        document.getElementById('people-1-btn').classList.add('active');
        document.getElementById('people-2-btn').classList.remove('active');
        document.getElementById('names-container').style.display = 'none';
        document.getElementById('person-selector').style.display = 'none';
        setSinglePersonFieldsVisible(true);
        
        system.selectedTreatments = [];
        loadTreatments();
        updateTreatmentSummary();
        loadTimeSlots();
    } catch (error) {
        console.error('❌ ERROR in handlePerson1Click:', error);
        console.error('  Stack:', error.stack);
    }
}

function handlePerson2Click() {
    try {
        console.log('👥 2 People button clicked - HANDLER');
        const namesContainer = document.getElementById('names-container');
        console.log('namesContainer element:', namesContainer);
        console.log('Current display before change:', namesContainer ? namesContainer.style.display : 'element not found');
        
        if (!namesContainer) {
            console.error('❌ ERROR: names-container element NOT FOUND in DOM!');
            return;
        }
        
        system.numberOfPeople = 2;
        system.person1Treatments = [];
        system.person2Treatments = [];
        system.currentPersonSelecting = 'person1';
        
        document.getElementById('people-1-btn').classList.remove('active');
        document.getElementById('people-2-btn').classList.add('active');
        
        console.log('Before display change - element exists:', !!namesContainer);
        namesContainer.style.display = 'block';
        console.log('After setting to block:', namesContainer.style.display);
        console.log('Computed display:', window.getComputedStyle(namesContainer).display);
        
        document.getElementById('person-selector').style.display = 'block';
        document.getElementById('current-person-select').value = 'person1';
        setSinglePersonFieldsVisible(false);
        
        system.selectedTreatments = [];
        console.log('About to call loadTreatments()...');
        loadTreatments();
        console.log('loadTreatments() completed');
        console.log('About to call updateTreatmentSummary()...');
        updateTreatmentSummary();
        loadTimeSlots();
        console.log('updateTreatmentSummary() completed');
        console.log('✅ Handler completed successfully');
    } catch (error) {
        console.error('❌ ERROR in handlePerson2Click:', error);
        console.error('  Stack:', error.stack);
    }
}

// Update person dropdown labels when names change
function updatePersonDropdownLabels() {
    const person1Name = document.getElementById('person1-name').value.trim() || 'Person 1';
    const person2Name = document.getElementById('person2-name').value.trim() || 'Person 2';
    
    const options = document.getElementById('current-person-select').options;
    if (options && options[0]) options[0].text = person1Name;
    if (options && options[1]) options[1].text = person2Name;
    updateBookingTotal();
}

// ===== BOOKING PAGE =====
function loadTreatments() {
    const container = document.getElementById('treatments-list');
    
    if (system.treatments.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No treatments available yet. Admin panel to add treatments.</p></div>';
        return;
    }

    container.innerHTML = '';
    system.treatments.forEach(treatment => {
        const card = document.createElement('div');
        card.className = 'treatment-card';
        const name = document.createElement('div');
        name.className = 'treatment-name';
        name.textContent = treatment.name;
        const duration = document.createElement('div');
        duration.className = 'treatment-duration';
        duration.textContent = `⏱️ ${treatment.duration} mins`;
        const price = document.createElement('div');
        price.className = 'treatment-price';
        price.textContent = `R${treatment.price.toFixed(2)}`;
        const description = document.createElement('div');
        description.className = 'treatment-description';
        description.textContent = treatment.description || TREATMENT_DESCRIPTIONS[treatment.id] || 'Treatment details are available from the spa.';
        card.append(name, duration, price, description);
        card.classList.toggle('selected', system.selectedTreatments.some(t => t.id === treatment.id));
        card.addEventListener('click', () => selectTreatment(treatment, card));
        container.appendChild(card);
    });
}

function isCouplesTreatment(treatment) {
    // Treatments cached in localStorage may not have a category
    const category = treatment.category || DEFAULT_TREATMENTS.find(t => t.id === treatment.id)?.category;
    return category === 'Couples';
}

function selectTreatment(treatment, card) {
    // Toggle selection (multi-select)
    const selected = !system.selectedTreatments.some(t => t.id === treatment.id);
    const toggle = list => {
        const others = list.filter(t => t.id !== treatment.id);
        return selected ? [...others, treatment] : others;
    };
    card.classList.toggle('selected', selected);

    if (system.numberOfPeople === 1 && selected && isCouplesTreatment(treatment)) {
        switchToCouplesBooking();
    }

    if (system.numberOfPeople === 2) {
        // Couples treatments are always selected (and removed) for both people
        const shared = isCouplesTreatment(treatment);
        const isPerson1 = system.currentPersonSelecting === 'person1';
        if (shared || isPerson1) {
            system.person1Treatments = toggle(system.person1Treatments);
        }
        if (shared || !isPerson1) {
            system.person2Treatments = toggle(system.person2Treatments);
        }
        system.selectedTreatments = isPerson1 ? system.person1Treatments : system.person2Treatments;
    } else {
        system.selectedTreatments = toggle(system.selectedTreatments);
    }
    
    // Keep selectedTreatment for backward compatibility (use first selected)
    system.selectedTreatment = system.selectedTreatments.length > 0 ? system.selectedTreatments[0] : null;
    
    updateTreatmentSummary();
    loadTimeSlots();
}

// A couples treatment is for two, so keep what was entered and move to two-person mode
function switchToCouplesBooking() {
    const treatments = system.selectedTreatments;
    ['name', 'email', 'phone'].forEach(field => {
        document.getElementById(`person1-${field}`).value = document.getElementById(`customer-${field}`).value;
    });
    handlePerson2Click();
    system.person1Treatments = [...treatments];
    system.person2Treatments = treatments.filter(isCouplesTreatment);
    system.selectedTreatments = system.person1Treatments;
    updatePersonDropdownLabels();
    loadTreatments();
}

function updateBookingTotal() {
    const summary = document.getElementById('booking-total-summary');
    const couple = system.numberOfPeople === 2;
    const guests = couple ? [system.person1Treatments, system.person2Treatments] : [system.selectedTreatments];
    const all = guests.flat();

    summary.style.display = all.length === 0 ? 'none' : 'block';
    summary.replaceChildren();
    if (all.length === 0) return;

    const addLine = (text, bold) => {
        const line = document.createElement('div');
        line.textContent = text;
        line.style.marginTop = '6px';
        if (bold) line.style.fontWeight = 'bold';
        summary.appendChild(line);
    };
    const price = amount => `R${amount.toFixed(2)}`;

    addLine('Booking Summary', true);
    // Couples treatments are listed once at double the price
    all.filter((t, i) => couple && isCouplesTreatment(t) && all.findIndex(o => o.id === t.id) === i)
        .forEach(t => addLine(`${t.name} (couples): ${price(t.price)} × 2 = ${price(t.price * 2)}`));
    guests.forEach((treatments, i) => {
        const guestName = couple
            ? document.getElementById(`person${i + 1}-name`).value.trim() || `Person ${i + 1}`
            : '';
        treatments.filter(t => !couple || !isCouplesTreatment(t))
            .forEach(t => addLine(`${guestName ? `${guestName}: ` : ''}${t.name}: ${price(t.price)}`));
    });
    addLine(`Total: ${price(all.reduce((sum, t) => sum + t.price, 0))}`, true);
}

function updateTreatmentSummary() {
    updateBookingTotal();
    const summary = document.getElementById('selected-treatments-summary') || createSummaryElement();
    
    if (system.selectedTreatments.length === 0) {
        summary.style.display = 'none';
        return;
    }
    
    summary.style.display = 'block';
    
    let personLabel = 'Your';
    if (system.numberOfPeople === 2) {
        if (system.currentPersonSelecting === 'person1') {
            const name1 = document.getElementById('person1-name').value.trim();
            personLabel = name1 || 'Person 1';
        } else {
            const name2 = document.getElementById('person2-name').value.trim();
            personLabel = name2 || 'Person 2';
        }
    }
    
    let html = `<h3 style="margin-top: 20px; margin-bottom: 15px;">${personLabel} - Selected Treatments:</h3>`;
    html += '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 10px;">';
    
    let totalPrice = 0;
    system.selectedTreatments.forEach(t => {
        totalPrice += t.price;
        html += `<div style="background: #f4f1ee; padding: 12px; border-left: 4px solid #8b7355; border-radius: 2px;">
            <div style="font-weight: bold; color: #2d2d2d;">${t.name}</div>
            <div style="color: #666; font-size: 0.9rem;">⏱️ ${t.duration} mins</div>
            <div style="color: #8b7355; font-weight: bold;">R${t.price.toFixed(2)}</div>
            ${system.numberOfPeople === 2 && isCouplesTreatment(t) ? '<div style="color: #666; font-size: 0.9rem;">Couples treatment: selected for both guests (price per person)</div>' : ''}
        </div>`;
    });
    
    html += '</div>';
    html += `<div style="margin-top: 15px; padding: 15px; background: #e8ddd1; border-left: 4px solid #8b7355;">
        <div style="font-size: 1.1rem; color: #2d2d2d;">
            <strong>${system.selectedTreatments.length}</strong> treatment${system.selectedTreatments.length > 1 ? 's' : ''} selected
        </div>
        <div style="color: #666; margin-top: 5px;">Total: R${totalPrice.toFixed(2)}</div>
        <div style="color: #666; font-size: 0.9rem; margin-top: 5px; font-style: italic;">Click to deselect any treatment</div>
    </div>`;
    
    summary.innerHTML = html;
}

function createSummaryElement() {
    const container = document.getElementById('treatments-container');
    const summary = document.createElement('div');
    summary.id = 'selected-treatments-summary';
    summary.style.marginTop = '30px';
    container.appendChild(summary);
    return summary;
}

document.getElementById('booking-date').addEventListener('change', (e) => {
    system.selectedDate = e.target.value;
    loadTimeSlots();
});

function loadTimeSlots() {
    const container = document.getElementById('time-slots');
    const info = document.getElementById('slot-info');
    const date = system.selectedDate;
    const request = ++slotRequest;

    if (system.selectedTreatments.length === 0) {
        info.textContent = '';
        container.innerHTML = '<p>Select at least one treatment first</p>';
        return;
    }

    if (!date) {
        container.innerHTML = '<p>Select a date first</p>';
        return;
    }

    fetchDay(date).then(day => {
        if (request !== slotRequest) return;

        const hours = Availability.openingHours(date);
        const slots = [];
        for (let minutes = system.timeToMinutes(hours.start); minutes < system.timeToMinutes(hours.end); minutes += 15) {
            const time = system.minutesToTime(minutes);
            if (Availability.isAvailable(date, planTreatments(time), day.busy, day.blocks)) {
                slots.push(time);
            }
        }

        info.textContent = slots.length ? `✅ ${slots.length} slots available` : '❌ No available slots for this date';
        container.innerHTML = '';
        if (!slots.includes(system.selectedTime)) system.selectedTime = null;

        slots.forEach(time => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'time-slot available';
            btn.classList.toggle('selected', time === system.selectedTime);
            btn.textContent = time;
            btn.addEventListener('click', () => selectTime(time, btn));
            container.appendChild(btn);
        });
    }).catch(() => {
        if (request !== slotRequest) return;
        system.selectedTime = null;
        info.textContent = '❌ Could not check available times. Please try again.';
        container.innerHTML = '';
    });
}

let slotRequest = 0;

// Start time of every selected treatment, for each guest, if the visit begins at startTime
function planTreatments(startTime) {
    const couple = system.numberOfPeople === 2;
    const guests = couple ? [system.person1Treatments, system.person2Treatments] : [system.selectedTreatments];
    const groupSize = couple ? 1 : Number(document.getElementById('group-size').value) || 1;

    return guests.flatMap((treatments, guest) => {
        // Couples treatments go first so both guests start them at the same time
        const ordered = [...treatments].sort((a, b) => isCouplesTreatment(b) - isCouplesTreatment(a));
        let start = system.timeToMinutes(startTime);

        return ordered.map(treatment => {
            const time = system.minutesToTime(start);
            start += treatment.duration;
            return { treatment, guest, time, duration: treatment.duration, guestKey: String(guest), groupSize };
        });
    });
}

async function fetchDay(date) {
    const response = await fetch(`/api/availability?date=${encodeURIComponent(date)}`);
    if (!response.ok) throw new Error('Could not check available times.');
    const day = await response.json();
    if (day.shared) return day;
    return {
        shared: false,
        busy: system.bookings.filter(b => b.date === date),
        blocks: system.blockedSlots.filter(b => b.date === date)
    };
}

async function saveReservation(date, bookings) {
    const day = await fetchDay(date);
    if (!day.shared) {
        if (!Availability.isAvailable(date, bookings, day.busy, day.blocks)) {
            throw new Error('That time is no longer available. Please choose another.');
        }
        const id = Date.now();
        const saved = bookings.map((booking, i) => ({ ...booking, id: id + i, guestKey: `${id}-${booking.guestKey}` }));
        system.addBookings(saved);
        return saved;
    }

    const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date, bookings })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Please try again.');
    system.addBookings(result.bookings);
    return result.bookings;
}

function selectTime(time, btn) {
    document.querySelectorAll('.time-slot.available').forEach(s => s.classList.remove('selected'));
    btn.classList.add('selected');
    system.selectedTime = time;
}

document.getElementById('group-size').addEventListener('input', loadTimeSlots);

function initializeBookingForm() {
    const bookingForm = document.getElementById('booking-form');
    if (!bookingForm) return;
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validation depends on number of people
        if (system.numberOfPeople === 1) {
            if (system.selectedTreatments.length === 0 || !system.selectedDate || !system.selectedTime) {
                alert('Please select at least one treatment, a date, and a time');
                return;
            }
        } else {
            // 2 people mode
            if (system.person1Treatments.length === 0 || system.person2Treatments.length === 0 ||
                !system.selectedDate || !system.selectedTime) {
                alert('Please select at least one treatment for each person, a date, and a time');
                return;
            }

            const guestDetails = [
                {
                    label: 'Person 1',
                    name: document.getElementById('person1-name'),
                    email: document.getElementById('person1-email'),
                    phone: document.getElementById('person1-phone')
                },
                {
                    label: 'Person 2',
                    name: document.getElementById('person2-name'),
                    email: document.getElementById('person2-email'),
                    phone: document.getElementById('person2-phone')
                }
            ];

            for (const guest of guestDetails) {
                if (!guest.name.value.trim() || !guest.phone.value.trim() || !guest.email.checkValidity()) {
                    alert(`Please enter a valid name, email, and phone number for ${guest.label}.`);
                    const invalidField = !guest.name.value.trim() ? guest.name :
                        !guest.email.checkValidity() ? guest.email : guest.phone;
                    invalidField.focus();
                    return;
                }
            }
        }

        const person1Details = {
            name: document.getElementById('person1-name').value.trim(),
            email: document.getElementById('person1-email').value.trim(),
            phone: document.getElementById('person1-phone').value.trim()
        };
        const person2Details = {
            name: document.getElementById('person2-name').value.trim(),
            email: document.getElementById('person2-email').value.trim(),
            phone: document.getElementById('person2-phone').value.trim()
        };
        const email = system.numberOfPeople === 1
            ? document.getElementById('customer-email').value
            : person1Details.email;
        const phone = system.numberOfPeople === 1
            ? document.getElementById('customer-phone').value
            : person1Details.phone;
        const notes = document.getElementById('customer-notes').value;

        const date = system.selectedDate;
        const plan = planTreatments(system.selectedTime);
        const name = document.getElementById('customer-name').value;
        const details = [person1Details, person2Details];

        const requested = plan.map(({ treatment, guest, time, duration, guestKey, groupSize }, index) => {
            const couple = system.numberOfPeople === 2;
            let bookingNotes = notes;
            if (couple && isCouplesTreatment(treatment)) {
                bookingNotes += ` [Couples treatment with ${details[1 - guest].name}]`;
            } else if (!couple && plan.length > 1) {
                bookingNotes += ` [Treatment ${index + 1} of ${plan.length}]`;
            }
            return {
                treatmentId: treatment.id,
                treatmentName: treatment.name,
                therapist: treatment.therapist,
                date,
                time,
                duration,
                price: treatment.price,
                customerName: couple ? details[guest].name : name,
                email: couple ? details[guest].email : email,
                phone: couple ? details[guest].phone : phone,
                notes: bookingNotes,
                groupSize,
                guestKey,
                created: new Date().toISOString()
            };
        });

        const submitButton = bookingForm.querySelector('button[type="submit"]');
        if (submitButton.disabled) return;
        submitButton.disabled = true;
        let bookings;
        try {
            bookings = await saveReservation(date, requested);
        } catch (error) {
            alert(`Your booking was not saved. ${error.message}`);
            loadTimeSlots();
            return;
        } finally {
            submitButton.disabled = false;
        }

        showConfirmationMultiple(bookings);
        document.getElementById('booking-form').reset();
        ['person1-name', 'person1-email', 'person1-phone', 'person2-name', 'person2-email', 'person2-phone'].forEach(id => {
            document.getElementById(id).value = '';
        });
        const sameEmailCheckbox = document.getElementById('person2-email-same');
        sameEmailCheckbox.checked = false;
        document.getElementById('person2-email').disabled = false;
        system.selectedTreatments = [];
        system.person1Treatments = [];
        system.person2Treatments = [];
        system.selectedTreatment = null;
        system.selectedDate = null;
        system.selectedTime = null;
        system.numberOfPeople = 1;
        system.currentPersonSelecting = 'person1';
        
        document.getElementById('people-1-btn').classList.add('active');
        document.getElementById('people-2-btn').classList.remove('active');
        document.getElementById('names-container').style.display = 'none';
        document.getElementById('person-selector').style.display = 'none';
        setSinglePersonFieldsVisible(true);
        
        loadTreatments();
        updateTreatmentSummary();
        loadTimeSlots();
        loadBookings();
    });
}

function showConfirmation(booking) {
    const details = document.getElementById('confirmation-details');
    const bookingDate = new Date(booking.date);
    const dateStr = bookingDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    details.innerHTML = `
        <div style="margin-bottom: 15px;">
            <strong>${booking.treatmentName}</strong><br>
            📅 ${dateStr}<br>
            🕐 ${booking.time}<br>
            ⏱️ ${booking.duration} minutes<br>
            💰 R${booking.price.toFixed(2)}<br>
            👨 ${booking.customerName}<br>
            📱 ${booking.phone} | ✉️ ${booking.email}
            ${formatAdditionalCustomerDetails(booking)}
        </div>
    `;

    document.getElementById('success-modal').classList.add('show');
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

function formatAdditionalCustomerDetails(booking) {
    return (booking.additionalCustomers || []).map(customer => `
        <br>👤 ${escapeHtml(customer.name)}
        | 📱 ${escapeHtml(customer.phone)}
        | ✉️ ${escapeHtml(customer.email)}
    `).join('');
}

function closeModal() {
    document.getElementById('success-modal').classList.remove('show');
}

function showConfirmationMultiple(bookings) {
    const details = document.getElementById('confirmation-details');
    
    if (bookings.length === 1) {
        // Single treatment - use standard confirmation
        showConfirmation(bookings[0]);
        return;
    }
    
    const bookingDate = new Date(bookings[0].date);
    const dateStr = bookingDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    
    // Group bookings by customer name
    const bookingsByCustomer = {};
    bookings.forEach(booking => {
        if (!bookingsByCustomer[booking.customerName]) {
            bookingsByCustomer[booking.customerName] = [];
        }
        bookingsByCustomer[booking.customerName].push(booking);
    });
    
    let html = `<div style="margin-bottom: 15px;">
        <h3 style="color: #2d2d2d; margin-top: 0; margin-bottom: 15px;">✅ Bookings Confirmed!</h3>
        <p style="color: #666; margin-bottom: 15px;">
            You have successfully booked <strong>${bookings.length}</strong> treatments.
        </p>
        
        <div style="background: #f4f1ee; padding: 15px; border-left: 4px solid #8b7355; margin-bottom: 15px; border-radius: 2px;">
            <div style="font-weight: bold; color: #2d2d2d; margin-bottom: 10px;">📅 Date: ${dateStr}</div>
    `;
    
    let totalPrice = 0;
    let bookingIndex = 1;
    
    // Display bookings grouped by customer
    Object.keys(bookingsByCustomer).forEach(customerName => {
        const customerBookings = bookingsByCustomer[customerName];
        html += `<div style="margin-bottom: 10px; padding: 10px; background: white; border-left: 3px solid #8b7355;">
            <div style="font-weight: bold; color: #2d2d2d; margin-bottom: 8px;">👤 ${customerName}</div>
        `;
        
        customerBookings.forEach((booking, idx) => {
            totalPrice += booking.price;
            html += `
                <div style="color: #666; font-size: 0.9rem; margin-bottom: 6px;">
                    <div><strong>${booking.treatmentName}</strong></div>
                    <div>🕐 ${booking.time} (⏱️ ${booking.duration} mins) - R${booking.price.toFixed(2)}</div>
                    ${formatAdditionalCustomerDetails(booking)}
                </div>
            `;
            if (idx < customerBookings.length - 1) {
                html += `<div style="border-top: 1px solid #e0d5ca; margin: 8px 0;"></div>`;
            }
        });
        
        html += `</div>`;
    });
    
    html += `
        </div>
        
        <div style="background: #e8ddd1; padding: 15px; border-left: 4px solid #8b7355; border-radius: 2px; margin-bottom: 15px;">
            <div style="font-size: 1.1rem; color: #2d2d2d;">
                <strong>Total: R${totalPrice.toFixed(2)}</strong>
            </div>
        </div>
    </div>`;
    
    details.innerHTML = html;
    document.getElementById('success-modal').classList.add('show');
}

function loadBookings() {
    const container = document.getElementById('bookings-list');
    const upcoming = system.bookings.filter(b => new Date(b.date) >= new Date()).sort((a, b) => a.date.localeCompare(b.date));

    if (upcoming.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No upcoming bookings</p></div>';
        return;
    }

    container.innerHTML = '';
    upcoming.forEach(booking => {
        const bookingDate = new Date(booking.date);
        const dateStr = bookingDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        
        const item = document.createElement('div');
        item.className = 'booking-item';
        item.innerHTML = `
            <div class="booking-title">${booking.treatmentName}</div>
            <div class="booking-detail"><span>📅 ${dateStr}</span> <span>🕐 ${booking.time}</span></div>
            <div class="booking-detail"><span>👤 ${booking.customerName} (${booking.groupSize || 1} ${booking.groupSize > 1 ? 'guests' : 'guest'})</span> <span>💰 R${(booking.price * (booking.groupSize || 1)).toFixed(2)}</span></div>
            <div class="booking-detail"><span>📱 ${booking.phone}</span> <span>✉️ ${booking.email}</span>${formatAdditionalCustomerDetails(booking)}</div>
        `;
        container.appendChild(item);
    });
}

// ===== ADMIN PAGE =====
function setAdminSignedIn(token) {
    system.adminToken = token;
    system.staffData = null;
    document.getElementById('admin-login').style.display = token ? 'none' : '';
    document.getElementById('admin-content').style.display = token ? '' : 'none';
    document.getElementById('admin-login-form').reset();
    document.getElementById('admin-login-error').textContent = '';
    loadTherapistSelector();
    document.getElementById('therapist-schedule').style.display = 'none';
    if (token) {
        changeAdminWeek(0);
    } else {
        document.getElementById('admin-bookings').innerHTML = '';
        closeBookingDetails();
        loadBlockedSlots();
    }
}

async function staffFetch(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${system.adminToken}` }
    });
    if (response.status === 401) {
        setAdminSignedIn(null);
        throw new Error('Please sign in again.');
    }
    if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.error || 'Could not reach the shared bookings.');
    }
    return response.json();
}

async function refreshStaffData() {
    if (!system.adminToken) return;
    const data = await staffFetch('/api/admin/data');
    system.staffData = data.shared ? data : null;
    document.getElementById('shared-warning').style.display = data.shared ? 'none' : '';
}

async function refreshAdminView() {
    try {
        await refreshStaffData();
    } catch (error) {
        alert(error.message);
    }
    if (!system.adminToken) return;
    loadAdminBookings();
    loadBlockedSlots();
    loadRecipients();
}

function loadRecipients() {
    const data = system.staffData;
    const status = document.getElementById('email-status');
    const list = document.getElementById('recipient-list');
    document.getElementById('recipient-controls').style.display = data ? '' : 'none';
    list.replaceChildren();

    if (!data) {
        status.textContent = 'Email notifications need shared bookings to be set up first.';
        return;
    }
    status.textContent = data.emailReady
        ? 'Every new booking is emailed to these addresses. Clients also get a confirmation.'
        : 'You can add addresses now, but email sending still needs to be set up in Render.';

    data.recipients.forEach(({ id, email }) => {
        const item = document.createElement('div');
        item.className = 'admin-booking-item';
        const address = document.createElement('span');
        address.textContent = email;
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'btn btn-danger';
        remove.textContent = 'Remove';
        remove.addEventListener('click', () => changeRecipients(`/api/admin/recipients/${id}`, { method: 'DELETE' }));
        item.append(address, remove);
        list.appendChild(item);
    });
}

async function changeRecipients(url, options) {
    try {
        await staffFetch(url, options);
    } catch (error) {
        alert(error.message);
        return false;
    }
    await refreshAdminView();
    return true;
}

document.getElementById('recipient-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('recipient-email');
    const added = await changeRecipients('/api/admin/recipients', {
        method: 'POST',
        body: JSON.stringify({ email: input.value })
    });
    if (added) input.value = '';
});

document.getElementById('test-email').addEventListener('click', async (e) => {
    e.target.disabled = true;
    try {
        await staffFetch('/api/admin/test-email', { method: 'POST' });
        alert('✅ Test email sent. Check your inbox and spam folder.');
    } catch (error) {
        alert(error.message);
    } finally {
        e.target.disabled = false;
    }
});
document.getElementById('admin-login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const error = document.getElementById('admin-login-error');
    error.textContent = '';
    try {
        const response = await fetch('/api/admin-login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: document.getElementById('admin-username').value,
                password: document.getElementById('admin-password').value
            })
        });
        if (!response.ok) {
            error.textContent = (await response.json()).error;
            return;
        }
        setAdminSignedIn((await response.json()).token);
    } catch {
        error.textContent = 'Could not sign in. Please try again.';
    }
});

document.getElementById('admin-logout').addEventListener('click', () => setAdminSignedIn(null));

document.getElementById('add-treatment-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('treatment-name').value;
    const duration = document.getElementById('treatment-duration').value;
    const price = document.getElementById('treatment-price').value;
    const description = document.getElementById('treatment-description').value;
    const therapist = document.getElementById('treatment-therapist').value;
    const commission = document.getElementById('treatment-commission').value;

    system.addTreatment(name, duration, price, description, therapist, commission);
    
    document.getElementById('add-treatment-form').reset();
    loadAdminTreatments();
    loadTreatments();
    loadTherapistSelector();

    alert('✅ Treatment added!');
});

function loadAdminTreatments() {
    const container = document.getElementById('admin-treatments');

    if (system.treatments.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No treatments added yet</p></div>';
        return;
    }

    container.innerHTML = '';
    system.treatments.forEach(treatment => {
        const item = document.createElement('div');
        item.className = 'admin-treatment-item';
        item.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: start;">
                <div>
                    <strong>${treatment.name}</strong><br>
                    <small>Duration: ${treatment.duration} mins | Price: R${treatment.price.toFixed(2)}</small><br>
                    <small>Therapist: ${treatment.therapist || 'N/A'} | Commission: ${treatment.commission}%</small><br>
                    <small style="color: #999;">${treatment.description || 'No description'}</small>
                </div>
                <button class="btn btn-danger" onclick="deleteTreatmentConfirm(${treatment.id})">Delete</button>
            </div>
        `;
        container.appendChild(item);
    });
}

function deleteTreatmentConfirm(id) {
    if (confirm('Delete this treatment?')) {
        system.deleteTreatment(id);
        loadAdminTreatments();
        loadTreatments();
        loadTherapistSelector();
    }
}

document.getElementById('block-slot-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const date = document.getElementById('block-date').value;
    const startTime = document.getElementById('block-start-time').value;
    const endTime = document.getElementById('block-end-time').value;
    const reason = document.getElementById('block-reason').value;

    if (await createBlock(date, startTime, endTime, reason)) {
        document.getElementById('block-slot-form').reset();
        alert('✅ Time slot blocked!');
    }
});

async function createBlock(date, startTime, endTime, reason) {
    if (startTime >= endTime) {
        alert('End time must be after start time');
        return false;
    }

    try {
        if (system.staffData) {
            await staffFetch('/api/admin/blocks', {
                method: 'POST',
                body: JSON.stringify({ date, startTime, endTime, reason })
            });
            await refreshStaffData();
        } else {
            system.blockSlot(date, startTime, endTime, reason);
        }
    } catch (error) {
        alert(error.message);
        return false;
    }

    loadBlockedSlots();
    loadAdminBookings();
    loadTimeSlots();
    return true;
}

function showBlockDialog(date, start, end, firstMinute, lastMinute) {
    const from = document.getElementById('quick-block-from');
    const to = document.getElementById('quick-block-to');
    const times = [];
    for (let minutes = firstMinute; minutes <= lastMinute; minutes += 15) times.push(toClock(minutes));
    from.replaceChildren(...times.slice(0, -1).map(time => new Option(time)));
    to.replaceChildren(...times.slice(1).map(time => new Option(time)));
    from.value = toClock(start);
    to.value = toClock(end);
    document.getElementById('quick-block-date').textContent = new Date(`${date}T00:00:00`)
        .toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    document.getElementById('quick-block-reason').value = '';
    document.getElementById('quick-block-form').onsubmit = async e => {
        e.preventDefault();
        const button = e.submitter;
        button.disabled = true;
        if (await createBlock(date, from.value, to.value, document.getElementById('quick-block-reason').value)) {
            closeBlockDialog();
        }
        button.disabled = false;
    };
    document.getElementById('block-modal').classList.add('show');
}

function closeBlockDialog() {
    document.getElementById('block-modal').classList.remove('show');
    document.querySelectorAll('.calendar-selection').forEach(node => node.remove());
}

// Tap a free quarter hour, or drag over several with a mouse, to block them
function enableBlocking(column, firstMinute, lastMinute) {
    const slot = e => {
        const offset = e.clientY - column.getBoundingClientRect().top;
        const minutes = firstMinute + Math.floor(offset / (HOUR_HEIGHT / 4)) * 15;
        return Math.min(Math.max(minutes, firstMinute), lastMinute - 15);
    };
    let anchor = null;
    let selection = null;
    const clear = () => {
        selection?.remove();
        selection = null;
        anchor = null;
    };

    column.addEventListener('pointerdown', e => {
        clear();
        if (e.target !== column || e.button !== 0) return;
        anchor = slot(e);
        if (e.pointerType !== 'mouse') return;
        column.setPointerCapture(e.pointerId);
        selection = document.createElement('div');
        selection.className = 'calendar-selection';
        selection.style.top = `${(anchor - firstMinute) * HOUR_HEIGHT / 60}px`;
        selection.style.height = `${HOUR_HEIGHT / 4}px`;
        column.appendChild(selection);
    });
    column.addEventListener('pointermove', e => {
        if (!selection || e.buttons !== 1) return;
        const current = slot(e);
        selection.style.top = `${(Math.min(anchor, current) - firstMinute) * HOUR_HEIGHT / 60}px`;
        selection.style.height = `${(Math.abs(current - anchor) + 15) * HOUR_HEIGHT / 60}px`;
    });
    column.addEventListener('pointercancel', clear);
    column.addEventListener('click', e => {
        if (e.target !== column) return;
        const current = slot(e);
        const from = anchor ?? current;
        anchor = null;
        showBlockDialog(column.dataset.date, Math.min(from, current), Math.max(from, current) + 15,
            firstMinute, lastMinute);
    });
}

function loadBlockedSlots() {
    const container = document.getElementById('blocked-slots-list');

    if (system.staffBlocks().length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No blocked slots</p></div>';
        return;
    }

    container.innerHTML = '';
    system.staffBlocks().forEach(block => {
        const blockDate = new Date(block.date);
        const dateStr = blockDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        
        const item = document.createElement('div');
        item.className = 'blocked-slot-item';
        item.innerHTML = `
            <div>
                <strong>${dateStr}</strong> | ${block.startTime} - ${block.endTime}<br>
                <small>${escapeHtml(block.reason || 'No reason')}</small>
            </div>
            <button class="btn btn-danger" onclick="removeBlockedSlot(${block.id})">Remove</button>
        `;
        container.appendChild(item);
    });
}

async function removeBlockedSlot(id) {
    try {
        if (system.staffData) {
            await staffFetch(`/api/admin/blocks/${id}`, { method: 'DELETE' });
            await refreshStaffData();
        } else {
            system.removeBlockedSlot(id);
        }
    } catch (error) {
        alert(error.message);
        return;
    }
    loadBlockedSlots();
    loadAdminBookings();
    loadTimeSlots();
}

// Monday of the week currently shown in Admin
let adminWeekStart = startOfWeek(new Date());

function startOfWeek(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() - ((date.getDay() + 6) % 7));
}

function toDateKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function changeAdminWeek(offset) {
    adminWeekStart = offset === 0
        ? startOfWeek(new Date())
        : new Date(adminWeekStart.getFullYear(), adminWeekStart.getMonth(), adminWeekStart.getDate() + offset * 7);
    refreshAdminView();
}

function loadAdminBookings() {
    const container = document.getElementById('admin-bookings');
    const days = Array.from({ length: 7 }, (_, i) =>
        new Date(adminWeekStart.getFullYear(), adminWeekStart.getMonth(), adminWeekStart.getDate() + i));
    const format = (date, options) => date.toLocaleDateString('en-ZA', options);
    const longDate = { day: 'numeric', month: 'short', year: 'numeric' };
    document.getElementById('admin-week-label').textContent =
        `${format(days[0], longDate)} – ${format(days[6], longDate)}`;

    renderCalendar(container, days);
}

const HOUR_HEIGHT = 96;

const toClock = minutes =>
    `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

const unique = values => [...new Set(values.filter(Boolean))];

// One booking request is saved as an entry per person and treatment; its guestKey is "<request>-<person>"
function toReservations(bookings) {
    const groups = new Map();
    bookings.forEach(booking => {
        const key = booking.guestKey
            ? `${booking.date}|${booking.guestKey.slice(0, booking.guestKey.lastIndexOf('-'))}`
            : `id-${booking.id}`;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(booking);
    });

    return [...groups.values()].map(entries => {
        // Person 1, who made the booking, sorts first
        entries.sort((a, b) => String(a.guestKey).localeCompare(String(b.guestKey)) || a.time.localeCompare(b.time));
        const byGuest = new Map();
        entries.forEach(b => {
            if (!byGuest.has(b.guestKey)) byGuest.set(b.guestKey, []);
            byGuest.get(b.guestKey).push(b);
        });
        const guests = [...byGuest.values()];
        return {
            entries,
            guests,
            first: entries[0],
            people: guests.reduce((sum, list) => sum + (Number(list[0].groupSize) || 1), 0),
            start: Math.min(...entries.map(b => system.timeToMinutes(b.time))),
            end: Math.max(...entries.map(b => system.timeToMinutes(b.time) + Number(b.duration))),
            total: entries.reduce((sum, b) => sum + b.price * (b.groupSize || 1), 0)
        };
    });
}

// Bookings that overlap share the day's width, side by side
function layoutDay(events) {
    let group = [];
    let laneEnds = [];
    let groupEnd = 0;
    const closeGroup = () => group.forEach(event => { event.lanes = laneEnds.length; });

    events.sort((a, b) => a.start - b.start).forEach(event => {
        if (event.start >= groupEnd) {
            closeGroup();
            group = [];
            laneEnds = [];
        }
        let lane = laneEnds.findIndex(end => end <= event.start);
        if (lane === -1) lane = laneEnds.length;
        laneEnds[lane] = event.end;
        groupEnd = Math.max(groupEnd, event.end);
        event.lane = lane;
        group.push(event);
    });
    closeGroup();
    return events;
}

function renderCalendar(container, days) {
    const keys = days.map(toDateKey);
    // Keep the scroll position when the same week is redrawn
    const previous = container.querySelector('.calendar-scroll');
    const scrolled = container.dataset.week === keys[0] && previous?.scrollLeft ? previous.scrollLeft : undefined;
    const reservations = toReservations(system.staffBookings().filter(b => keys.includes(b.date)));
    const blocks = system.staffBlocks().filter(b => keys.includes(b.date)).map(b =>
        ({ item: b, start: system.timeToMinutes(b.startTime), end: system.timeToMinutes(b.endTime) }));

    // Opening hours, stretched if anything falls outside them
    const all = [...reservations, ...blocks];
    const firstHour = Math.min(8, ...all.map(e => Math.floor(e.start / 60)));
    const lastHour = Math.max(20, ...all.map(e => Math.ceil(e.end / 60)));
    const y = minutes => (minutes - firstHour * 60) * HOUR_HEIGHT / 60;
    const element = (className, text) => {
        const node = document.createElement('div');
        node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    };
    const place = (node, start, end) => {
        node.style.top = `${y(start)}px`;
        node.style.height = `${Math.max(y(end) - y(start), 22)}px`;
        return node;
    };

    const calendar = element('calendar');
    const times = element('calendar-times');
    times.style.height = `${y(lastHour * 60)}px`;
    for (let minutes = firstHour * 60; minutes <= lastHour * 60; minutes += 15) {
        const label = element('calendar-time' + (minutes % 60 ? ' quarter' : ''), toClock(minutes));
        label.style.top = `${y(minutes)}px`;
        times.appendChild(label);
    }
    calendar.append(element('calendar-corner'));

    const now = new Date();
    const columns = days.map((day, i) => {
        const today = keys[i] === toDateKey(now);
        const head = element('calendar-head' + (today ? ' today' : ''),
            day.toLocaleDateString('en-ZA', { weekday: 'short' }) + ' ');
        const number = document.createElement('span');
        number.textContent = day.getDate();
        head.appendChild(number);
        calendar.appendChild(head);

        const column = element('calendar-day' + (day.getDay() % 6 === 0 ? ' weekend' : ''));
        column.dataset.date = keys[i];
        column.style.height = `${y(lastHour * 60)}px`;
        column.style.backgroundSize = `100% ${HOUR_HEIGHT}px, 100% ${HOUR_HEIGHT / 4}px`;
        enableBlocking(column, firstHour * 60, lastHour * 60);

        const closing = system.timeToMinutes(Availability.openingHours(keys[i]).end);
        if (closing < lastHour * 60) column.appendChild(place(element('calendar-closed', 'Closed'), closing, lastHour * 60));

        blocks.filter(e => e.item.date === keys[i]).forEach(({ item, start, end }) => {
            const block = place(document.createElement('button'), start, end);
            block.type = 'button';
            block.className = 'calendar-block';
            block.textContent = item.reason || 'Blocked';
            block.title = `${item.startTime} – ${item.endTime} ${block.textContent}\nClick to unblock`;
            block.addEventListener('click', () => {
                if (confirm(`Unblock ${item.startTime} – ${item.endTime} on ${item.date}?`)) removeBlockedSlot(item.id);
            });
            column.appendChild(block);
        });

        layoutDay(reservations.filter(r => r.first.date === keys[i])).forEach(reservation => {
            const { start, end, lane, lanes, first, people } = reservation;
            const event = place(document.createElement('button'), start, end);
            event.type = 'button';
            event.className = 'calendar-event';
            event.style.left = `${lane * 100 / lanes}%`;
            event.style.width = `${100 / lanes}%`;
            const name = document.createElement('strong');
            name.textContent = `${toClock(start)} ${first.customerName}`;
            const count = document.createElement('em');
            count.textContent = `${people} ${people === 1 ? 'person' : 'people'}`;
            const treatments = unique(reservation.entries.map(b => b.treatmentName)).map(treatment => {
                const line = document.createElement('span');
                line.textContent = treatment;
                return line;
            });
            event.title = [`${toClock(start)} – ${toClock(end)} ${first.customerName}`, count.textContent,
                ...treatments.map(line => line.textContent)].join('\n');
            event.append(name, count, ...treatments);
            event.addEventListener('click', () => showBookingDetails(reservation));
            column.appendChild(event);
        });

        const minutes = now.getHours() * 60 + now.getMinutes();
        if (today && minutes >= firstHour * 60 && minutes <= lastHour * 60) {
            const line = element('calendar-now');
            line.style.top = `${y(minutes)}px`;
            column.appendChild(line);
        }
        return column;
    });
    calendar.append(times, ...columns);

    const scroll = element('calendar-scroll');
    scroll.appendChild(calendar);
    const summary = element('calendar-summary',
        (reservations.length ? 'Click a booking to see its details. ' : 'No bookings this week. ') +
        'Click a free time (or drag over several) to block it; click a blocked time to unblock it.');
    container.replaceChildren(summary, scroll);

    // Narrow screens can't fit the whole week, so start at today
    const todayColumn = scroll.querySelector('.calendar-head.today');
    if (scrolled !== undefined) {
        scroll.scrollLeft = scrolled;
    } else if (todayColumn) {
        scroll.scrollLeft = todayColumn.getBoundingClientRect().left - times.getBoundingClientRect().right;
    }
    container.dataset.week = keys[0];
}

function showBookingDetails(reservation) {
    const { guests, people, first } = reservation;
    const date = new Date(`${first.date}T00:00:00`)
        .toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const row = (label, value) => `<p class="confirmation-detail"><strong>${label}:</strong> ${value}</p>`;
    const guestSections = guests.map((treatments, i) => {
        const guest = treatments[0];
        const count = guest.groupSize > 1 ? ` (${escapeHtml(guest.groupSize)} guests)` : '';
        const list = treatments.map(b => `${escapeHtml(b.time)} – ${toClock(system.timeToMinutes(b.time) + Number(b.duration))} ` +
            `${escapeHtml(b.treatmentName)} · R${(b.price * (b.groupSize || 1)).toFixed(2)}`).join('<br>');
        return `<p class="confirmation-detail"><strong>${guests.length > 1 ? `Person ${i + 1}: ` : ''}${escapeHtml(guest.customerName)}${count}</strong><br>
            📱 <a href="tel:${escapeHtml(guest.phone)}">${escapeHtml(guest.phone)}</a><br>
            ✉️ <a href="mailto:${escapeHtml(guest.email)}">${escapeHtml(guest.email)}</a>${formatAdditionalCustomerDetails(guest)}<br>
            ${list}</p>`;
    });
    // Each entry carries the same request plus its own automatic [..] tag
    const notes = unique(reservation.entries.map(b =>
        (b.notes || '').replace(/\s*\[(Couples treatment with [^\]]*|Treatment \d+ of \d+)\]/g, '').trim()));
    const therapists = unique(reservation.entries.map(b => b.therapist));

    document.getElementById('booking-details').innerHTML = [
        row('When', `${escapeHtml(date)}<br>${toClock(reservation.start)} – ${toClock(reservation.end)}`),
        row('People', people),
        ...guestSections,
        notes.length ? row('Notes', escapeHtml(notes.join('; '))) : '',
        row('Therapist', escapeHtml(therapists.join(', ') || 'N/A')),
        row('Total', `R${reservation.total.toFixed(2)}`)
    ].join('');
    document.getElementById('booking-cancel').onclick = async () => {
        if (await deleteBookingConfirm(reservation.entries.map(b => Number(b.id)))) closeBookingDetails();
    };
    document.getElementById('booking-modal').classList.add('show');
}

function closeBookingDetails() {
    document.getElementById('booking-modal').classList.remove('show');
}

document.getElementById('booking-modal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeBookingDetails();
});
document.getElementById('block-modal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeBlockDialog();
});
document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    closeBookingDetails();
    closeBlockDialog();
});

async function deleteBookingConfirm(ids) {
    if (confirm('Cancel this whole booking, including all its people and treatments?')) {
        try {
            if (system.staffData) {
                for (const id of ids) {
                    await staffFetch(`/api/admin/bookings/${id}`, { method: 'DELETE' });
                }
                await refreshStaffData();
            }
        } catch (error) {
            alert(error.message);
            return;
        }
        ids.forEach(id => system.deleteBooking(id));
        loadAdminBookings();
        loadBookings();
        loadTimeSlots();
        return true;
    }
}

function exportToJSON() {
    const data = {
        treatments: system.treatments,
        bookings: system.staffBookings(),
        blockedSlots: system.staffBlocks(),
        exported: new Date().toISOString()
    };

    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `spa-bookings-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
}

function importFromJSON(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = JSON.parse(e.target.result);
            if (data.treatments) system.treatments = data.treatments;
            if (data.bookings) system.bookings = data.bookings;
            if (data.blockedSlots) system.blockedSlots = data.blockedSlots;

            system.saveData('treatments', system.treatments);
            system.saveData('bookings', system.bookings);
            system.saveData('blockedSlots', system.blockedSlots);

            alert('✅ Data imported successfully!');
            location.reload();
        } catch (error) {
            alert('❌ Invalid file format');
        }
    };
    reader.readAsText(file);
}

function clearAllData() {
    system.treatments = [];
    system.bookings = [];
    system.blockedSlots = [];
    system.saveData('treatments', []);
    system.saveData('bookings', []);
    system.saveData('blockedSlots', []);
    alert('✅ All data cleared!');
    location.reload();
}

// ===== THERAPIST PAGE =====
function loadTherapistSelector() {
    const selector = document.getElementById('therapist-selector');
    const therapists = [...new Set(system.treatments.map(t => t.therapist).filter(t => t))];

    selector.innerHTML = '<option value="">Choose a therapist...</option>';
    therapists.forEach(therapist => {
        const option = document.createElement('option');
        option.value = therapist;
        option.textContent = therapist;
        selector.appendChild(option);
    });
}

async function loadTherapistData() {
    const selector = document.getElementById('therapist-selector');
    const therapist = selector.value;

    if (!therapist) {
        document.getElementById('therapist-schedule').style.display = 'none';
        return;
    }

    try {
        await refreshStaffData();
    } catch (error) {
        alert(error.message);
        return;
    }
    document.getElementById('therapist-schedule').style.display = 'block';
    document.getElementById('therapist-date').valueAsDate = new Date();
    loadTherapistBookings();
    loadTherapistEarnings();
}

function loadTherapistBookings() {
    const selector = document.getElementById('therapist-selector');
    const therapist = selector.value;
    const dateInput = document.getElementById('therapist-date').value;
    
    if (!dateInput) return;

    const bookings = system.getTherapistBookings(therapist, dateInput);
    const container = document.getElementById('therapist-bookings');

    if (bookings.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No bookings for this date</p></div>';
        return;
    }

    container.innerHTML = '';
    bookings.forEach(booking => {
        const item = document.createElement('div');
        item.className = 'therapist-booking-item';
        item.innerHTML = `
            <div class="booking-title">${booking.treatmentName}</div>
            <div class="booking-detail"><span>🕐 ${booking.time}</span> <span>⏱️ ${booking.duration} mins</span></div>
            <div class="booking-detail"><span>👤 ${booking.customerName} (${booking.groupSize || 1} ${booking.groupSize > 1 ? 'guests' : 'guest'})</span> <span>💰 R${(booking.price * (booking.groupSize || 1)).toFixed(2)}</span></div>
            <div class="booking-detail"><span>📱 ${booking.phone}</span> <span>✉️ ${booking.email}</span>${formatAdditionalCustomerDetails(booking)}</div>
        `;
        container.appendChild(item);
    });
}

function loadTherapistEarnings() {
    const selector = document.getElementById('therapist-selector');
    const therapist = selector.value;

    const earnings = system.getTherapistMonthlyEarnings(therapist);

    document.getElementById('total-bookings').textContent = earnings.bookings;
    document.getElementById('commission-rate').textContent = earnings.commission + '%';
    document.getElementById('total-revenue').textContent = 'R' + earnings.totalRevenue.toFixed(2);
    document.getElementById('therapist-earnings').textContent = 'R' + earnings.earnings.toFixed(2);
}

function previousDay() {
    const dateInput = document.getElementById('therapist-date');
    const date = new Date(dateInput.value);
    date.setDate(date.getDate() - 1);
    dateInput.valueAsDate = date;
    loadTherapistBookings();
}

function nextDay() {
    const dateInput = document.getElementById('therapist-date');
    const date = new Date(dateInput.value);
    date.setDate(date.getDate() + 1);
    dateInput.valueAsDate = date;
    loadTherapistBookings();
}

// Initialize
console.log('⏱️  App.js loading - executing immediate initialization');

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    // DOM is already loaded
    initializeApp();
}

function initializeApp() {
    console.log('⏱️  INITIALIZATION STARTING');
    initializeDefaultTreatments();
    console.log('✅ Initializing people selectors...');
    initializePeopleSelectors();
    console.log('✅ Initializing booking form...');
    initializeBookingForm();
    console.log('✅ All event listeners initialized');
    
    // Also set up window.load as extra backup for loading data
    window.addEventListener('load', () => {
        console.log('⏱️  Window load event fired (backup)');
        loadTreatments();
        loadBookings();
        loadAdminTreatments();
        loadBlockedSlots();
        loadAdminBookings();
    });
}
// Built: 1798004235
