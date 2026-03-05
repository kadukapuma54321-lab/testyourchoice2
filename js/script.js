// Dataset for recommendations
const giftDataset = [
    { age: "19-25", gender: "Male", country: "India", region: "North", preference: "Tech", price: "1000-3000", buy: "Online", occasion: "Birthday", recommendation: "Bluetooth Speaker", reason: "Popular among young males who prefer tech gadgets in mid-range price." },
    { age: "19-25", gender: "Female", country: "India", region: "South", preference: "Personalized", price: "1000-3000", buy: "Online", occasion: "Birthday", recommendation: "Customized Photo Album", reason: "Personalized gifts are trending among young females." },
    { age: "26-40", gender: "Male", country: "India", region: "West", preference: "Luxury", price: "Above 5000", buy: "In-store", occasion: "Anniversary", recommendation: "Premium Watch", reason: "Luxury watches are preferred by working professionals." },
    { age: "26-40", gender: "Female", country: "India", region: "East", preference: "Handmade", price: "3000-5000", buy: "Online", occasion: "Festival", recommendation: "Handcrafted Jewelry", reason: "Handmade items show thoughtfulness for special occasions." },
    { age: "8-18", gender: "Male", country: "India", region: "Central", preference: "Tech", price: "Under 1000", buy: "Online", occasion: "Birthday", recommendation: "Gaming Mouse", reason: "Budget-friendly tech popular among teenagers." },
    { age: "8-18", gender: "Female", country: "India", region: "North", preference: "Budget", price: "Under 1000", buy: "In-store", occasion: "Birthday", recommendation: "Art Supplies Kit", reason: "Creative gifts preferred by young girls." },
    { age: "40+", gender: "Male", country: "India", region: "South", preference: "Traditional", price: "3000-5000", buy: "In-store", occasion: "Wedding", recommendation: "Silver Utensils", reason: "Traditional gifts preferred by older generation." },
    { age: "40+", gender: "Female", country: "India", region: "West", preference: "Handmade", price: "1000-3000", buy: "Online", occasion: "Festival", recommendation: "Organic Spa Kit", reason: "Self-care items popular among this demographic." },
    { age: "19-25", gender: "Other", country: "USA", region: "North", preference: "Tech", price: "3000-5000", buy: "Online", occasion: "Birthday", recommendation: "Wireless Earbuds", reason: "Tech accessories are universally appealing." },
    { age: "26-40", gender: "Male", country: "USA", region: "South", preference: "Personalized", price: "1000-3000", buy: "Online", occasion: "Anniversary", recommendation: "Engraved Wallet", reason: "Personalized accessories for daily use." }
];

const clothesDataset = [
    { age: "19-25", gender: "Male", style: "Casual", price: "Moderate", factor: "Comfort", platform: "Online", recommendation: "Streetwear Hoodies", reason: "Comfortable and trendy for daily wear." },
    { age: "19-25", gender: "Female", style: "Streetwear", price: "Very Important", factor: "Design", platform: "Online", recommendation: "Vintage Denim Jackets", reason: "Affordable fashion with unique designs." },
    { age: "26-40", gender: "Male", style: "Formal", price: "Not Important", factor: "Quality", platform: "Mall", recommendation: "Tailored Suits", reason: "Quality formal wear for professionals." },
    { age: "26-40", gender: "Female", style: "Traditional", price: "Moderate", factor: "Fabric", platform: "Local", recommendation: "Handloom Sarees", reason: "Supporting local artisans with quality fabric." },
    { age: "8-18", gender: "Male", style: "Sportswear", price: "Very Important", factor: "Brand", platform: "Online", recommendation: "Athletic Shorts", reason: "Brand-conscious teens prefer sportswear." },
    { age: "8-18", gender: "Female", style: "Casual", price: "Moderate", factor: "Design", platform: "Mall", recommendation: "Graphic Tees", reason: "Expressive designs popular among teens." }
];

const foodDataset = [
    { age: "19-25", taste: "Spicy", habit: "Daily", factor: "Taste", interest: "Yes", recommendation: "Gourmet Noodles", reason: "Spicy, convenient daily meals for young adults." },
    { age: "26-40", taste: "Healthy", habit: "Daily", factor: "Health", interest: "Maybe", recommendation: "Organic Salad Bowls", reason: "Health-conscious working professionals." },
    { age: "8-18", taste: "Sweet", habit: "Weekly", factor: "Brand", interest: "Yes", recommendation: "Premium Ice Cream", reason: "Brand loyalty high among younger consumers." },
    { age: "40+", taste: "Savory", habit: "Rarely", factor: "Price", interest: "No", recommendation: "Traditional Snacks", reason: "Familiar flavors at reasonable prices." }
];

