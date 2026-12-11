const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const formData = new FormData(contactForm);

        try {
            const response = await fetch("/contact", {
                method: "POST",
                body: formData
            });

            const result = await response.json();

            alert(result.message);

            if (response.ok) {
                contactForm.reset();
            }
        } catch (error) {
            alert("Could not connect to the server.");
        }
    });
}