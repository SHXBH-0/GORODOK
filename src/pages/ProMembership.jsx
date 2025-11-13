import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Shield } from 'lucide-react';
import PixelBlast from './Particles/Particles';


const ProMembership = () => {
  const [selectedPlan, setSelectedPlan] = useState('monthly');
  const [discount, setDiscount] = useState(0);

  const planData = {
    weekly: { price: 11.00, label: 'Weekly', period: '/ week' },
    monthly: { price: 39.00, label: 'Monthly', period: '/ month' },
  };

  const benefits = [
    'Curated hackathon listings',
    'Exclusive events',
    'Direct registration links for hackathons',
    'Exclusive workshops',
    'Team formation and mentor matching',
  ];
  

  const formatINR = (num) => {
    return num.toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR',
    });
  };

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === 'SAVE10') {
      setDiscount(planData[selectedPlan].price * 0.1);
    } else {
      setDiscount(0);
    }
  };

  const currentPrice = planData[selectedPlan].price;
  const payableAmount = currentPrice - discount;

  return (
    <div className="relative min-h-screen overflow-hidden">
      <PixelBlast
        color="#000000"
        pixelSize={3}
        patternScale={2}
        patternDensity={1}
        variant="circle"
        edgeFade={0.5}
        transparent={true}
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
        style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh' }}
      />

      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#c2c391]/20 rounded-full blur-xl floating"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-[#c2c391]/20 rounded-full blur-xl floating" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-24 h-24 bg-white/10 rounded-full blur-xl floating" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-[#c2c391]">Gorodok</h1>
          <h2 className="text-xl md:text-2xl font-semibold text-white ml-4">
            Pro Membership
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold text-[#c2c391] mb-6">
                Select the plan that's right for you
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {Object.entries(planData).map(([key, plan]) => (
                  <motion.div
                    key={key}
                    onClick={() => setSelectedPlan(key)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`
                      p-6 rounded-lg cursor-pointer transition-all duration-300
                      ${selectedPlan === key
                        ? 'bg-[#c2c391]/20 border-2 border-[#c2c391] shadow-glow'
                        : 'bg-white/[.07] border-2 border-transparent hover:border-[#c2c391]/50'
                      }
                    `}
                  >
                    <div className="text-base font-semibold text-[#c2c391] mb-2">
                      {plan.label}
                    </div>
                    <div className="flex items-baseline">
                      <span className="text-3xl font-bold text-white">
                        ₹{plan.price.toFixed(0)}
                      </span>
                      <span className="text-sm text-[#c2c391] ml-2">
                        {plan.period}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold text-[#c2c391] mb-6">
                What you get:
              </h3>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex items-center text-white"
                  >
                    <CheckCircle className="w-5 h-5 text-[#c2c391] mr-3 flex-shrink-0" />
                    <span>{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="glass-card p-6 lg:sticky lg:top-24">
              <h3 className="text-xl font-semibold text-[#c2c391] mb-6">
                Amount Summary
              </h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center text-white">
                  <span className="text-[#c2c391]">Pro Price</span>
                  <span className="font-semibold">{formatINR(currentPrice)}</span>
                </div>
              </div>

              <div className="border-t border-[#c2c391]/30 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-white">
                    Payable Amount
                  </span>
                  <span className="text-xl font-bold text-[#c2c391]">
                    {formatINR(payableAmount)}
                  </span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 bg-gradient-to-r from-[#c2c391] to-[#a8a876] 
                         text-black font-semibold rounded-lg shadow-lg 
                         hover:shadow-glow transition-all duration-300"
              >
                Confirm and Pay
              </motion.button>

              <div className="mt-6 text-center">
                <p className="text-sm text-[#c2c391] mb-2">
                  <span className="mx-1">VISA</span> | 
                  <span className="mx-1">Mastercard</span> |
                  <span className="mx-1">NetBanking</span> | 
                  <span className="mx-1">UPI</span>
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-white mt-3">
                  <Shield className="w-4 h-4 text-[#c2c391]" />
                  <span>Secured by <span className="font-semibold">Razorpay</span></span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProMembership;
