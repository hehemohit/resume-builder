import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Resume } from '@/types';

export const exportResumeToPDF = async (resume: Resume) => {
  // Create a temporary container for the resume content
  const container = document.createElement('div');
  container.style.width = '210mm'; // A4 width
  container.style.padding = '20mm';
  container.style.backgroundColor = '#ffffff';
  container.style.fontFamily = 'Arial, sans-serif';
  container.style.position = 'absolute';
  container.style.left = '-9999px';
  document.body.appendChild(container);

  // Build HTML content
  const { personalInfo, sections } = resume;
  
  let html = `
    <div style="max-width: 170mm; margin: 0 auto;">
      <!-- Header -->
      <div style="text-align: center; margin-bottom: 20px; border-bottom: 2px solid #000; padding-bottom: 15px;">
        <h1 style="margin: 0; font-size: 24px; font-weight: bold; color: #000;">
          ${personalInfo.fullName}
        </h1>
        <div style="margin-top: 8px; font-size: 11px; color: #666;">
          ${personalInfo.email} | ${personalInfo.phone}
          ${personalInfo.address ? ` | ${personalInfo.address}` : ''}
        </div>
        <div style="margin-top: 5px; font-size: 10px;">
          ${personalInfo.linkedin ? `<a href="${personalInfo.linkedin}" style="color: #0066cc; text-decoration: none; margin: 0 5px;">LinkedIn</a>` : ''}
          ${personalInfo.github ? `<a href="${personalInfo.github}" style="color: #0066cc; text-decoration: none; margin: 0 5px;">GitHub</a>` : ''}
          ${personalInfo.website ? `<a href="${personalInfo.website}" style="color: #0066cc; text-decoration: none; margin: 0 5px;">Website</a>` : ''}
        </div>
      </div>
  `;

  // Experience
  if (sections.experience.length > 0) {
    html += `
      <div style="margin-bottom: 20px;">
        <h2 style="font-size: 16px; font-weight: bold; margin-bottom: 10px; border-bottom: 1px solid #ccc; padding-bottom: 5px;">
          EXPERIENCE
        </h2>
    `;
    sections.experience.forEach((exp) => {
      html += `
        <div style="margin-bottom: 15px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
            <div>
              <strong style="font-size: 12px;">${exp.position}</strong>
              <div style="font-size: 11px; color: #333;">${exp.company}</div>
            </div>
            <div style="font-size: 10px; color: #666;">
              ${exp.startDate} - ${exp.current ? 'Present' : exp.endDate || ''}
            </div>
          </div>
          ${exp.location ? `<div style="font-size: 10px; color: #666; margin-bottom: 5px;">${exp.location}</div>` : ''}
          ${exp.description.length > 0 ? `
            <ul style="margin: 5px 0; padding-left: 20px; font-size: 10px;">
              ${exp.description.map(bullet => `<li style="margin-bottom: 3px;">${bullet}</li>`).join('')}
            </ul>
          ` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Education
  if (sections.education.length > 0) {
    html += `
      <div style="margin-bottom: 20px;">
        <h2 style="font-size: 16px; font-weight: bold; margin-bottom: 10px; border-bottom: 1px solid #ccc; padding-bottom: 5px;">
          EDUCATION
        </h2>
    `;
    sections.education.forEach((edu) => {
      html += `
        <div style="margin-bottom: 15px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
            <div>
              <strong style="font-size: 12px;">${edu.degree}</strong>
              <div style="font-size: 11px; color: #333;">${edu.institution}</div>
              ${edu.fieldOfStudy ? `<div style="font-size: 10px; color: #666;">${edu.fieldOfStudy}</div>` : ''}
            </div>
            <div style="font-size: 10px; color: #666;">
              ${edu.startDate} - ${edu.current ? 'Present' : edu.endDate || ''}
            </div>
          </div>
          ${edu.gpa ? `<div style="font-size: 10px; color: #666;">GPA: ${edu.gpa}</div>` : ''}
          ${edu.description ? `<div style="font-size: 10px; color: #666; margin-top: 3px;">${edu.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Skills
  if (sections.skills.length > 0) {
    html += `
      <div style="margin-bottom: 20px;">
        <h2 style="font-size: 16px; font-weight: bold; margin-bottom: 10px; border-bottom: 1px solid #ccc; padding-bottom: 5px;">
          SKILLS
        </h2>
        <div style="font-size: 10px;">
          ${sections.skills.map(skill => 
            `${skill.name}${skill.level ? ` (${skill.level})` : ''}`
          ).join(' • ')}
        </div>
      </div>
    `;
  }

  // Projects
  if (sections.projects.length > 0) {
    html += `
      <div style="margin-bottom: 20px;">
        <h2 style="font-size: 16px; font-weight: bold; margin-bottom: 10px; border-bottom: 1px solid #ccc; padding-bottom: 5px;">
          PROJECTS
        </h2>
    `;
    sections.projects.forEach((project) => {
      html += `
        <div style="margin-bottom: 15px;">
          <strong style="font-size: 12px;">${project.name}</strong>
          <div style="font-size: 10px; color: #666; margin-top: 3px;">${project.description}</div>
          ${project.technologies && project.technologies.length > 0 ? 
            `<div style="font-size: 10px; color: #666; margin-top: 3px;">Technologies: ${project.technologies.join(', ')}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Certifications
  if (sections.certifications.length > 0) {
    html += `
      <div style="margin-bottom: 20px;">
        <h2 style="font-size: 16px; font-weight: bold; margin-bottom: 10px; border-bottom: 1px solid #ccc; padding-bottom: 5px;">
          CERTIFICATIONS
        </h2>
    `;
    sections.certifications.forEach((cert) => {
      html += `
        <div style="margin-bottom: 10px;">
          <strong style="font-size: 11px;">${cert.name}</strong>
          <div style="font-size: 10px; color: #666;">${cert.issuer} • ${cert.issueDate}</div>
        </div>
      `;
    });
    html += `</div>`;
  }

  // Awards
  if (sections.awards.length > 0) {
    html += `
      <div style="margin-bottom: 20px;">
        <h2 style="font-size: 16px; font-weight: bold; margin-bottom: 10px; border-bottom: 1px solid #ccc; padding-bottom: 5px;">
          AWARDS
        </h2>
    `;
    sections.awards.forEach((award) => {
      html += `
        <div style="margin-bottom: 10px;">
          <strong style="font-size: 11px;">${award.title}</strong>
          <div style="font-size: 10px; color: #666;">${award.issuer} • ${award.date}</div>
          ${award.description ? `<div style="font-size: 10px; color: #666; margin-top: 3px;">${award.description}</div>` : ''}
        </div>
      `;
    });
    html += `</div>`;
  }

  // Languages
  if (sections.languages.length > 0) {
    html += `
      <div style="margin-bottom: 20px;">
        <h2 style="font-size: 16px; font-weight: bold; margin-bottom: 10px; border-bottom: 1px solid #ccc; padding-bottom: 5px;">
          LANGUAGES
        </h2>
        <div style="font-size: 10px;">
          ${sections.languages.map(lang => `${lang.name} (${lang.proficiency})`).join(' • ')}
        </div>
      </div>
    `;
  }

  html += `</div>`;

  container.innerHTML = html;

  // Wait for content to render
  await new Promise(resolve => setTimeout(resolve, 100));

  // Convert to canvas then PDF
  const canvas = await html2canvas(container, {
    scale: 2,
    useCORS: true,
    logging: false,
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const imgWidth = 210;
  const pageHeight = 297;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  let heightLeft = imgHeight;

  let position = 0;

  pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft >= 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  // Clean up
  document.body.removeChild(container);

  // Download PDF
  pdf.save(`${resume.title || 'resume'}.pdf`);
};

