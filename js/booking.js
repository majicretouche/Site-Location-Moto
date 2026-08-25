(function () {
    "use strict";

    function createModal() {
        var modal = document.createElement("div");
        modal.id = "bookingModal";
        modal.innerHTML =
            '<div class="modal-backdrop">' +
            '  <div class="modal-content">' +
            '    <div class="modal-header">' +
            '      <h3 class="modal-title">Reserve Your Motorcycle</h3>' +
            '      <span class="close-modal">&times;</span>' +
            '    </div>' +
            '    <div class="modal-body">' +
            '      <div class="moto-info">' +
            '        <img src="" alt="Motorcycle" class="moto-img-modal" />' +
            '        <div class="moto-details">' +
            '          <h4 class="moto-name-modal"></h4>' +
            '          <p class="moto-price-modal"></p>' +
            '        </div>' +
            '      </div>' +
            '      <form id="bookingForm">' +
            '        <div class="form-row-modal">' +
            '          <div class="form-group-modal half">' +
            '            <label for="startDate">Date de début *</label>' +
            '            <input type="date" id="startDate" name="startDate" required />' +
            '          </div>' +
            '          <div class="form-group-modal half">' +
            '            <label for="endDate">Date de fin *</label>' +
            '            <input type="date" id="endDate" name="endDate" required />' +
            '          </div>' +
            '        </div>' +
            '        <div class="form-row-modal">' +
            '          <div class="form-group-modal half">' +
            '            <label for="clientName">Nom *</label>' +
            '            <input type="text" id="clientName" name="clientName" placeholder="Entrez votre nom" required />' +
            '          </div>' +
            '          <div class="form-group-modal half">' +
            '            <label for="clientFirstName">Prénom *</label>' +
            '            <input type="text" id="clientFirstName" name="clientFirstName" placeholder="Entrez votre prénom" required />' +
            '          </div>' +
            '        </div>' +
            '        <div class="form-row-modal">' +
            '          <div class="form-group-modal half">' +
            '            <label for="clientEmail">Email *</label>' +
            '            <input type="email" id="clientEmail" name="clientEmail" placeholder="exemple@email.com" required />' +
            '          </div>' +
            '          <div class="form-group-modal half">' +
            '            <label for="clientPhone">Téléphone *</label>' +
            '            <input type="tel" id="clientPhone" name="clientPhone" placeholder="+212 6XX XX XX XX" required />' +
            '          </div>' +
            '        </div>' +
            '        <div class="form-group-modal">' +
            '          <label for="clientMessage">Message (optionnel)</label>' +
            '          <textarea id="clientMessage" name="clientMessage" rows="3" placeholder="Demandes particulières..."></textarea>' +
            '        </div>' +
            '      </form>' +
            '    </div>' +
            '    <div class="modal-footer">' +
            '      <button type="button" class="btn-cancel">Annuler</button>' +
            '      <button type="button" id="sendWhatsapp" class="btn-whatsapp">📲 Envoyer via WhatsApp</button>' +
            '    </div>' +
            '  </div>' +
            "</div>";
        document.body.appendChild(modal);

        var modalEl = document.getElementById("bookingModal");
        var closeBtn = modalEl.querySelector(".close-modal");
        var cancelBtn = modalEl.querySelector(".btn-cancel");
        var sendBtn = modalEl.querySelector("#sendWhatsapp");

        closeBtn.addEventListener("click", closeModal);
        cancelBtn.addEventListener("click", closeModal);
        modalEl.querySelector(".modal-backdrop").addEventListener("click", function (e) {
            if (e.target === this) closeModal();
        });

        sendBtn.addEventListener("click", function () {
            if (!validateForm()) return;
            sendToWhatsApp();
        });

        function validateForm() {
            var startDate = document.getElementById("startDate").value;
            var endDate = document.getElementById("endDate").value;
            var name = document.getElementById("clientName").value.trim();
            var firstName = document.getElementById("clientFirstName").value.trim();
            var email = document.getElementById("clientEmail").value.trim();
            var phone = document.getElementById("clientPhone").value.trim();

            if (!startDate || !endDate || !name || !firstName || !email || !phone) {
                alert("Veuillez remplir tous les champs obligatoires (*).");
                return false;
            }
            if (startDate > endDate) {
                alert("La date de fin doit être postérieure à la date de début.");
                return false;
            }
            return true;
        }

        function sendToWhatsApp() {
            var motoName = document.querySelector(".moto-name-modal").textContent;
            var motoPrice = document.querySelector(".moto-price-modal").textContent;
            var startDate = document.getElementById("startDate").value;
            var endDate = document.getElementById("endDate").value;
            var name = document.getElementById("clientName").value.trim();
            var firstName = document.getElementById("clientFirstName").value.trim();
            var email = document.getElementById("clientEmail").value.trim();
            var phone = document.getElementById("clientPhone").value.trim();
            var message = document.getElementById("clientMessage").value.trim();

            var formattedStartDate = startDate.split("-").reverse().join("/");
            var formattedEndDate = endDate.split("-").reverse().join("/");
            var days = (new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24) + 1;

            var text =
                "📅 RESERVATION MOTO MARRAKECH\n" +
                "━━━━━━━━━━━━━━━━━━━━━━━━\n" +
                "🏍️ Moto: " + motoName + "\n" +
                "💰 " + motoPrice + "\n" +
                "📆 Du: " + formattedStartDate + " au " + formattedEndDate + " (" + days + " jours)\n" +
                "👤 Nom: " + name + "\n" +
                "👤 Prénom: " + firstName + "\n" +
                "📧 Email: " + email + "\n" +
                "📞 Téléphone: " + phone + "\n";

            if (message) {
                text += "💬 Message: " + message + "\n";
            }

            text += "\nMerci de confirmer ma réservation !";

            var encoded = encodeURIComponent(text);
            var phoneClean = "212524000000";
            var url = "https://wa.me/" + phoneClean + "?text=" + encoded;

            window.open(url, "_blank");
            closeModal();
        }
    }

    function openModal() {
        var modal = document.getElementById("bookingModal");
        if (modal) {
            modal.style.display = "block";
            document.body.style.overflow = "hidden";
        }
    }

    function closeModal() {
        var modal = document.getElementById("bookingModal");
        if (modal) {
            modal.style.display = "none";
            document.body.style.overflow = "";
        }
    }

    function initBookButtons() {
        var buttons = document.querySelectorAll(".book-btn");
        buttons.forEach(function (btn) {
            btn.addEventListener("click", function (e) {
                e.preventDefault();
                var galleryBox = this.closest(".gallery_box");
                var motoName = galleryBox.querySelector(".types_text").textContent;
                var motoPrice = galleryBox.querySelector(".looking_text").textContent;
                var motoImg = galleryBox.querySelector("img").getAttribute("src");

                document.querySelector(".moto-name-modal").textContent = motoName;
                document.querySelector(".moto-price-modal").textContent = motoPrice;
                document.querySelector(".moto-img-modal").setAttribute("src", motoImg);

                document.getElementById("startDate").value = "";
                document.getElementById("endDate").value = "";
                document.getElementById("clientName").value = "";
                document.getElementById("clientFirstName").value = "";
                document.getElementById("clientEmail").value = "";
                document.getElementById("clientPhone").value = "";
                document.getElementById("clientMessage").value = "";

                openModal();
            });
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        createModal();
        initBookButtons();
    });
})();