const servicesDataset = [
    { age: "19-25", service: "Gym", factor: "Price", booking: "App", satisfaction: "Very Important", recommendation: "Budget Fitness Apps", reason: "Cost-effective fitness solutions for students." },
    { age: "26-40", service: "Online Courses", factor: "Quality", booking: "Website", satisfaction: "Very Important", recommendation: "Professional Certification Programs", reason: "Career advancement focus." },
    { age: "40+", service: "Beauty", factor: "Reviews", booking: "Call", satisfaction: "Somewhat", recommendation: "Premium Salon Services", reason: "Trust-based service selection." }
];

// Utility Functions
function saveToLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getFromLocalStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

function findBestMatch(dataset, userPrefs) {
    let bestMatch = null;
    let maxScore = 0;

    dataset.forEach(item => {
        let score = 0;
        let totalFields = 0;

        for (let key in userPrefs) {
            if (item[key] && userPrefs[key]) {
                totalFields++;
                if (item[key].toLowerCase() === userPrefs[key].toLowerCase()) {
                    score++;
                }
            }
        }

        const matchPercentage = totalFields > 0 ? (score / totalFields) : 0;
        
        if (matchPercentage > maxScore) {
            maxScore = matchPercentage;
            bestMatch = item;
        }
    });

    return bestMatch || dataset[0]; // Return first item if no match found
}

// Form Handlers
document.addEventListener('DOMContentLoaded', function() {
    // User Form Handler
    const userForm = document.getElementById('userForm');
    if (userForm) {
        userForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                age: document.querySelector('input[name="age"]:checked')?.value,
                gender: document.querySelector('input[name="gender"]:checked')?.value,
                country: document.getElementById('country')?.value,
                region: document.getElementById('region')?.value,
                category: document.querySelector('input[name="category"]:checked')?.value
            };

            saveToLocalStorage('userProfile', formData);
            
            // Redirect based on category
            const categoryMap = {
                'gift': 'gift.html',
                'clothes': 'clothes.html',
                'food': 'food.html',
                'services': 'services.html'
            };

            if (formData.category && categoryMap[formData.category]) {
                window.location.href = categoryMap[formData.category];
            }
        });
    }

    // Gift Form Handler
    const giftForm = document.getElementById('giftForm');
    if (giftForm) {
        giftForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const preferences = {
                preference: document.querySelector('input[name="preference"]:checked')?.value,
                price: document.querySelector('input[name="price"]:checked')?.value,
                buy: document.querySelector('input[name="buy"]:checked')?.value,
                occasion: document.querySelector('input[name="occasion"]:checked')?.value
            };

            saveToLocalStorage('giftPreferences', preferences);
            window.location.href = 'result.html';
        });
    }

    // Clothes Form Handler
    const clothesForm = document.getElementById('clothesForm');
    if (clothesForm) {
        clothesForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const preferences = {
                style: document.querySelector('input[name="style"]:checked')?.value,
                price: document.querySelector('input[name="price"]:checked')?.value,
                factor: document.querySelector('input[name="factor"]:checked')?.value,
                platform: document.querySelector('input[name="platform"]:checked')?.value
            };

            saveToLocalStorage('clothesPreferences', preferences);
            window.location.href = 'result.html';
        });
    }

    // Food Form Handler
    const foodForm = document.getElementById('foodForm');
    if (foodForm) {
        foodForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const preferences = {
                taste: document.querySelector('input[name="taste"]:checked')?.value,
                habit: document.querySelector('input[name="habit"]:checked')?.value,
                factor: document.querySelector('input[name="factor"]:checked')?.value,
                interest: document.querySelector('input[name="interest"]:checked')?.value
            };

            saveToLocalStorage('foodPreferences', preferences);
            window.location.href = 'result.html';
        });
    }

    // Services Form Handler
    const servicesForm = document.getElementById('servicesForm');
    if (servicesForm) {
        servicesForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const preferences = {
                service: document.querySelector('input[name="service"]:checked')?.value,
                factor: document.querySelector('input[name="factor"]:checked')?.value,
                booking: document.querySelector('input[name="booking"]:checked')?.value,
                satisfaction: document.querySelector('input[name="satisfaction"]:checked')?.value
            };

            saveToLocalStorage('servicesPreferences', preferences);
            window.location.href = 'result.html';
        });
    }

    // Result Page Logic
    if (window.location.pathname.includes('result.html')) {
        displayResults();
    }

    // Entrepreneur Product Test Form
    const productTestForm = document.getElementById('productTestForm');
    if (productTestForm) {
        productTestForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const testData = {
                age: document.getElementById('targetAge')?.value,
                gender: document.getElementById('targetGender')?.value,
                country: document.getElementById('targetCountry')?.value,
                category: document.getElementById('productCategory')?.value,
                price: document.getElementById('productPrice')?.value
            };

            saveToLocalStorage('productTest', testData);
            window.location.href = 'entrepreneur-result.html?type=product';
        });
    }

    // Market Research Form
    const marketResearchForm = document.getElementById('marketResearchForm');
    if (marketResearchForm) {
        marketResearchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const researchData = {
                age: document.getElementById('researchAge')?.value,
                gender: document.getElementById('researchGender')?.value,
                category: document.getElementById('researchCategory')?.value
            };

            saveToLocalStorage('marketResearch', researchData);
            window.location.href = 'entrepreneur-result.html?type=research';
        });
    }

    // Entrepreneur Result Page Logic
    if (window.location.pathname.includes('entrepreneur-result.html')) {
        displayEntrepreneurResults();
    }
});

