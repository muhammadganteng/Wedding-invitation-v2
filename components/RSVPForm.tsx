
import React, { useState } from 'react';
import { Send } from 'lucide-react';

const RSVPForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    guests: '1',
    attendance: 'yes'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Halo Bilal & Sandika! Saya ingin mengonfirmasi kehadiran:\n\nNama: ${formData.name}\nJumlah Tamu: ${formData.guests}\nKehadiran: ${formData.attendance === 'yes' ? 'Hadir' : 'Tidak Hadir'}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/6282113192348?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="max-w-md mx-auto bg-white/80 p-8 rounded-3xl backdrop-blur-md shadow-xl border border-[#98C1D9]/20">
      <h3 className="font-serif text-3xl text-[#3D5A80] mb-6 text-center italic">Konfirmasi Kehadiran</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-[#4A6982] mb-1 font-semibold">Nama Lengkap</label>
          <input 
            required
            type="text" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#98C1D9]/30 focus:ring-2 focus:ring-[#3D5A80] focus:outline-none transition-all"
            placeholder="Contoh: Budi Santoso"
          />
        </div>
        <div>
          <label className="block text-sm text-[#4A6982] mb-1 font-semibold">Jumlah Tamu</label>
          <select 
            value={formData.guests}
            onChange={(e) => setFormData({...formData, guests: e.target.value})}
            className="w-full px-4 py-3 rounded-xl bg-white border border-[#98C1D9]/30 focus:ring-2 focus:ring-[#3D5A80] focus:outline-none transition-all"
          >
            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} Orang</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm text-[#4A6982] mb-3 font-semibold">Kehadiran</label>
          <div className="flex gap-4">
            <button 
              type="button"
              onClick={() => setFormData({...formData, attendance: 'yes'})}
              className={`flex-1 py-3 rounded-xl border transition-all ${formData.attendance === 'yes' ? 'bg-[#3D5A80] text-white border-transparent' : 'bg-white text-[#3D5A80] border-[#98C1D9]/30'}`}
            >
              Hadir
            </button>
            <button 
              type="button"
              onClick={() => setFormData({...formData, attendance: 'no'})}
              className={`flex-1 py-3 rounded-xl border transition-all ${formData.attendance === 'no' ? 'bg-[#3D5A80] text-white border-transparent' : 'bg-white text-[#3D5A80] border-[#98C1D9]/30'}`}
            >
              Maaf, Berhalangan
            </button>
          </div>
        </div>
        <button 
          type="submit"
          className="w-full bg-[#3D5A80] text-white py-4 rounded-xl font-bold shadow-lg hover:bg-[#293241] transition-all flex items-center justify-center gap-2 group mt-6"
        >
          Kirim via WhatsApp
          <Send size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </form>
    </div>
  );
};

export default RSVPForm;
