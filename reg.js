 function validateForm() {
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            let valid = true;

            // Name
            const nameErr = document.getElementById('nameErr');
            if (!name) { nameErr.classList.add('show'); valid = false; }
            else nameErr.classList.remove('show');

            // Email
            const emailErr = document.getElementById('emailErr');
            if (!emailRegex.test(email)) { emailErr.classList.add('show'); valid = false; }
            else emailErr.classList.remove('show');

            // Password
            const passErr = document.getElementById('passErr');
            if (password.length < 6) { passErr.classList.add('show'); valid = false; }
            else passErr.classList.remove('show');

            const success = document.getElementById('formSuccess');
            if (valid) success.classList.add('show');
            else success.classList.remove('show');
        }

        // Real-time validation on blur
        document.getElementById('name').addEventListener('input', () => {
            const v = document.getElementById('name').value.trim();
            document.getElementById('nameErr').classList.toggle('show', !v);
        });
        document.getElementById('email').addEventListener('input', () => {
            const v = document.getElementById('email').value.trim();
            const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
            document.getElementById('emailErr').classList.toggle('show', !ok && v.length > 0);
        });
        document.getElementById('password').addEventListener('input', () => {
            const v = document.getElementById('password').value;
            document.getElementById('passErr').classList.toggle('show', v.length > 0 && v.length < 6);
        });