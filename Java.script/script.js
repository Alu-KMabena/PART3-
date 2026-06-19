document.addEventListener("DOMContentLoaded", function () {

    console.log("LifeStart website loaded successfully!");

    // ==============================
    // 1. DATE AND TIME FUNCTIONALITY
    // ==============================

    function updateDateTime() {
        const now = new Date();
        const options = {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        };
        const dateElement = document.getElementById("datetime");
        if (dateElement) {
            dateElement.textContent = now.toLocaleDateString("en-US", options);
        }
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);

    // ==============================
    // 2. SEARCH FUNCTIONALITY
    // ==============================

    const searchInput = document.getElementById("searchInput");

    if (searchInput) {
        searchInput.addEventListener("keyup", function () {
            let filter = searchInput.value.toLowerCase();
            let sections = document.querySelectorAll("section");
            sections.forEach(section => {
                let text = section.textContent.toLowerCase();
                if (text.includes(filter)) {
                    section.style.display = "block";
                } else {
                    section.style.display = "none";
                }
            });
        });
    }

    // ==============================
    // 3. ACCORDION FUNCTIONALITY
    // ==============================

    const accordions = document.querySelectorAll(".accordion");

    accordions.forEach(button => {
        button.addEventListener("click", function () {
            // Toggle active class
            this.classList.toggle("active");

            // Get the panel
            const panel = this.nextElementSibling;

            // Toggle panel display
            if (panel.style.display === "block") {
                panel.style.display = "none";
                this.setAttribute("aria-expanded", "false");
            } else {
                panel.style.display = "block";
                this.setAttribute("aria-expanded", "true");
            }

            // Close other panels (optional - uncomment if you want only one open at a time)
            /*
            const allAccordions = document.querySelectorAll(".accordion");
            allAccordions.forEach(otherButton => {
                if (otherButton !== this) {
                    otherButton.classList.remove("active");
                    const otherPanel = otherButton.nextElementSibling;
                    if (otherPanel) {
                        otherPanel.style.display = "none";
                        otherButton.setAttribute("aria-expanded", "false");
                    }
                }
            });
            */
        });
    });

    // ==============================
    // 4. GALLERY LIGHTBOX FUNCTIONALITY
    // ==============================

    const galleryImages = document.querySelectorAll(".gallery-image");
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeLightbox = document.getElementById("closeLightbox");
    const lightboxCaption = document.getElementById("lightboxCaption");

    if (galleryImages.length > 0) {
        galleryImages.forEach(image => {
            image.addEventListener("click", function () {
                lightbox.style.display = "flex";
                lightboxImage.src = this.src;
                lightboxImage.alt = this.alt;
                
                // Update caption if exists
                if (lightboxCaption) {
                    lightboxCaption.textContent = this.alt;
                }
                
                // Prevent body scroll when lightbox is open
                document.body.style.overflow = "hidden";
            });
        });
    }

    if (closeLightbox) {
        closeLightbox.addEventListener("click", function () {
            lightbox.style.display = "none";
            document.body.style.overflow = "auto";
        });
    }

    if (lightbox) {
        lightbox.addEventListener("click", function (event) {
            if (event.target === lightbox) {
                lightbox.style.display = "none";
                document.body.style.overflow = "auto";
            }
        });

        // Close lightbox with Escape key
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && lightbox.style.display === "flex") {
                lightbox.style.display = "none";
                document.body.style.overflow = "auto";
            }
        });
    }

    // ==============================
    // 5. CONTACT FORM VALIDATION
    // ==============================

    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {
        // Character counter for message
        const messageField = document.getElementById("message");
        const charCount = document.getElementById("charCount");

        if (messageField && charCount) {
            messageField.addEventListener("input", function () {
                const maxLength = 500;
                const currentLength = this.value.length;
                charCount.textContent = currentLength + " / " + maxLength + " characters";

                // Add warning classes
                if (currentLength > maxLength * 0.8) {
                    charCount.classList.add("warning");
                } else {
                    charCount.classList.remove("warning");
                }

                if (currentLength > maxLength) {
                    charCount.classList.add("danger");
                    this.value = this.value.substring(0, maxLength);
                    charCount.textContent = maxLength + " / " + maxLength + " characters (max reached)";
                } else {
                    charCount.classList.remove("danger");
                }
            });
        }

        // Real-time validation on input
        const formFields = contactForm.querySelectorAll("input, textarea");
        formFields.forEach(field => {
            field.addEventListener("blur", function () {
                validateField(this);
            });
            field.addEventListener("input", function () {
                // Clear error on input
                const errorEl = document.getElementById(this.id + "Error");
                if (errorEl) {
                    errorEl.textContent = "";
                }
                this.classList.remove("error", "success");
            });
        });

        function validateField(field) {
            const errorEl = document.getElementById(field.id + "Error");
            if (!errorEl) return;

            let isValid = true;
            let errorMsg = "";

            switch (field.id) {
                case "fullname":
                    if (field.value.trim().length < 2) {
                        isValid = false;
                        errorMsg = "Full name is required (minimum 2 characters).";
                    }
                    break;
                case "email":
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailPattern.test(field.value.trim())) {
                        isValid = false;
                        errorMsg = "Please enter a valid email address.";
                    }
                    break;
                case "phone":
                    if (field.value.trim() !== "") {
                        const phonePattern = /^(0[0-9]{9}|(\+27)[0-9]{9})$/;
                        if (!phonePattern.test(field.value.trim())) {
                            isValid = false;
                            errorMsg = "Please enter a valid South African phone number (e.g., 0821234567).";
                        }
                    }
                    break;
                case "message":
                    if (field.value.trim().length < 10) {
                        isValid = false;
                        errorMsg = "Your message must be at least 10 characters long.";
                    }
                    break;
            }

            if (!isValid && field.value.trim() !== "") {
                field.classList.add("error");
                field.classList.remove("success");
                errorEl.textContent = errorMsg;
            } else if (field.value.trim() !== "") {
                field.classList.remove("error");
                field.classList.add("success");
                errorEl.textContent = "";
            }
        }

        // Form submission
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            let isValid = true;
            let errorMessages = [];

            // Clear previous errors
            document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
            document.querySelectorAll('.form-group input, .form-group textarea').forEach(el => {
                el.classList.remove('error', 'success');
            });
            const errorContainer = document.getElementById('formErrors');
            if (errorContainer) {
                errorContainer.classList.remove('show');
                errorContainer.innerHTML = '';
            }

            // Validate Full Name
            const fullname = document.getElementById("fullname").value.trim();
            if (fullname.length < 2) {
                isValid = false;
                errorMessages.push("Please enter your full name (minimum 2 characters).");
                document.getElementById('fullnameError').textContent = "Full name is required (min 2 characters)";
                document.getElementById('fullname').classList.add('error');
            } else {
                document.getElementById('fullname').classList.add('success');
            }

            // Validate Email
            const email = document.getElementById("email").value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                isValid = false;
                errorMessages.push("Please enter a valid email address.");
                document.getElementById('emailError').textContent = "Please enter a valid email address";
                document.getElementById('email').classList.add('error');
            } else {
                document.getElementById('email').classList.add('success');
            }

            // Validate Phone
            const phone = document.getElementById("phone").value.trim();
            if (phone !== '') {
                const phonePattern = /^(0[0-9]{9}|(\+27)[0-9]{9})$/;
                if (!phonePattern.test(phone)) {
                    isValid = false;
                    errorMessages.push("Please enter a valid South African phone number (e.g., 0821234567).");
                    document.getElementById('phoneError').textContent = "Invalid phone number format";
                    document.getElementById('phone').classList.add('error');
                } else {
                    document.getElementById('phone').classList.add('success');
                }
            }

            // Validate Message
            const message = document.getElementById("message").value.trim();
            if (message.length < 10) {
                isValid = false;
                errorMessages.push("Your message must be at least 10 characters long.");
                document.getElementById('messageError').textContent = "Message must be at least 10 characters";
                document.getElementById('message').classList.add('error');
            } else {
                document.getElementById('message').classList.add('success');
            }

            // Display errors if any
            if (!isValid) {
                if (errorContainer) {
                    errorContainer.classList.add('show');
                    let errorHTML = '<ul>';
                    errorMessages.forEach(msg => {
                        errorHTML += `<li>${msg}</li>`;
                    });
                    errorHTML += '</ul>';
                    errorContainer.innerHTML = errorHTML;
                    
                    // Scroll to errors
                    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            } else {
                // Prepare email content
                const messageType = document.getElementById("messageType").value;
                const emailBody = `Full Name: ${fullname}\nEmail: ${email}\nPhone: ${phone}\nMessage Type: ${messageType}\n\nMessage:\n${message}`;
                
                // Create mailto link
                const mailtoLink = `mailto:info@lifestart.co.za?subject=${encodeURIComponent(messageType)}&body=${encodeURIComponent(emailBody)}`;
                
                // Show success message
                const successDiv = document.getElementById("formSuccess");
                if (successDiv) {
                    successDiv.style.display = "block";
                    contactForm.reset();
                    document.querySelectorAll('.form-group input, .form-group textarea').forEach(el => {
                        el.classList.remove('success');
                    });
                    if (charCount) {
                        charCount.textContent = "0 / 500 characters";
                    }
                }
                
                // Open email client
                window.location.href = mailtoLink;
                
                // Scroll to success message
                setTimeout(() => {
                    if (successDiv) {
                        successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }, 300);
            }
        });
    }

    // ==============================
    // 6. ENQUIRY FORM VALIDATION
    // ==============================

    const enquiryForm = document.getElementById("enquiryForm");

    if (enquiryForm) {
        // Real-time validation on input
        const enquiryFields = enquiryForm.querySelectorAll("input, select");
        enquiryFields.forEach(field => {
            field.addEventListener("blur", function () {
                validateEnquiryField(this);
            });
            field.addEventListener("input", function () {
                const errorEl = document.getElementById(this.id + "Error");
                if (errorEl) {
                    errorEl.textContent = "";
                }
                this.classList.remove("error", "success");
            });
        });

        function validateEnquiryField(field) {
            const errorEl = document.getElementById(field.id + "Error");
            if (!errorEl) return;

            let isValid = true;
            let errorMsg = "";

            switch (field.id) {
                case "name":
                    if (field.value.trim().length < 2) {
                        isValid = false;
                        errorMsg = "Full name is required (minimum 2 characters).";
                    }
                    break;
                case "email":
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailPattern.test(field.value.trim())) {
                        isValid = false;
                        errorMsg = "Please enter a valid email address.";
                    }
                    break;
                case "phone":
                    if (field.value.trim() !== "") {
                        const phonePattern = /^(0[0-9]{9}|(\+27)[0-9]{9})$/;
                        if (!phonePattern.test(field.value.trim())) {
                            isValid = false;
                            errorMsg = "Please enter a valid South African phone number.";
                        }
                    }
                    break;
                case "service":
                    if (field.value === "") {
                        isValid = false;
                        errorMsg = "Please select a service.";
                    }
                    break;
                case "people":
                    const visits = parseInt(field.value);
                    if (isNaN(visits) || visits < 1 || visits > 20) {
                        isValid = false;
                        errorMsg = "Please enter a number between 1 and 20.";
                    }
                    break;
            }

            if (!isValid && field.value.trim() !== "") {
                field.classList.add("error");
                field.classList.remove("success");
                errorEl.textContent = errorMsg;
            } else if (field.value.trim() !== "") {
                field.classList.remove("error");
                field.classList.add("success");
                errorEl.textContent = "";
            }
        }

        // Form submission
        enquiryForm.addEventListener("submit", function (event) {
            event.preventDefault();

            let isValid = true;
            let errorMessages = [];

            // Clear previous errors
            document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
            document.querySelectorAll('.form-group input, .form-group select').forEach(el => {
                el.classList.remove('error', 'success');
            });
            const errorContainer = document.getElementById('formErrors');
            if (errorContainer) {
                errorContainer.classList.remove('show');
                errorContainer.innerHTML = '';
            }

            // Validate Name
            const name = document.getElementById("name").value.trim();
            if (name.length < 2) {
                isValid = false;
                errorMessages.push("Please enter your full name (minimum 2 characters).");
                document.getElementById('nameError').textContent = "Full name is required (min 2 characters)";
                document.getElementById('name').classList.add('error');
            } else {
                document.getElementById('name').classList.add('success');
            }

            // Validate Email
            const email = document.getElementById("email").value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                isValid = false;
                errorMessages.push("Please enter a valid email address.");
                document.getElementById('emailError').textContent = "Please enter a valid email address";
                document.getElementById('email').classList.add('error');
            } else {
                document.getElementById('email').classList.add('success');
            }

            // Validate Phone (optional)
            const phone = document.getElementById("phone").value.trim();
            if (phone !== '') {
                const phonePattern = /^(0[0-9]{9}|(\+27)[0-9]{9})$/;
                if (!phonePattern.test(phone)) {
                    isValid = false;
                    errorMessages.push("Please enter a valid South African phone number (e.g., 0821234567).");
                    document.getElementById('phoneError').textContent = "Invalid phone number format";
                    document.getElementById('phone').classList.add('error');
                } else {
                    document.getElementById('phone').classList.add('success');
                }
            }

            // Validate Service Selection
            const service = document.getElementById("service").value;
            if (service === "") {
                isValid = false;
                errorMessages.push("Please select a service.");
                document.getElementById('serviceError').textContent = "Please select a service";
                document.getElementById('service').classList.add('error');
            } else {
                document.getElementById('service').classList.add('success');
            }

            // Validate Number of Visits
            const visits = parseInt(document.getElementById("people").value);
            if (isNaN(visits) || visits < 1 || visits > 20) {
                isValid = false;
                errorMessages.push("Please enter a valid number of visits (1-20).");
                document.getElementById('peopleError').textContent = "Please enter a number between 1 and 20";
                document.getElementById('people').classList.add('error');
            } else {
                document.getElementById('people').classList.add('success');
            }

            // Display errors if any
            if (!isValid) {
                if (errorContainer) {
                    errorContainer.classList.add('show');
                    let errorHTML = '<ul>';
                    errorMessages.forEach(msg => {
                        errorHTML += `<li>${msg}</li>`;
                    });
                    errorHTML += '</ul>';
                    errorContainer.innerHTML = errorHTML;
                    
                    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            } else {
                // Calculate estimate
                let pricePerVisit = 0;
                let serviceName = service;

                switch (service) {
                    case "Prenatal Care": pricePerVisit = 850; break;
                    case "Labour Support": pricePerVisit = 1500; break;
                    case "Postnatal Care": pricePerVisit = 700; break;
                    case "Parent Guidance": pricePerVisit = 500; break;
                    case "Complete Package": 
                        pricePerVisit = 5000; 
                        serviceName = "Complete Package (All Services)";
                        break;
                    default: pricePerVisit = 0;
                }

                const total = visits * pricePerVisit;

                // Display result with detailed breakdown
                const resultContainer = document.getElementById("estimateResult");
                
                let html = `<div class="estimate-card">
                    <h3>Estimate Calculated Successfully</h3>
                    <div class="estimate-details">
                        <p><strong>Service:</strong> ${serviceName}</p>
                        <p><strong>Number of Visits:</strong> ${visits}</p>
                        <p><strong>Price per Visit:</strong> R${pricePerVisit.toLocaleString()}</p>`;

                if (service === "Complete Package") {
                    html += `<p><strong>Package Deal:</strong> Save up to 20%</p>`;
                }

                html += `</div>
                    <div class="estimate-total">Total Estimate: R${total.toLocaleString()}</div>
                    <hr>
                    <p><em>One of our team members will contact you regarding availability within 24 hours.</em></p>
                </div>`;

                resultContainer.innerHTML = html;

                // Scroll to result
                document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // ==============================
    // 7. LEAFLET MAP INITIALIZATION
    // ==============================

    const mapContainer = document.getElementById("map");

    if (mapContainer && typeof L !== 'undefined') {
        // Johannesburg coordinates
        const map = L.map('map').setView([-26.2041, 28.0473], 13);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);
        
        // Add marker for LifeStart
        L.marker([-26.2041, 28.0473])
            .addTo(map)
            .bindPopup('<strong>LifeStart Birthing Centre</strong><br>Johannesburg, South Africa<br><br>123 Maternity Avenue<br>Johannesburg, 2001')
            .openPopup();
    }

    // ==============================
    // 8. DYNAMIC CONTENT LOADING
    // ==============================

    function loadDynamicContent() {
        const contentContainer = document.getElementById("dynamicContent");
        
        if (contentContainer) {
            // Simulate loading from server
            const updates = [
                "New prenatal classes starting every Monday at 10am",
                "Extended postnatal support hours now available until 8pm",
                "New ultrasound equipment installed for better imaging",
                "Added wellness massage services for mothers",
                "Free breastfeeding support group every Thursday",
                "Parent guidance workshops now available online"
            ];
            
            setTimeout(() => {
                let html = '<ul>';
                updates.forEach(update => {
                    html += `<li>${update}</li>`;
                });
                html += '</ul>';
                contentContainer.innerHTML = html;
            }, 1000);
        }
    }

    loadDynamicContent();

    // ==============================
    // 9. RESET BUTTON FUNCTIONALITY
    // ==============================

    const resetButtons = document.querySelectorAll('input[type="reset"]');
    resetButtons.forEach(button => {
        button.addEventListener("click", function() {
            // Reset all form fields in the parent form
            const form = this.closest("form");
            if (form) {
                // Clear any error messages and styling
                form.querySelectorAll('.error-message').forEach(el => el.textContent = '');
                form.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(el => {
                    el.classList.remove('error', 'success');
                });
                const errorContainer = document.getElementById('formErrors');
                if (errorContainer) {
                    errorContainer.classList.remove('show');
                    errorContainer.innerHTML = '';
                }
            }
        });
    });

    console.log("All LifeStart website features initialized successfully!");
});