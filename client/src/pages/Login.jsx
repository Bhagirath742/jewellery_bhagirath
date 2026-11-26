import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, Phone, Sparkles, ArrowRight } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../store/slices/authSlice';

export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [useOtp, setUseOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Demonstration Authentication Payload
    const mockUser = {
      id: 'usr_8821',
      name: formData.name || 'Aarav Singhania',
      email: formData.email || 'aarav@example.com',
      phone: formData.phone || '+91 98765 43210',
      role: 'customer',
      addresses: [
        {
          fullName: formData.name || 'Aarav Singhania',
          phone: formData.phone || '+91 98765 43210',
          addressLine1: 'Villa 14, Magnolia Gardens, Golf Course Road',
          city: 'Gurugram',
          state: 'Haryana',
          pincode: '122002',
          isDefault: true
        }
      ]
    };

    dispatch(loginSuccess({
      user: mockUser,
      token: 'jwt_mock_token_luxury_aura'
    }));

    navigate('/account');
  };

  const handleSendOtp = () => {
    if (formData.phone.length >= 10) {
      setOtpSent(true);
      alert('OTP code sent: 123456');
    } else {
      alert('Please enter a valid 10-digit mobile number');
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-brand-cream py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white p-8 rounded border border-brand-border shadow-xl space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <img src="/brand-logo.svg" alt="AURA & CO." className="h-10 mx-auto" />
          <h2 className="font-serif text-2xl font-normal text-brand-dark">
            {isRegister ? 'Join the Inner Circle' : 'Welcome to Your Private Vault'}
          </h2>
          <p className="text-xs text-brand-muted">
            Access bespoke orders, saved heirlooms, and complimentary replating warranties.
          </p>
        </div>

        {/* Tab switch between Password & OTP */}
        <div className="flex border-b border-brand-border text-xs text-center font-medium">
          <button
            type="button"
            onClick={() => setUseOtp(false)}
            className={`flex-1 pb-2.5 transition-colors border-b-2 ${!useOtp ? 'border-brand-accent text-brand-dark font-semibold' : 'border-transparent text-brand-muted'}`}
          >
            Email & Password
          </button>
          <button
            type="button"
            onClick={() => setUseOtp(true)}
            className={`flex-1 pb-2.5 transition-colors border-b-2 ${useOtp ? 'border-brand-accent text-brand-dark font-semibold' : 'border-transparent text-brand-muted'}`}
          >
            Instant Phone OTP
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="text-[11px] font-semibold text-brand-dark uppercase tracking-wider block mb-1">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="e.g. Maharani Gayatri Devi"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full text-xs bg-brand-sand/40 border border-brand-border px-3 py-2.5 rounded pl-9 focus:outline-none focus:border-brand-accent"
                />
                <User className="w-4 h-4 text-brand-muted absolute left-3 top-3" />
              </div>
            </div>
          )}

          {useOtp ? (
            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-semibold text-brand-dark uppercase tracking-wider block mb-1">Phone Number</label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full text-xs bg-brand-sand/40 border border-brand-border px-3 py-2.5 rounded pl-9 focus:outline-none focus:border-brand-accent"
                  />
                  <Phone className="w-4 h-4 text-brand-muted absolute left-3 top-3" />
                </div>
              </div>

              {!otpSent ? (
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="w-full py-2.5 bg-brand-sand text-brand-dark hover:bg-brand-border text-xs font-semibold rounded uppercase tracking-luxury transition-colors"
                >
                  Send OTP Code
                </button>
              ) : (
                <div>
                  <label className="text-[11px] font-semibold text-brand-dark uppercase tracking-wider block mb-1">Enter 6-Digit OTP</label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="123456"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    className="w-full text-center tracking-widest text-base font-serif bg-brand-sand/40 border border-brand-border px-3 py-2 rounded focus:outline-none focus:border-brand-accent"
                  />
                </div>
              )}
            </div>
          ) : (
            <>
              <div>
                <label className="text-[11px] font-semibold text-brand-dark uppercase tracking-wider block mb-1">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="concierge@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full text-xs bg-brand-sand/40 border border-brand-border px-3 py-2.5 rounded pl-9 focus:outline-none focus:border-brand-accent"
                  />
                  <Mail className="w-4 h-4 text-brand-muted absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-brand-dark uppercase tracking-wider block mb-1">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full text-xs bg-brand-sand/40 border border-brand-border px-3 py-2.5 rounded pl-9 focus:outline-none focus:border-brand-accent"
                  />
                  <Lock className="w-4 h-4 text-brand-muted absolute left-3 top-3" />
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-brand-primary hover:bg-brand-accent text-white text-xs font-semibold rounded uppercase tracking-luxury transition-all shadow-md mt-2 flex items-center justify-center gap-2"
          >
            <span>{isRegister ? 'Create Heirloom Profile' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-2 border-t border-brand-border/60">
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="text-xs text-brand-accent hover:underline font-medium"
          >
            {isRegister ? 'Already have an account? Sign In' : 'First time with Aura & Co.? Create Account'}
          </button>
        </div>

      </div>
    </div>
  );
};

export default Login;
