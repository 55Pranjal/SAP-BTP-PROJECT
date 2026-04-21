class StudentManager {
    constructor() {
        this.apiBase = '/odata/v4/catalog/Students';
        this.students = [];
        this.filteredStudents = [];
        this.editingStudentId = null;
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadStudents();
    }

    bindEvents() {
        document.getElementById('studentForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        });
        document.getElementById('cancelBtn').addEventListener('click', () => {
            this.resetForm();
        });
    }

    async loadStudents() {
        try {
            this.showLoading(true);
            const response = await fetch(this.apiBase);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const data = await response.json();
            this.students = data.value || [];
            this.filteredStudents = [...this.students];
            this.renderStudents();
            this.updateStats();
            this.showLoading(false);
        } catch (error) {
            this.showError('Unable to retrieve student profile data.');
            this.showLoading(false);
        }
    }

    filterStudents(query) {
        const q = query.toLowerCase();
        this.filteredStudents = this.students.filter(s =>
            s.name.toLowerCase().includes(q) || s.course.toLowerCase().includes(q)
        );
        this.renderStudents();
        this.updateStats();
    }

    async handleFormSubmit() {
        const formData = this.getFormData();

        if (formData.age <= 0) { this.showError('Age must be greater than 0'); return; }
        if (formData.name.length < 2) { this.showError('Name must be at least 2 characters'); return; }
        if (formData.course.length < 3) { this.showError('Course must be at least 3 characters'); return; }
        if (!formData.email.includes('@')) { this.showError('Enter a valid email address'); return; }

        try {
            this.showLoading(true);
            let response;
            if (this.editingStudentId) {
                response = await fetch(`${this.apiBase}(${this.editingStudentId})`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
            } else {
                response = await fetch(this.apiBase, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
            }
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error?.message || `HTTP error! status: ${response.status}`);
            }
            this.showSuccess(this.editingStudentId ? 'Profile updated successfully!' : 'New student profile added!');
            this.resetForm();
            await this.loadStudents();
            this.showLoading(false);
        } catch (error) {
            this.showError(error.message || 'Error saving details. Please try again.');
            this.showLoading(false);
        }
    }

    async deleteStudent(studentId) {
        if (!confirm('Proceed with deleting this student record?')) return;
        try {
            this.showLoading(true);
            const response = await fetch(`${this.apiBase}(${studentId})`, { method: 'DELETE' });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error?.message || `HTTP error! status: ${response.status}`);
            }
            this.showSuccess('Student record deleted!');
            await this.loadStudents();
            this.showLoading(false);
        } catch (error) {
            this.showError('Could not process deletion. Try again.');
            this.showLoading(false);
        }
    }

    editStudent(studentId) {
        const student = this.students.find(s => s.ID === studentId);
        if (!student) return;
        this.editingStudentId = studentId;
        document.getElementById('studentId').value = studentId;
        document.getElementById('name').value = student.name;
        document.getElementById('age').value = student.age;
        document.getElementById('email').value = student.email;
        document.getElementById('course').value = student.course;
        document.getElementById('formTitle').textContent = 'Edit Student';
        document.getElementById('submitBtn').textContent = 'Update Student';
        document.getElementById('cancelBtn').style.display = 'inline-block';
        document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    }

    resetForm() {
        document.getElementById('studentForm').reset();
        document.getElementById('studentId').value = '';
        this.editingStudentId = null;
        document.getElementById('formTitle').textContent = 'Add New Student';
        document.getElementById('submitBtn').textContent = 'Add Student';
        document.getElementById('cancelBtn').style.display = 'none';
    }

    getFormData() {
        return {
            name: document.getElementById('name').value.trim(),
            age: parseInt(document.getElementById('age').value),
            email: document.getElementById('email').value.trim(),
            course: document.getElementById('course').value.trim()
        };
    }

    renderStudents() {
        const tbody = document.getElementById('studentsTableBody');
        const noDataMessage = document.getElementById('noDataMessage');
        if (this.filteredStudents.length === 0) {
            tbody.innerHTML = '';
            noDataMessage.style.display = 'block';
            return;
        }
        noDataMessage.style.display = 'none';
        tbody.innerHTML = this.filteredStudents.map(student => `
            <tr>
                <td>${this.truncateId(student.ID)}</td>
                <td>${this.escapeHtml(student.name)}</td>
                <td>${student.age}</td>
                <td>${this.escapeHtml(student.email || '')}</td>
                <td>${this.escapeHtml(student.course)}</td>
                <td>
                    <div class="actions">
                        <button class="btn btn-edit" onclick="studentManager.editStudent('${student.ID}')">Edit</button>
                        <button class="btn btn-delete" onclick="studentManager.deleteStudent('${student.ID}')">Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    updateStats() {
        document.getElementById('totalStudents').textContent =
            `Total: ${this.filteredStudents.length} student${this.filteredStudents.length !== 1 ? 's' : ''}`;
    }

    showLoading(show) { document.getElementById('loadingMessage').style.display = show ? 'block' : 'none'; }

    showError(message) {
        const el = document.getElementById('errorMessage');
        el.textContent = message;
        el.style.display = 'block';
        setTimeout(() => { el.style.display = 'none'; }, 5000);
    }

    showSuccess(message) {
        const el = document.getElementById('successMessage');
        el.textContent = message;
        el.style.display = 'block';
        setTimeout(() => { el.style.display = 'none'; }, 3000);
    }

    truncateId(id) { return id ? id.substring(0, 8) + '...' : ''; }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.studentManager = new StudentManager();
});
