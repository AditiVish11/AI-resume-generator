document.getElementById('resumeForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const summary = document.getElementById('summary').value;
    const experience = document.getElementById('experience').value.split('\n').filter(line => line.trim());
    const education = document.getElementById('education').value.split('\n').filter(line => line.trim());
    const skills = document.getElementById('skills').value.split(',').map(skill => skill.trim()).filter(skill => skill);

    // Generate resume HTML
    let resumeHTML = `
        <h3>${name}</h3>
        <p><strong>Email:</strong> ${email} | <strong>Phone:</strong> ${phone}</p>
    `;
    if (summary) resumeHTML += `<p><strong>Summary:</strong> ${summary}</p>`;
    if (experience.length) {
        resumeHTML += '<h4>Experience</h4><ul>';
        experience.forEach(exp => resumeHTML += `<li>${exp}</li>`);
        resumeHTML += '</ul>';
    }
    if (education.length) {
        resumeHTML += '<h4>Education</h4><ul>';
        education.forEach(edu => resumeHTML += `<li>${edu}</li>`);
        resumeHTML += '</ul>';
    }
    if (skills.length) {
        resumeHTML += '<h4>Skills</h4><ul>';
        skills.forEach(skill => resumeHTML += `<li>${skill}</li>`);
        resumeHTML += '</ul>';
    }

    // Display resume
    document.getElementById('resumeContent').innerHTML = resumeHTML;
    document.getElementById('resumeOutput').classList.remove('hidden');

    // AI Suggestions
    let suggestions = [];
    if (!summary) suggestions.push("Add a professional summary to highlight your strengths.");
    if (experience.length < 2) suggestions.push("Include more work experience for a stronger resume.");
    if (skills.length < 3) suggestions.push("List at least 3 skills, including relevant keywords like 'JavaScript' or 'Project Management'.");
    document.getElementById('aiSuggestions').textContent = suggestions.length ? "AI Suggestions: " + suggestions.join(" ") : "Your resume looks complete!";

    // Resume Score (simple calculation based on fields filled)
    let score = 0;
    if (name) score += 20;
    if (email && phone) score += 20;
    if (summary) score += 20;
    if (experience.length) score += 20;
    if (education.length) score += 10;
    if (skills.length) score += 10;
    document.getElementById('resumeScore').textContent = `Resume Score: ${score}/100`;
});