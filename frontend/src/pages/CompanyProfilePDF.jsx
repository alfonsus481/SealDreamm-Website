import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, ArrowLeft, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import html2pdf from 'html2pdf.js';
import { 
  companyInfo, 
  aboutUs, 
  vision, 
  missions, 
  services, 
  targetClients, 
  companyValues,
  closingStatement 
} from '../data/mock';

const CompanyProfilePDF = () => {
  const pdfRef = useRef(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePDF = async () => {
    setIsGenerating(true);
    const element = pdfRef.current;
    
    const opt = {
      margin: 0,
      filename: 'Seal_Dream_Company_Profile.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true,
        logging: false,
        letterRendering: true
      },
      jsPDF: { 
        unit: 'mm', 
        format: 'a4', 
        orientation: 'portrait' 
      },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    try {
      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-charcoal-dark">
      {/* Header Actions */}
      <div className="sticky top-0 z-50 bg-midnight/95 backdrop-blur-md border-b border-gold/20">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link 
            to="/" 
            className="flex items-center gap-2 text-gold hover:text-gold-light transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Kembali ke Website</span>
          </Link>
          <motion.button
            onClick={generatePDF}
            disabled={isGenerating}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="cta-button bg-gold text-midnight hover:bg-gold-light flex items-center gap-2 disabled:opacity-70"
          >
            {isGenerating ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download size={18} />
                Download PDF
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* PDF Preview */}
      <div className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 flex items-center gap-3 text-slate-light">
            <FileText size={20} className="text-gold" />
            <span>Preview Company Profile - Klik tombol Download untuk menyimpan sebagai PDF</span>
          </div>
          
          {/* PDF Content */}
          <div 
            ref={pdfRef} 
            className="bg-white shadow-2xl rounded-lg overflow-hidden"
            style={{ fontFamily: 'Inter, Arial, sans-serif' }}
          >
            {/* Cover Page */}
            <div 
              className="relative h-[297mm] flex flex-col"
              style={{ 
                background: 'linear-gradient(135deg, #0a1628 0%, #1c3a5e 100%)',
                pageBreakAfter: 'always'
              }}
            >
              {/* Header */}
              <div className="p-12 flex justify-between items-start">
                <div>
                  <span className="text-gold text-sm font-medium tracking-wider uppercase">Company Profile</span>
                </div>
                <div className="text-right text-white/60 text-sm">
                  {new Date().getFullYear()}
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 flex flex-col justify-center px-12">
                <h1 className="text-7xl font-bold text-white mb-2 tracking-tight">SEAL</h1>
                <h1 className="text-7xl font-bold text-gold mb-8 tracking-tight">DREAM</h1>
                <p className="text-2xl text-white/80 mb-4">{companyInfo.tagline}</p>
                <p className="text-xl text-gold font-medium italic">"{companyInfo.slogan}"</p>
              </div>

              {/* Footer */}
              <div className="p-12 border-t border-gold/20">
                <div className="flex justify-between items-end text-white/60 text-sm">
                  <div>
                    <p>{companyInfo.email}</p>
                    <p>{companyInfo.phone}</p>
                  </div>
                  <div className="text-right">
                    <p>{companyInfo.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Page 2 - About Us */}
            <div 
              className="min-h-[297mm] p-12 bg-white"
              style={{ pageBreakAfter: 'always' }}
            >
              <div className="mb-8">
                <span className="inline-block px-4 py-2 bg-gold text-midnight text-xs font-semibold rounded-full uppercase tracking-wider mb-4">
                  Tentang Kami
                </span>
                <h2 className="text-4xl font-bold text-charcoal mb-6">
                  {aboutUs.title}
                </h2>
                <p className="text-lg text-charcoal-light leading-relaxed">
                  {aboutUs.description}
                </p>
              </div>

              {/* Vision */}
              <div className="mb-8 p-8 rounded-xl" style={{ background: '#0a1628' }}>
                <h3 className="text-2xl font-bold text-white mb-4">{vision.title}</h3>
                <p className="text-slate-light text-lg leading-relaxed">
                  {vision.description}
                </p>
              </div>

              {/* Mission */}
              <div className="p-8 rounded-xl" style={{ background: '#1e3a5f' }}>
                <h3 className="text-2xl font-bold text-white mb-6">Misi</h3>
                <div className="space-y-4">
                  {missions.map((mission, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gold text-midnight flex items-center justify-center font-bold">
                        {index + 1}
                      </span>
                      <p className="text-slate-light text-lg leading-relaxed pt-1">
                        {mission}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Page 3 - Services */}
            <div 
              className="min-h-[297mm] p-12"
              style={{ background: '#0a1628', pageBreakAfter: 'always' }}
            >
              <div className="mb-8">
                <span className="inline-block px-4 py-2 bg-gold text-midnight text-xs font-semibold rounded-full uppercase tracking-wider mb-4">
                  Layanan Kami
                </span>
                <h2 className="text-4xl font-bold text-white mb-4">
                  Solusi Lengkap untuk Brand Anda
                </h2>
                <p className="text-slate-light text-lg">
                  Kami menyediakan layanan komprehensif untuk membantu brand Anda tumbuh dan berkembang di era digital.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {services.map((service, index) => (
                  <div 
                    key={service.id} 
                    className="p-6 rounded-xl border border-gold/20"
                    style={{ background: index === 1 ? '#d4a84b' : '#132238' }}
                  >
                    <h3 className={`text-xl font-bold mb-2 ${index === 1 ? 'text-midnight' : 'text-white'}`}>
                      {service.title}
                    </h3>
                    <p className={`${index === 1 ? 'text-midnight/70' : 'text-slate-light'}`}>
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Page 4 - Target Clients & Values */}
            <div 
              className="min-h-[297mm] p-12 bg-white"
              style={{ pageBreakAfter: 'always' }}
            >
              {/* Target Clients */}
              <div className="mb-12">
                <span className="inline-block px-4 py-2 bg-navy text-white text-xs font-semibold rounded-full uppercase tracking-wider mb-4">
                  Target Klien
                </span>
                <h2 className="text-3xl font-bold text-charcoal mb-6">
                  Siapa yang Kami Layani?
                </h2>
                <div className="grid grid-cols-3 gap-4">
                  {targetClients.map((client, index) => (
                    <div 
                      key={client.id} 
                      className="p-6 rounded-xl text-center"
                      style={{ background: index === 0 ? '#d4a84b' : '#0a1628' }}
                    >
                      <h3 className={`text-lg font-bold mb-2 ${index === 0 ? 'text-midnight' : 'text-white'}`}>
                        {client.title}
                      </h3>
                      <p className={`text-sm ${index === 0 ? 'text-midnight/70' : 'text-slate-light'}`}>
                        {client.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Company Values */}
              <div>
                <span className="inline-block px-4 py-2 bg-gold text-midnight text-xs font-semibold rounded-full uppercase tracking-wider mb-4">
                  Nilai Perusahaan
                </span>
                <h2 className="text-3xl font-bold text-charcoal mb-6">
                  Prinsip yang Mendasari Kerja Kami
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {companyValues.map((value, index) => {
                    const bgColors = ['#d4a84b', '#0a1628', '#1e3a5f', '#2d3436'];
                    const isGold = index === 0;
                    return (
                      <div 
                        key={value.id} 
                        className="p-6 rounded-xl"
                        style={{ background: bgColors[index] }}
                      >
                        <h3 className={`text-lg font-bold mb-2 ${isGold ? 'text-midnight' : 'text-white'}`}>
                          {value.title}
                        </h3>
                        <p className={`text-sm ${isGold ? 'text-midnight/70' : 'text-slate-light'}`}>
                          {value.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Page 5 - Contact / Closing */}
            <div 
              className="min-h-[297mm] flex flex-col"
              style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1c3a5e 100%)' }}
            >
              <div className="flex-1 flex flex-col justify-center p-12">
                <span className="inline-block px-4 py-2 bg-gold text-midnight text-xs font-semibold rounded-full uppercase tracking-wider mb-6 w-fit">
                  {closingStatement.title}
                </span>
                <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
                  {closingStatement.description}
                </h2>
                <p className="text-xl text-slate-light mb-12">
                  Siap untuk memulai perjalanan digital brand Anda? Hubungi kami sekarang dan mari diskusikan kebutuhan Anda.
                </p>

                <div className="space-y-4 mb-12">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                      <span className="text-gold text-xl">✉</span>
                    </div>
                    <span className="text-white text-xl">{companyInfo.email}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                      <span className="text-gold text-xl">📞</span>
                    </div>
                    <span className="text-white text-xl">{companyInfo.phone}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                      <span className="text-gold text-xl">📍</span>
                    </div>
                    <span className="text-white text-xl">{companyInfo.address}</span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-12 border-t border-gold/20 text-center">
                <p className="text-gold text-2xl font-bold mb-2">SEAL DREAM</p>
                <p className="text-white/60">{companyInfo.tagline}</p>
                <p className="text-gold/80 italic mt-2">"{companyInfo.slogan}"</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfilePDF;
