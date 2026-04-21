const cds = require('@sap/cds');

module.exports = cds.service.impl(async function() {
    const { Students } = this.entities;

    this.before('CREATE', Students, async (req) => {
        const student = req.data;

        if (student.age <= 0) {
            req.error(400, 'Invalid age. Must be a positive integer.');
            return;
        }
        if (!student.name || student.name.trim().length < 2) {
            req.error(400, 'Student name is required and should be at least 2 characters.');
            return;
        }
        if (!student.course || student.course.trim().length < 3) {
            req.error(400, 'Course specified is too short. Minimum 3 characters needed.');
            return;
        }
        if (!student.email || !student.email.includes('@')) {
            req.error(400, 'Please provide a properly formatted email.');
            return;
        }
    });

    this.before('UPDATE', Students, async (req) => {
        const student = req.data;

        if (student.age !== undefined && student.age <= 0) {
            req.error(400, 'Invalid age. Must be a positive integer.');
            return;
        }
        if (student.name !== undefined && student.name.trim().length < 2) {
            req.error(400, 'Student name is required and should be at least 2 characters.');
            return;
        }
        if (student.course !== undefined && student.course.trim().length < 3) {
            req.error(400, 'Course specified is too short. Minimum 3 characters needed.');
            return;
        }
        if (student.email !== undefined && !student.email.includes('@')) {
            req.error(400, 'Please provide a properly formatted email.');
            return;
        }
    });
});