function displayResults() {
    const userProfile = getFromLocalStorage('userProfile');
    const giftPrefs = getFromLocalStorage('giftPreferences');
    const clothesPrefs = getFromLocalStorage('clothesPreferences');
    const foodPrefs = getFromLocalStorage('foodPreferences');
    const servicesPrefs = getFromLocalStorage('servicesPreferences');

    // Display User Summary
    const summaryGrid = document.getElementById('userSummary');
    if (summaryGrid && userProfile) {
        summaryGrid.innerHTML = `
            <div class="summary-item">
                <div class="label">Age Group</div>
                <div class="value">${userProfile.age}</div>
            </div>
            <div class="summary-item">
                <div class="label">Gender</div>
                <div class="value">${userProfile.gender}</div>
            </div>
            <div class="summary-item">
                <div class="label">Country</div>
                <div class="value">${userProfile.country}</div>
            </div>
            <div class="summary-item">
                <div class="label">Region</div>
                <div class="value">${userProfile.region}</div>
            </div>
        `;
    }

    // Determine which category was selected and show recommendation
    let recommendation = null;
    let icon = '';
    let category = '';

    if (giftPrefs) {
        const searchPrefs = { ...userProfile, ...giftPrefs };
        recommendation = findBestMatch(giftDataset, searchPrefs);
        icon = '🎁';
        category = 'Gift';
    } else if (clothesPrefs) {
        const searchPrefs = { ...userProfile, ...clothesPrefs };
        recommendation = findBestMatch(clothesDataset, searchPrefs);
        icon = '👕';
        category = 'Clothing';
    } else if (foodPrefs) {
        const searchPrefs = { ...userProfile, ...foodPrefs };
        recommendation = findBestMatch(foodDataset, searchPrefs);
        icon = '🍔';
        category = 'Food';
    } else if (servicesPrefs) {
        const searchPrefs = { ...userProfile, ...servicesPrefs };
        recommendation = findBestMatch(servicesDataset, searchPrefs);
        icon = '🧑‍🔧';
        category = 'Service';
    }

    if (recommendation) {
        document.getElementById('recIcon').textContent = icon;
        document.getElementById('recTitle').textContent = recommendation.recommendation;
        document.getElementById('recDescription').textContent = recommendation.reason;
        
        const detailsDiv = document.getElementById('recDetails');
        if (detailsDiv) {
            detailsDiv.innerHTML = `
                <strong>Why this ${category} recommendation?</strong><br>
                Based on your profile (${userProfile.age}, ${userProfile.gender}) and preferences, 
                this matches what similar users typically choose. This ${category.toLowerCase()} option 
                aligns with current trends in the ${userProfile.country} market.
            `;
        }
    }
}

