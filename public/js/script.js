/* Form Validation */

const form = document.querySelector("form");

if (form) {
	form.addEventListener("submit", (e) => {
		if (!form.checkValidity()) {
			e.preventDefault();
		}

		form.classList.add("was-validated");
	});
}

/* Bootstrap Tooltips */

const tooltipTriggerList = document.querySelectorAll(
	'[data-bs-toggle="tooltip"]'
);

[...tooltipTriggerList].forEach((tooltipTriggerEl) => {
	new bootstrap.Tooltip(tooltipTriggerEl);
});