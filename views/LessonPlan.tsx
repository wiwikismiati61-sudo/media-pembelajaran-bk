import React from 'react';
import { rppData } from '../constants';
import { 
  School, Clock, BookOpen, User, Users, Calendar, 
  Target, Layers, Activity, Heart, Smile, Brain, 
  CheckCircle, ArrowRight, Share2, Compass, Award,
  Download
} from 'lucide-react';

const LessonPlan: React.FC = () => {

  // Fungsi Generate & Download Word dengan Layout Profesional & Colorful
  const handleDownloadWord = () => {
    const content = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>Rencana Pelaksanaan Layanan</title>
        <!-- Style Khusus untuk Output Word agar mirip Web -->
        <style>
          @page { size: A4; margin: 2cm 2cm 2cm 2cm; }
          body { font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; font-size: 11pt; color: #1e293b; line-height: 1.5; }
          
          /* Typography */
          h1 { font-size: 22pt; font-weight: 800; color: #1e293b; margin: 0; padding: 0; }
          h2 { font-size: 14pt; font-weight: bold; color: #4338ca; margin-top: 20pt; margin-bottom: 10pt; border-bottom: 2px solid #e0e7ff; padding-bottom: 5pt; text-transform: uppercase; }
          h3 { font-size: 11pt; font-weight: bold; color: #334155; margin-bottom: 5pt; }
          
          /* Tables */
          table { width: 100%; border-collapse: separate; border-spacing: 0; margin-bottom: 15pt; }
          td { vertical-align: top; padding: 5pt; }
          
          /* Cards & Boxes */
          .identity-card { border: 1px solid #cbd5e1; border-radius: 8px; padding: 10pt; background-color: #ffffff; }
          .label { font-size: 8pt; color: #64748b; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px; display: block; margin-bottom: 4pt; }
          .value { font-size: 11pt; font-weight: bold; color: #0f172a; }

          /* Color Classes mimicking Web Design */
          .bg-blue-light { background-color: #eff6ff; border: 1px solid #bfdbfe; color: #1e3a8a; padding: 12pt; border-radius: 8px; }
          .bg-green-light { background-color: #f0fdf4; border: 1px solid #bbf7d0; color: #14532d; padding: 12pt; border-radius: 8px; }
          
          /* Framework Cards */
          .framework-card { border: 1px solid #e2e8f0; border-top-width: 4px; padding: 12pt; background-color: #ffffff; border-radius: 6px; box-shadow: 0 1px 2px rgba(0,0,0,0.05); }
          
          /* Steps Timeline */
          .step-num { width: 26pt; height: 26pt; background-color: #4f46e5; color: #fff; border-radius: 50%; text-align: center; line-height: 26pt; font-weight: bold; font-size: 11pt; }
          .step-content { border: 1px solid #e2e8f0; background-color: #f8fafc; padding: 12pt; border-radius: 8px; }

          /* Badge */
          .badge { display: inline-block; padding: 4px 10px; border-radius: 4px; font-size: 8pt; font-weight: bold; color: white; margin-right: 5px; }
          .badge-indigo { background-color: #4f46e5; }
          .badge-emerald { background-color: #10b981; }

          /* Signature */
          .signature-box { text-align: center; margin-top: 40pt; }
        </style>
      </head>
      <body>
        
        <!-- Header -->
        <table style="border-bottom: 3px solid #1e293b; padding-bottom: 15px; margin-bottom: 25px;">
          <tr>
            <td style="vertical-align: middle;">
              <span class="badge badge-indigo">KURIKULUM MERDEKA</span>
              <span class="badge badge-emerald">DEEP LEARNING</span>
              <h1 style="margin-top: 10px;">Rencana Pelaksanaan Layanan</h1>
              <div style="color: #64748b; font-size: 11pt; font-weight: 500;">Bimbingan dan Konseling • Format Pembelajaran Mendalam</div>
            </td>
            <td style="text-align: right; vertical-align: bottom;">
              <div style="font-size: 14pt; font-weight: bold; font-style: italic; color: #94a3b8;">"${rppData.identity.satuan}"</div>
            </td>
          </tr>
        </table>

        <!-- I. Identitas -->
        <h2>I. IDENTITAS PEMBELAJARAN</h2>
        <table style="border-spacing: 8px;">
           <tr>
             <td width="25%"><div class="identity-card"><span class="label">Satuan Pendidikan</span><div class="value">${rppData.identity.satuan}</div></div></td>
             <td width="25%"><div class="identity-card"><span class="label">Mata Pelajaran</span><div class="value">${rppData.identity.mataPelajaran}</div></div></td>
             <td width="25%"><div class="identity-card"><span class="label">Kelas/Semester</span><div class="value">${rppData.identity.kelasSemester}</div></div></td>
             <td width="25%"><div class="identity-card"><span class="label">Waktu</span><div class="value">${rppData.identity.waktu}</div></div></td>
           </tr>
        </table>
        <table style="border-spacing: 8px;">
           <tr>
             <td width="50%"><div class="identity-card"><span class="label">Materi Pokok</span><div class="value">${rppData.identity.materiPokok}</div></div></td>
             <td width="50%"><div class="identity-card"><span class="label">Model Pembelajaran</span><div class="value">${rppData.identity.modelPembelajaran}</div></div></td>
           </tr>
        </table>

        <!-- II. Identifikasi -->
        <h2>II. IDENTIFIKASI & PROFIL PELAJAR</h2>
        <table style="border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; margin-top: 5px;">
          <tr>
            <td width="50%" style="padding: 15pt; border-right: 1px solid #e2e8f0; background-color: #ffffff;">
               <div style="margin-bottom: 15px;">
                 <div style="color: #3b82f6; font-weight: bold; font-size: 9pt; margin-bottom: 5px; text-transform: uppercase; letter-spacing: 0.5px;">Kesiapan Murid</div>
                 <div class="bg-blue-light">${rppData.identification.kesiapanMurid}</div>
               </div>
               <div>
                 <div style="color: #10b981; font-weight: bold; font-size: 9pt; margin-bottom: 5px; text-transform: uppercase; letter-spacing: 0.5px;">Karakteristik Materi</div>
                 <div class="bg-green-light">${rppData.identification.karakteristikMateri}</div>
               </div>
            </td>
            <td width="50%" style="padding: 15pt; background-color: #f8fafc;">
               <div style="font-weight: bold; font-size: 10pt; margin-bottom: 12px; color: #334155; text-transform: uppercase;">8 DIMENSI PROFIL PELAJAR PANCASILA</div>
               <ul style="margin: 0; padding-left: 20px; font-size: 10pt; color: #475569; line-height: 1.6;">
                 ${rppData.identification.profilPelajar.map(p => `<li style="margin-bottom: 4px;">${p}</li>`).join('')}
               </ul>
            </td>
          </tr>
        </table>

        <!-- III. Desain -->
        <h2>III. DESAIN LAYANAN KLASIKAL</h2>
        <!-- Menggunakan TABLE wrapper utama untuk background berwarna agar terbaca di Word -->
        <table width="100%" style="border-collapse: separate; border-spacing: 0;">
          <tr>
            <td style="background-color: #4338ca; color: #ffffff; padding: 20pt; border-radius: 12px;">
              <table width="100%" style="margin: 0;">
                <tr>
                  <td style="vertical-align: top; color: #ffffff;">
                    <div style="font-size: 9pt; opacity: 0.9; font-weight: bold; letter-spacing: 1px; color: #e0e7ff;">TOPIK LAYANAN</div>
                    <div style="font-size: 20pt; font-weight: 800; margin: 5px 0 15px 0;">${rppData.design.topik}</div>
                    <div style="font-size: 9pt; opacity: 0.9; font-weight: bold; letter-spacing: 1px; color: #e0e7ff;">TUJUAN LAYANAN</div>
                    <div style="font-size: 11pt; line-height: 1.4;">${rppData.design.tujuan}</div>
                  </td>
                  <td width="35%" style="vertical-align: middle; padding-left: 15px;">
                     <!-- Menggunakan tabel bersarang untuk kotak transparan simulasi -->
                     <table width="100%" style="background-color: #5a54d6; border: 1px solid #7c76e6; border-radius: 8px;">
                        <tr>
                          <td style="padding: 12px; color: #ffffff;">
                            <div style="font-size: 8pt; opacity: 0.9; font-weight: bold; margin-bottom: 5px; color: #e0e7ff;">LINTAS DISIPLIN</div>
                            <div style="font-size: 10pt;">${rppData.design.lintasDisiplin}</div>
                          </td>
                        </tr>
                     </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>

        <div style="text-align: center; margin: 25px 0 15px 0; color: #64748b; font-size: 10pt; font-weight: bold; letter-spacing: 1px;">--- 4 KERANGKA PEMBELAJARAN ---</div>

        <table style="border-spacing: 12px;">
          <tr>
            <td width="50%">
               <div class="framework-card" style="border-top-color: #3b82f6;">
                 <div style="font-size: 9pt; font-weight: bold; color: #3b82f6; margin-bottom: 5px; text-transform: uppercase;">Praktik Pedagogis</div>
                 <div style="font-size: 10pt; color: #334155;">${rppData.design.kerangka.pedagogis}</div>
               </div>
            </td>
            <td width="50%">
               <div class="framework-card" style="border-top-color: #f59e0b;">
                 <div style="font-size: 9pt; font-weight: bold; color: #d97706; margin-bottom: 5px; text-transform: uppercase;">Kemitraan Pembelajaran</div>
                 <div style="font-size: 10pt; color: #334155;">${rppData.design.kerangka.kemitraan}</div>
               </div>
            </td>
          </tr>
          <tr>
            <td width="50%">
               <div class="framework-card" style="border-top-color: #10b981;">
                 <div style="font-size: 9pt; font-weight: bold; color: #059669; margin-bottom: 5px; text-transform: uppercase;">Lingkungan Pembelajaran</div>
                 <div style="font-size: 10pt; color: #334155;">${rppData.design.kerangka.lingkungan}</div>
               </div>
            </td>
            <td width="50%">
               <div class="framework-card" style="border-top-color: #8b5cf6;">
                 <div style="font-size: 9pt; font-weight: bold; color: #7c3aed; margin-bottom: 5px; text-transform: uppercase;">Pemanfaatan Digital</div>
                 <div style="font-size: 10pt; color: #334155;">${rppData.design.kerangka.digital}</div>
               </div>
            </td>
          </tr>
        </table>

        <!-- IV. Implementasi -->
        <h2>IV. IMPLEMENTASI & PEMBELAJARAN</h2>
        
        <h3 style="margin-top: 15px; color: #1e293b;">A. Prinsip Pembelajaran (Deep Learning)</h3>
        <table style="border-spacing: 8px;">
          <tr>
            ${rppData.implementation.prinsip.map((p, i) => {
               const colors = ['#4f46e5', '#e11d48', '#d97706']; // Indigo, Rose, Amber
               const titles = ['MINDFUL', 'MEANINGFUL', 'JOYFUL'];
               return `
               <td width="33%">
                 <div style="border: 1px solid #e2e8f0; border-radius: 10px; padding: 15px; text-align: center; height: 100%; background-color: #ffffff;">
                    <div style="font-weight: bold; font-size: 11pt; color: #1e293b; margin-bottom: 2px;">${p.name.split(' ')[0]}</div>
                    <div style="font-size: 8pt; font-weight: bold; color: ${colors[i]}; letter-spacing: 1px; margin-bottom: 8px;">${titles[i]}</div>
                    <div style="font-size: 9pt; color: #475569;">${p.desc}</div>
                 </div>
               </td>
               `;
            }).join('')}
          </tr>
        </table>

        <h3 style="margin-top: 25px; color: #1e293b;">B. Langkah Pembelajaran (PJBL)</h3>
        <table style="border-collapse: separate; border-spacing: 0 12px;">
          ${rppData.implementation.langkah.map((step, idx) => `
            <tr>
              <td width="50" style="vertical-align: top; padding-right: 15px;">
                <div class="step-num">${idx + 1}</div>
              </td>
              <td style="vertical-align: top;">
                <div class="step-content">
                  <div style="font-size: 11pt; color: #334155;">${step}</div>
                </div>
              </td>
            </tr>
          `).join('')}
        </table>

        <!-- V. Asesmen -->
        <h2>V. ASESMEN & TINDAK LANJUT</h2>
        <table style="border-spacing: 12px;">
          <tr>
            <td width="50%">
               <div style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 15px; border-radius: 10px;">
                  <div style="font-weight: bold; border-bottom: 1px solid #cbd5e1; padding-bottom: 8px; margin-bottom: 10px; color: #1e293b; text-transform: uppercase; font-size: 10pt;">ASESMEN & INDIKATOR</div>
                  <div style="font-size: 10pt; margin-bottom: 8px; color: #334155;"><strong>Asesmen:</strong> ${rppData.implementation.asesmen}</div>
                  <div style="font-size: 10pt; color: #334155;"><strong>Indikator:</strong> ${rppData.implementation.indikator}</div>
               </div>
            </td>
            <td width="50%">
               <div style="background-color: #eef2ff; border: 1px solid #c7d2fe; padding: 15px; border-radius: 10px;">
                  <div style="font-weight: bold; border-bottom: 1px solid #c7d2fe; padding-bottom: 8px; margin-bottom: 10px; color: #3730a3; text-transform: uppercase; font-size: 10pt;">RENCANA TINDAK LANJUT</div>
                  <div style="font-size: 10pt; color: #312e81;">${rppData.implementation.tindakLanjut}</div>
               </div>
            </td>
          </tr>
        </table>

        <!-- Signatures -->
        <table style="margin-top: 50px; width: 100%;">
          <tr>
            <td width="40%" align="center">
              <div style="font-size: 10pt; color: #334155;">Mengetahui,<br>Kepala Sekolah</div>
              <br><br><br><br>
              <div style="font-size: 10pt; font-weight: bold; text-decoration: underline; color: #000;">( ..................................... )</div>
              <div style="font-size: 9pt; color: #64748b;">NIP. .....................................</div>
            </td>
            <td width="20%"></td>
            <td width="40%" align="center">
              <div style="font-size: 10pt; color: #334155;">Pasuruan, ...................... 2024<br>Guru Mata Pelajaran</div>
              <br><br><br><br>
              <div style="font-size: 10pt; font-weight: bold; text-decoration: underline; color: #000;">( ..................................... )</div>
              <div style="font-size: 9pt; color: #64748b;">NIP. .....................................</div>
            </td>
          </tr>
        </table>

      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', content], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `RPL - ${rppData.identity.materiPokok}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 pb-20 animate-fade-in max-w-6xl mx-auto relative">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              Kurikulum Merdeka
            </span>
            <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              Deep Learning
            </span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 leading-tight">Rencana Pelaksanaan Layanan (RPL)</h2>
          <p className="text-slate-500 mt-1">Bimbingan dan Konseling - Format Pembelajaran Mendalam</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="text-right hidden md:block">
              <p className="font-serif italic text-slate-400">"{rppData.identity.satuan}"</p>
           </div>
           <button 
             onClick={handleDownloadWord}
             className="px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors flex items-center gap-2 text-sm font-semibold shadow-md"
           >
             <Download size={16} /> Unduh RPL (.doc)
           </button>
        </div>
      </div>

      {/* 1. Identitas Pembelajaran - Grid Cards */}
      <section>
        <h3 className="flex items-center gap-2 text-xl font-bold text-slate-800 mb-4">
          <School className="text-indigo-600" /> Identitas Pembelajaran
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <InfoCard label="Satuan Pendidikan" value={rppData.identity.satuan} icon={<School size={18}/>} />
          <InfoCard label="Mata Pelajaran" value={rppData.identity.mataPelajaran} icon={<BookOpen size={18}/>} />
          <InfoCard label="Kelas / Semester" value={rppData.identity.kelasSemester} icon={<User size={18}/>} />
          <InfoCard label="Alokasi Waktu" value={rppData.identity.waktu} icon={<Clock size={18}/>} />
          <InfoCard label="Materi Pokok" value={rppData.identity.materiPokok} icon={<Activity size={18}/>} className="md:col-span-2" />
          <InfoCard label="Model Pembelajaran" value={rppData.identity.modelPembelajaran} icon={<Layers size={18}/>} className="md:col-span-2" />
        </div>
      </section>

      {/* 2. Identifikasi - Split View */}
      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-2">
           <Compass className="text-indigo-600" />
           <h3 className="font-bold text-slate-800 text-lg">Identifikasi & Profil Pelajar</h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="p-6 space-y-6">
            <div>
              <h4 className="text-sm font-bold text-slate-500 uppercase mb-2">Kesiapan Murid</h4>
              <p className="text-slate-700 leading-relaxed bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                {rppData.identification.kesiapanMurid}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-500 uppercase mb-2">Karakteristik Materi</h4>
              <p className="text-slate-700 leading-relaxed bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
                {rppData.identification.karakteristikMateri}
              </p>
            </div>
          </div>
          <div className="p-6">
            <h4 className="text-sm font-bold text-slate-500 uppercase mb-4">8 Dimensi Profil Pelajar Pancasila</h4>
            <div className="flex flex-wrap gap-2">
              {rppData.identification.profilPelajar.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 hover:border-indigo-300 transition-colors">
                  <CheckCircle size={14} className="text-indigo-500 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Desain Layanan - Professional Layout */}
      <section>
        <div className="flex items-center gap-2 mb-4">
           <Target className="text-indigo-600" />
           <h3 className="text-xl font-bold text-slate-800">Desain Layanan Klasikal</h3>
        </div>
        
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl p-8 text-white shadow-lg mb-6 relative overflow-hidden">
           <div className="relative z-10">
              <div className="flex flex-col md:flex-row gap-8">
                 <div className="flex-1">
                    <span className="opacity-70 text-sm font-medium uppercase tracking-wider">Topik Layanan</span>
                    <h4 className="text-2xl md:text-3xl font-bold mt-1 mb-4">{rppData.design.topik}</h4>
                    <span className="opacity-70 text-sm font-medium uppercase tracking-wider">Tujuan Layanan</span>
                    <p className="text-indigo-100 mt-1 text-lg leading-relaxed">{rppData.design.tujuan}</p>
                 </div>
                 <div className="md:w-1/3 bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                    <span className="opacity-70 text-sm font-medium uppercase tracking-wider block mb-2">Lintas Disiplin</span>
                    <p className="text-sm text-indigo-50">{rppData.design.lintasDisiplin}</p>
                 </div>
              </div>
           </div>
           <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -mr-16 -mt-16"></div>
        </div>

        <h4 className="text-center text-slate-500 font-medium uppercase text-sm tracking-widest mb-6">--- 4 Kerangka Pembelajaran ---</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <FrameworkCard 
              title="Praktik Pedagogis" 
              desc={rppData.design.kerangka.pedagogis} 
              color="border-blue-500" 
              bg="bg-blue-50"
              icon={<BookOpen className="text-blue-600"/>}
            />
           <FrameworkCard 
              title="Kemitraan Pembelajaran" 
              desc={rppData.design.kerangka.kemitraan} 
              color="border-amber-500" 
              bg="bg-amber-50"
              icon={<Users className="text-amber-600"/>}
            />
           <FrameworkCard 
              title="Lingkungan Pembelajaran" 
              desc={rppData.design.kerangka.lingkungan} 
              color="border-emerald-500" 
              bg="bg-emerald-50"
              icon={<Heart className="text-emerald-600"/>}
            />
           <FrameworkCard 
              title="Pemanfaatan Digital" 
              desc={rppData.design.kerangka.digital} 
              color="border-purple-500" 
              bg="bg-purple-50"
              icon={<Share2 className="text-purple-600"/>}
            />
        </div>
      </section>

      {/* 4. Implementasi - Timeline & Steps */}
      <section className="space-y-6">
        <h3 className="flex items-center gap-2 text-xl font-bold text-slate-800">
          <Activity className="text-indigo-600" /> Implementasi & Prinsip
        </h3>

        {/* 3 Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <PrincipleCard 
            title="Berkesadaran" 
            subtitle="Mindful" 
            desc={rppData.implementation.prinsip[0].desc} 
            icon={<Brain size={32} className="text-indigo-600"/>} 
          />
          <PrincipleCard 
            title="Bermakna" 
            subtitle="Meaningful" 
            desc={rppData.implementation.prinsip[1].desc} 
            icon={<Heart size={32} className="text-rose-500"/>} 
          />
          <PrincipleCard 
            title="Menggembirakan" 
            subtitle="Joyful" 
            desc={rppData.implementation.prinsip[2].desc} 
            icon={<Smile size={32} className="text-amber-500"/>} 
          />
        </div>

        {/* Learning Steps (Timeline) */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
           <h4 className="text-lg font-bold text-slate-800 mb-6 border-l-4 border-indigo-600 pl-3">Langkah Pembelajaran (PJBL)</h4>
           <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
              {rppData.implementation.langkah.map((step, idx) => (
                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-white bg-indigo-100 group-hover:bg-indigo-600 transition-colors shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <span className="text-indigo-600 font-bold group-hover:text-white transition-colors">{idx + 1}</span>
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <p className="text-slate-700">{step}</p>
                  </div>
                </div>
              ))}
           </div>
        </div>
        
        {/* Footer: Asesmen & Tindak Lanjut */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="bg-slate-800 text-slate-300 p-6 rounded-2xl">
              <div className="flex items-center gap-2 mb-3 text-white">
                 <Award />
                 <h4 className="font-bold text-lg">Asesmen & Indikator</h4>
              </div>
              <div className="space-y-3 text-sm">
                 <p><strong className="text-white">Asesmen:</strong> {rppData.implementation.asesmen}</p>
                 <div className="h-px bg-slate-700 my-2"></div>
                 <p><strong className="text-white">Indikator:</strong> {rppData.implementation.indikator}</p>
              </div>
           </div>
           <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
              <h4 className="font-bold text-indigo-900 text-lg mb-3">Rencana Tindak Lanjut</h4>
              <p className="text-indigo-800">{rppData.implementation.tindakLanjut}</p>
           </div>
        </div>

      </section>
    </div>
  );
};

// --- Sub Components for cleaner code ---

const InfoCard = ({ label, value, icon, className = "" }: { label: string, value: string, icon: React.ReactNode, className?: string }) => (
  <div className={`bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-300 transition-all group ${className}`}>
    <div className="flex items-center gap-2 text-slate-400 mb-2 group-hover:text-indigo-600 transition-colors">
      {icon}
      <span className="text-xs font-bold uppercase tracking-wider">{label}</span>
    </div>
    <div className="font-semibold text-slate-800">{value}</div>
  </div>
);

const FrameworkCard = ({ title, desc, color, bg, icon }: { title: string, desc: string, color: string, bg: string, icon: React.ReactNode }) => (
  <div className={`bg-white p-5 rounded-xl border-t-4 ${color} shadow-sm hover:shadow-md transition-all`}>
    <div className={`w-10 h-10 ${bg} rounded-lg flex items-center justify-center mb-3`}>
       {icon}
    </div>
    <h4 className="font-bold text-slate-800 mb-2">{title}</h4>
    <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
  </div>
);

const PrincipleCard = ({ title, subtitle, desc, icon }: { title: string, subtitle: string, desc: string, icon: React.ReactNode }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center hover:-translate-y-1 transition-transform duration-300">
    <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
      {icon}
    </div>
    <h4 className="text-lg font-bold text-slate-800">{title}</h4>
    <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-3 block">{subtitle}</span>
    <p className="text-sm text-slate-500">{desc}</p>
  </div>
);

export default LessonPlan;