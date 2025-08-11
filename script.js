let currentStep = 1;
let selectedTheme = "";

function nextStep() {
    if (currentStep < 3) {
        document.getElementById(`step${currentStep}`).classList.remove("active");
        document.querySelectorAll(".step")[currentStep - 1].classList.remove("active");
        currentStep++;
        document.getElementById(`step${currentStep}`).classList.add("active");
        document.querySelectorAll(".step")[currentStep - 1].classList.add("active");
    }
}

function prevStep() {
    if (currentStep > 1) {
        document.getElementById(`step${currentStep}`).classList.remove("active");
        document.querySelectorAll(".step")[currentStep - 1].classList.remove("active");
        currentStep--;
        document.getElementById(`step${currentStep}`).classList.add("active");
        document.querySelectorAll(".step")[currentStep - 1].classList.add("active");
    }
}

function selectTheme(card, theme) {
    document.querySelectorAll(".theme-card").forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");
    selectedTheme = theme;
}

// Live preview
document.getElementById("productName").addEventListener("input", function () {
    document.getElementById("previewTitle").textContent = this.value || "Product title";
});

document.getElementById("productDesc").addEventListener("input", function () {
    document.getElementById("previewDesc").textContent = this.value || "Description will appear here...";
});

document.getElementById("listPrice").addEventListener("input", function () {
    document.getElementById("previewListPrice").textContent = "Rs " + (this.value || "0");
});

document.getElementById("netPrice").addEventListener("input", function () {
    document.getElementById("previewNetPrice").textContent = "Rs " + (this.value || "0");
});

document.getElementById("productImage").addEventListener("change", function (e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (event) {
            document.getElementById("previewImg").src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
});
