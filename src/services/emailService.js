require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

function enviarCorreo(asunto, data = {}) {
  const html = `
  <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
    
    <div style="max-width:600px; margin:auto; background:white; border-radius:10px; overflow:hidden; border:1px solid #ddd;">
      
      <div style="background:#2c3e50; color:white; padding:15px; text-align:center;">
        <h2 style="margin:0;">📌 Sistema de Solicitudes</h2>
      </div>

      <div style="padding:20px;">
        <h3 style="color:#2c3e50;">${asunto}</h3>

        <p style="color:#555;">Se ha registrado una nueva acción en el sistema:</p>

        <table style="width:100%; border-collapse: collapse; margin-top:10px;">
          <tr>
            <td style="padding:8px; border-bottom:1px solid #eee;"><b>Título</b></td>
            <td style="padding:8px; border-bottom:1px solid #eee;">${data.titulo || 'N/A'}</td>
          </tr>

          <tr>
            <td style="padding:8px; border-bottom:1px solid #eee;"><b>Descripción</b></td>
            <td style="padding:8px; border-bottom:1px solid #eee;">${data.descripcion || 'N/A'}</td>
          </tr>

          <tr>
            <td style="padding:8px; border-bottom:1px solid #eee;"><b>Usuario ID</b></td>
            <td style="padding:8px; border-bottom:1px solid #eee;">${data.usuario_id == 1 ? 'Admin' : data.usuario_id == 2 ? 'Usuario' : 'Desconocido'}</td>
          </tr>

          <tr>
            <td style="padding:8px;"><b>Categoría ID</b></td>
            <td style="padding:8px;">${data.categoria_id || 'N/A'}</td>
          </tr>
        </table>

        ${
          data.id
            ? `<p style="margin-top:15px; color:#888;">ID de solicitud: <b>${data.id}</b></p>`
            : ''
        }

      </div>

      <div style="background:#f1f1f1; text-align:center; padding:10px; font-size:12px; color:#777;">
        Sistema automático de notificaciones - INTERCOP
      </div>

    </div>
  </div>
  `;

  return transporter.sendMail({
    from: `Sistema Solicitudes <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO,
    subject: asunto,
    html
  });
}

module.exports = { enviarCorreo };