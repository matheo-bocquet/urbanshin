const Profile = {

    async load() {
        const user = Auth.getCurrentUser();
        if (!user) return;

        try {
            const freshUser = await API.getCurrentUser();
            Auth.currentUser = freshUser;
            Storage.setUser(freshUser);
            this.render(freshUser);
        } catch (e) {
            this.render(user);
        }
    },

    render(user) {
        const isAdmin = user.role === 'ROLE_ADMIN' || user.role === 'ADMIN';

        document.getElementById('profileFullName').textContent = `${user.prenom} ${user.nom}`;

        const badge = document.getElementById('profileRoleBadge');
        badge.textContent = isAdmin ? 'Administrateur' : 'Client';
        badge.className = 'profile-role-badge ' + (isAdmin ? 'badge-admin' : 'badge-user');

        const since = user.dateInscription ? Utils.formatDate(user.dateInscription) : '—';
        document.getElementById('profileSince').textContent = `Membre depuis le ${since}`;

        document.getElementById('profileNom').textContent = user.nom;
        document.getElementById('profilePrenom').textContent = user.prenom;
        document.getElementById('profileEmail').textContent = user.email;
        document.getElementById('profileTelephone').textContent = user.telephone || '—';

        document.getElementById('editNom').value = user.nom;
        document.getElementById('editPrenom').value = user.prenom;
        document.getElementById('editEmail').value = user.email;
        document.getElementById('editTelephone').value = user.telephone || '';

        this.hideEdit();
    },

    showEdit() {
        document.getElementById('profileInfoView').style.display = 'none';
        document.getElementById('profileEditForm').style.display = 'block';
        document.getElementById('editProfileBtn').style.display = 'none';
    },

    hideEdit() {
        document.getElementById('profileInfoView').style.display = 'block';
        document.getElementById('profileEditForm').style.display = 'none';
        document.getElementById('editProfileBtn').style.display = '';
    }
};

document.addEventListener('DOMContentLoaded', () => {

    document.getElementById('editProfileBtn')?.addEventListener('click', () => {
        Profile.showEdit();
    });

    document.getElementById('cancelEditBtn')?.addEventListener('click', () => {
        Profile.hideEdit();
    });

    document.getElementById('profileEditForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const user = Auth.getCurrentUser();
        if (!user) return;

        const nom = document.getElementById('editNom').value.trim();
        const prenom = document.getElementById('editPrenom').value.trim();
        const email = document.getElementById('editEmail').value.trim();
        const telephone = document.getElementById('editTelephone').value.trim();

        if (!Utils.validateEmail(email)) {
            UI.showToast('Email invalide', 'error');
            return;
        }

        try {
            const updated = await API.updateUtilisateur(user.id, { nom, prenom, email, telephone });
            Auth.currentUser = updated;
            Storage.setUser(updated);

            const auth = Storage.getAuth();
            if (auth) Storage.setAuth(updated.email, auth.password);

            Auth.updateUI();
            Profile.render(updated);
            UI.showToast('Profil mis à jour', 'success');
        } catch (err) {
            UI.showToast('Erreur lors de la mise à jour', 'error');
        }
    });

    document.getElementById('changePasswordForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const user = Auth.getCurrentUser();
        if (!user) return;

        const currentPassword = document.getElementById('currentPassword').value;
        const newPassword = document.getElementById('newPassword').value;
        const confirmNewPassword = document.getElementById('confirmNewPassword').value;

        if (newPassword.length < 6) {
            UI.showToast('Le mot de passe doit contenir au moins 6 caractères', 'error');
            return;
        }

        if (newPassword !== confirmNewPassword) {
            UI.showToast('Les mots de passe ne correspondent pas', 'error');
            return;
        }

        try {
            await API.changePassword(user.id, currentPassword, newPassword);
            Storage.setAuth(user.email, newPassword);
            document.getElementById('changePasswordForm').reset();
            UI.showToast('Mot de passe mis à jour', 'success');
        } catch (err) {
            UI.showToast('Mot de passe actuel incorrect', 'error');
        }
    });
});

window.Profile = Profile;