function displayEntrepreneurResults() {
    const urlParams = new URLSearchParams(window.location.search);
    const type = urlParams.get('type');
    const analysisContent = document.getElementById('analysisContent');
    const insightsContent = document.getElementById('insightsContent');

    if (type === 'product') {
        const testData = getFromLocalStorage('productTest');
        if (testData && analysisContent) {
            // Calculate market interest based on dataset matching
            const relevantData = giftDataset.filter(item => 
                item.age === testData.age && 
                item.gender === testData.gender &&
                item.country === testData.country
            );

            const interest = relevantData.length > 0 ? 
                Math.min(95, 60 + (relevantData.length * 5)) : 45;

            analysisContent.innerHTML = `
                <div class="analysis-item">
                    <h4>Target Demographic Match</h4>
                    <p>Age: ${testData.age} | Gender: ${testData.gender} | Country: ${testData.country}</p>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${interest}%"></div>
                    </div>
                    <small>${interest}% market alignment</small>
                </div>
                <div class="analysis-item">
                    <h4>Category Analysis</h4>
                    <p>Product Category: ${testData.category}</p>
                    <p>Price Range: ${testData.price}</p>
                </div>
                <div class="analysis-item">
                    <h4>Buying Behavior Trend</h4>
                    <p>Target audience prefers: ${testData.price.includes('Under') || testData.price.includes('1000-3000') ? 'Budget-friendly options with online purchasing' : 'Premium quality with in-store experience'}</p>
                </div>
            `;

            if (insightsContent) {
                insightsContent.innerHTML = `
                    <ul style="list-style: none; padding: 0;">
                        <li style="margin-bottom: 15px; padding-left: 20px; position: relative;">
                            <span style="position: absolute; left: 0;">💡</span>
                            Focus on ${testData.price.includes('Under') ? 'value proposition' : 'premium branding'} in your marketing
                        </li>
                        <li style="margin-bottom: 15px; padding-left: 20px; position: relative;">
                            <span style="position: absolute; left: 0;">📱</span>
                            ${testData.age === '19-25' || testData.age === '26-40' ? 'Strong social media presence recommended' : 'Consider traditional marketing channels'}
                        </li>
                        <li style="padding-left: 20px; position: relative;">
                            <span style="position: absolute; left: 0;">🎯</span>
                            Optimize for ${testData.gender === 'Female' ? 'visual appeal and packaging' : 'functionality and specifications'}
                        </li>
                    </ul>
                `;
            }
        }
    } else if (type === 'research') {
        const researchData = getFromLocalStorage('marketResearch');
        if (researchData && analysisContent) {
            // Analyze top preferences
            let dataset;
            switch(researchData.category) {
                case 'Gift': dataset = giftDataset; break;
                case 'Clothes': dataset = clothesDataset; break;
                case 'Food': dataset = foodDataset; break;
                case 'Services': dataset = servicesDataset; break;
                default: dataset = giftDataset;
            }

            const filtered = dataset.filter(item => 
                item.age === researchData.age && 
                item.gender === researchData.gender
            );

            const preferences = {};
            filtered.forEach(item => {
                const pref = item.preference || item.style || item.taste || item.service;
                if (pref) preferences[pref] = (preferences[pref] || 0) + 1;
            });

            const topPrefs = Object.entries(preferences)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3);

            analysisContent.innerHTML = `
                <div class="analysis-item">
                    <h4>Target Audience</h4>
                    <p>Age Group: ${researchData.age} | Gender: ${researchData.gender}</p>
                    <p>Category: ${researchData.category}</p>
                </div>
                <div class="analysis-item">
                    <h4>Top 3 Preferences</h4>
                    ${topPrefs.length > 0 ? topPrefs.map((pref, idx) => `
                        <div style="margin: 10px 0;">
                            <strong>#${idx + 1} ${pref[0]}</strong>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${Math.min(100, pref[1] * 20)}%"></div>
                            </div>
                        </div>
                    `).join('') : '<p>No specific data available for this segment. Consider broader market research.</p>'}
                </div>
            `;

            if (insightsContent) {
                insightsContent.innerHTML = `
                    <div style="background: rgba(255,255,255,0.05); padding: 20px; border-radius: 12px; margin-bottom: 15px;">
                        <h4 style="color: var(--primary); margin-bottom: 10px;">Product Development Tips</h4>
                        <p>Based on ${researchData.age} age group analysis:</p>
                        <ul style="margin-top: 10px; padding-left: 20px;">
                            ${researchData.age === '19-25' ? `
                                <li>Focus on affordability and trendiness</li>
                                <li>Ensure mobile-friendly purchasing</li>
                                <li>Leverage influencer marketing</li>
                            ` : researchData.age === '26-40' ? `
                                <li>Emphasize quality and durability</li>
                                <li>Offer convenience features</li>
                                <li>Provide detailed product information</li>
                            ` : `
                                <li>Prioritize simplicity and reliability</li>
                                <li>Offer excellent customer support</li>
                                <li>Consider traditional values in design</li>
                            `}
                        </ul>
                    </div>
                    <div style="background: rgba(255,255,255,0.05); padding: 20px; border-radius: 12px;">
                        <h4 style="color: var(--secondary); margin-bottom: 10px;">Market Entry Strategy</h4>
                        <p>Recommended approach for ${researchData.category} market:</p>
                        <p style="margin-top: 10px; opacity: 0.9;">
                            Start with a pilot launch targeting ${researchData.gender.toLowerCase()} consumers 
                            in the ${researchData.age} bracket. Monitor feedback closely and iterate 
                            based on initial response rates.
                        </p>
                    </div>
                `;
            }
        }
    }
}

// Clear localStorage on index page load
if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
    localStorage.clear();
}