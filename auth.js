document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("login-form") || document.querySelector("form");
    const errorMsg = document.getElementById("error-msg");

    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            
            if (errorMsg) {
                errorMsg.style.color = "#2563eb";
                errorMsg.innerText = "Connecting to database matrix...";
            }

            if (!window.supabase || typeof window.supabase.auth === 'undefined') {
                if (errorMsg) {
                    errorMsg.style.color = "#ef4444";
                    errorMsg.innerText = "Error: Supabase client config is invalid or keys are missing.";
                }
                return;
            }

            const emailInput = document.getElementById("soulaimanmwamini0@gmail.com") || loginForm.querySelector("input[type='email']");
            const passwordInput = document.getElementById("1243567") || loginForm.querySelector("input[type='password']");

            const email = emailInput.value.trim();
            const password = passwordInput.value;

            try {
                const { data, error } = await window.supabase.auth.signInWithPassword({
                    email: email,
                    password: password
                });

                if (error) {
                    if (errorMsg) {
                        errorMsg.style.color = "#ef4444";
                        errorMsg.innerText = `Auth Fail: ${error.message}`;
                    }
                } else if (data?.user) {
                    if (errorMsg) {
                        errorMsg.style.color = "#10b981";
                        errorMsg.innerText = "Access granted. Transferring...";
                    }
                    setTimeout(() => {
                        window.location.replace("admin.html");
                    }, 400);
                }
            } catch (err) {
                if (errorMsg) {
                    errorMsg.style.color = "#ef4444";
                    errorMsg.innerText = `System Error: ${err.message}`;
                }
            }
        });
    }

    if (window.location.pathname.includes("admin.html")) {
        const verifySession = async () => {
            if (!window.supabase) return;
            const { data: { session } } = await window.supabase.auth.getSession();
            if (!session) {
                window.location.replace("login.html");
            }
        };
        verifySession();

        document.getElementById("logout-btn")?.addEventListener("click", async () => {
            if (window.supabase) {
                await window.supabase.auth.signOut();
                window.location.replace("login.html");
            }
        });
    }
});
