/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  ChevronDown, 
  ArrowRight, 
  Info, 
  ShieldCheck, 
  Clock, 
  Banknote,
  Stethoscope,
  Users,
  Award,
  FileText,
  Phone,
  Mail,
  User
} from 'lucide-react';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-200 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left focus:outline-none group"
      >
        <span className="text-lg font-medium text-slate-900 group-hover:text-brand-navy transition-colors">{question}</span>
        <ChevronDown 
          className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-gold' : ''}`} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-slate-600 leading-relaxed pb-4">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Modal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [formData, setFormData] = useState({
    over66: '',
    claimingOther: '',
    pensionCredit: '',
    fullName: '',
    phone: '',
    email: '',
    conditions: [] as string[],
    consent: ''
  });

  const conditions = [
    "Breathing conditions - Asthma, COPD etc",
    "Arthritis anywhere in your body or back pain etc",
    "Sight conditions - Cataracts, Glaucoma or any vision loss",
    "Hearing problems",
    "Heart related conditions - High blood pressure, high cholesterol, blood circulatory conditions.",
    "Brain related conditions - Stroke, Haemorrhage, multiple sclerosis and Epilepsy.",
    "Mobility issues - Unsteadiness when walking, difficulty when getting in or out of chairs, baths, showers or had any falls.",
    "Stress, anxiety, or depression",
    "Any type of Cancer",
    "Diabetes, kidney or liver condition",
    "Other conditions not listed above (that you need help with daily)"
  ];

  const toggleCondition = (condition: string) => {
    setFormData(prev => ({
      ...prev,
      conditions: prev.conditions.includes(condition)
        ? prev.conditions.filter(c => c !== condition)
        : [...prev.conditions, condition]
    }));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl"
        >
          <div className="p-6 sm:p-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-gold text-center leading-tight">
              See if you are eligible to apply for Attendance Allowance
            </h2>
            
            <div className="mt-6 rounded-xl bg-[#E0E0FF] p-4 text-center text-[#4D3D95] font-medium">
              Complete our quick and easy form below, and a member of the team will be in touch!
            </div>

            <form className="mt-8 space-y-8" onSubmit={(e) => { e.preventDefault(); alert('Thank you! We will contact you shortly.'); onClose(); }}>
              {/* Question 1 */}
              <div className="space-y-3">
                <p className="font-semibold text-slate-800">Are you over the age of 66?</p>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="over66" 
                      className="w-4 h-4 accent-brand-navy"
                      onChange={() => setFormData({...formData, over66: 'yes'})}
                    />
                    <span className="text-slate-700 group-hover:text-brand-navy transition-colors">Yes</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="over66" 
                      className="w-4 h-4 accent-brand-navy"
                      onChange={() => setFormData({...formData, over66: 'no'})}
                    />
                    <span className="text-slate-700 group-hover:text-brand-navy transition-colors">No</span>
                  </label>
                </div>
              </div>

              {/* Question 2 */}
              <div className="space-y-3">
                <p className="font-semibold text-slate-800">Are you currently claiming PIP, DLA or Attendance Allowance?</p>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="claimingOther" 
                      className="w-4 h-4 accent-brand-navy"
                      onChange={() => setFormData({...formData, claimingOther: 'yes'})}
                    />
                    <span className="text-slate-700 group-hover:text-brand-navy transition-colors">Yes</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="claimingOther" 
                      className="w-4 h-4 accent-brand-navy"
                      onChange={() => setFormData({...formData, claimingOther: 'no'})}
                    />
                    <span className="text-slate-700 group-hover:text-brand-navy transition-colors">No</span>
                  </label>
                </div>
              </div>

              {/* Question 3 */}
              <div className="space-y-3">
                <p className="font-semibold text-slate-800">Are you currently claiming pension credit? (You might qualify for even more help)</p>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="pensionCredit" 
                      className="w-4 h-4 accent-brand-navy"
                      onChange={() => setFormData({...formData, pensionCredit: 'yes'})}
                    />
                    <span className="text-slate-700 group-hover:text-brand-navy transition-colors">Yes</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="pensionCredit" 
                      className="w-4 h-4 accent-brand-navy"
                      onChange={() => setFormData({...formData, pensionCredit: 'no'})}
                    />
                    <span className="text-slate-700 group-hover:text-brand-navy transition-colors">No</span>
                  </label>
                </div>
              </div>

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Full name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Your full name..."
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-brand-navy focus:outline-none focus:ring-1 focus:ring-brand-navy transition-all"
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Telephone number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="Enter phone number..."
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-brand-navy focus:outline-none focus:ring-1 focus:ring-brand-navy transition-all"
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Email address</label>
                <input 
                  required
                  type="email" 
                  placeholder="Your email address..."
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-brand-navy focus:outline-none focus:ring-1 focus:ring-brand-navy transition-all"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              {/* Conditions */}
              <div className="space-y-4">
                <p className="font-bold text-brand-gold text-lg">Please select any of the following conditions that relate to you:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {conditions.map((condition, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => toggleCondition(condition)}
                      className={`p-4 text-sm text-left rounded-xl border transition-all ${
                        formData.conditions.includes(condition)
                          ? 'bg-brand-gold text-white border-brand-gold shadow-md'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-brand-gold/50'
                      } ${index === conditions.length - 1 ? 'sm:col-span-2' : ''}`}
                    >
                      {condition}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-px bg-slate-200" />

              {/* Consent */}
              <div className="space-y-4">
                <p className="text-sm text-slate-600 leading-relaxed">
                  I agree for Jonathan Owen Wills & Trusts to send me relevant information regarding my enquiry and similar products/services.
                </p>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="consent" 
                      className="w-4 h-4 accent-brand-navy"
                      onChange={() => setFormData({...formData, consent: 'yes'})}
                    />
                    <span className="text-slate-700 group-hover:text-brand-navy transition-colors">Yes</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="consent" 
                      className="w-4 h-4 accent-brand-navy"
                      onChange={() => setFormData({...formData, consent: 'no'})}
                    />
                    <span className="text-slate-700 group-hover:text-brand-navy transition-colors">No</span>
                  </label>
                </div>
              </div>

              <button className="w-full rounded-full bg-brand-navy py-4 text-lg font-bold text-white shadow-lg transition-all hover:bg-brand-navy/90 hover:shadow-xl active:scale-95">
                SEND ENQUIRY
              </button>
            </form>
          </div>
          
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <XCircle className="h-8 w-8" />
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-brand-gold/30">
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex flex-col">
              <div className="flex items-baseline gap-0.5">
                <span className="text-2xl font-normal tracking-tight text-brand-navy lowercase">jonathan</span>
                <span className="text-2xl font-black tracking-tighter text-brand-gold uppercase">OWEN</span>
              </div>
              <span className="text-[10px] font-bold tracking-[0.4em] text-brand-navy uppercase -mt-1">Wills & Trusts</span>
            </div>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="hidden rounded-full bg-brand-navy px-6 py-2 text-sm font-semibold text-brand-gold transition-all hover:bg-brand-navy/90 hover:shadow-lg md:block"
          >
            Check Eligibility
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white px-4 pt-16 pb-24 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#002147 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <div className="mx-auto max-w-7xl">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            <div className="sm:text-center md:mx-auto md:max-w-2xl lg:col-span-6 lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center rounded-full bg-brand-gold-light/30 px-3 py-1 text-sm font-semibold text-brand-gold-dark ring-1 ring-brand-gold/20">
                  Attendance Allowance
                </span>
                <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl md:text-6xl leading-[1.1]">
                  Could you be eligible for <span className="text-brand-gold">£5,000+ tax free</span> every year?
                </h1>
                <p className="mt-6 text-xl text-slate-600 leading-relaxed">
                  Attendance Allowance is a benefit for people over State Pension age who need help with personal care or supervision because of a physical or mental disability.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-8 py-4 text-lg font-bold text-brand-gold shadow-lg transition-all hover:bg-brand-navy/90 hover:shadow-xl active:scale-95"
                  >
                    See if you are eligible for Attendance Allowance! <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              </motion.div>
            </div>

            <div className="relative mt-12 sm:mx-auto sm:max-w-lg lg:col-span-6 lg:mx-0 lg:mt-0 lg:flex lg:items-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative mx-auto w-full rounded-3xl bg-slate-100 p-8 shadow-inner"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100">
                    <Banknote className="mb-3 h-8 w-8 text-brand-gold" />
                    <div className="text-2xl font-bold text-brand-navy">£5,000+</div>
                    <div className="text-sm text-slate-500">Potential annual benefit</div>
                  </div>
                  <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100">
                    <Clock className="mb-3 h-8 w-8 text-brand-navy" />
                    <div className="text-2xl font-bold text-brand-navy">6 Months</div>
                    <div className="text-sm text-slate-500">Minimum condition duration</div>
                  </div>
                  <div className="col-span-2 rounded-2xl bg-white p-6 shadow-sm border border-slate-100">
                    <CheckCircle2 className="mb-3 h-8 w-8 text-brand-gold-dark" />
                    <div className="text-2xl font-bold text-brand-navy">Non-Means Tested</div>
                    <div className="text-sm text-slate-500">Savings and income do not affect your claim</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* What is it? */}
      <section id="what-is-it" className="bg-slate-50 py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">What is Attendance Allowance?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Attendance Allowance is a weekly benefit paid by the Department for Work and Pensions (DWP). It is designed to help with extra costs if you have a disability severe enough that you need someone to help look after you.
          </p>
          
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-brand-navy mb-8">Attendance Allowance Facts</h3>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 text-left">
              {[
                {
                  title: "Tax-Free",
                  desc: "The money you receive is completely tax-free and doesn't count as income for other benefits.",
                  icon: <Banknote className="h-6 w-6 text-brand-gold" />
                },
                {
                  title: "No Care Required",
                  desc: "You don't actually have to have someone caring for you to claim. It's based on the help you need.",
                  icon: <Info className="h-6 w-6 text-brand-gold" />
                },
                {
                  title: "Spend it Anywhere",
                  desc: "You can spend the money however you like to help you stay independent in your own home.",
                  icon: <CheckCircle2 className="h-6 w-6 text-brand-gold" />
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -5 }}
                  className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200"
                >
                  <div className="mb-4 inline-flex rounded-lg bg-brand-gold-light/20 p-3">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-brand-navy">{item.title}</h3>
                  <p className="mt-2 text-slate-600">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="bg-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">Who is eligible to claim Attendance Allowance?</h2>
              <p className="mt-4 text-lg text-slate-600">
                You can claim for various conditions, these include issues which affect your daily living. Related to conditions and issues such as:
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "You are over State Pension age",
                  "You have a physical disability, a mental disability (including learning difficulties), or both",
                  "Your disability is severe enough for you to need help caring for yourself or someone to supervise you",
                  "You have needed that help for at least 6 months (unless you're terminally ill)"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-brand-gold" />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-12 lg:mt-0">
              <div className="rounded-3xl bg-brand-navy p-8 text-white shadow-xl">
                <h3 className="text-2xl font-bold text-brand-gold">Common Conditions</h3>
                <p className="mt-2 text-brand-gold-light">You can claim for various conditions that affect your daily living, including:</p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {[
                    "Arthritis",
                    "Dementia",
                    "Heart Disease",
                    "Cancer",
                    "Breathing Issues",
                    "Mobility Problems",
                    "Visual Impairment",
                    "Hearing Loss"
                  ].map((condition, i) => (
                    <div key={i} className="flex items-center gap-2 rounded-lg bg-white/10 p-3 text-sm font-medium">
                      <Stethoscope className="h-4 w-4 text-brand-gold" />
                      {condition}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Not Eligible */}
      <section className="bg-slate-50 py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Who is NOT eligible to claim Attendance Allowance?</h2>
          <div className="mt-12 space-y-6 text-left">
            {[
              "You already receive Personal Independence Payment (PIP)",
              "You already receive Disability Living Allowance (DLA)",
              "You already receive Adult Disability Payment (ADP)",
              "You are under State Pension age"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <XCircle className="h-6 w-6 flex-shrink-0 text-red-500" />
                <span className="text-lg font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <HelpCircle className="mx-auto h-12 w-12 text-brand-gold" />
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">Common Attendance Allowance Questions</h2>
          </div>
          <div className="mt-16 space-y-2">
            <FAQItem 
              question="How much is Attendance Allowance?" 
              answer="Attendance Allowance is paid at 2 different rates. The lower rate is £72.65 a week if you need help during the day or at night. The higher rate is £108.55 a week if you need help during both the day and at night, or if you're terminally ill." 
            />
            <FAQItem 
              question="Is Attendance Allowance means-tested?" 
              answer="No. Attendance Allowance is not means-tested. It doesn't matter how much income or savings you have. It is based solely on the help you need." 
            />
            <FAQItem 
              question="How do I secure my Attendance Allowance?" 
              answer="You can start by checking your eligibility using our online tool. If you're eligible, we can guide you through the application process to ensure you have the best chance of a successful claim." 
            />
            <FAQItem 
              question="How long does it take to receive Attendance Allowance?" 
              answer="Once your application is submitted, it typically takes between 8 to 12 weeks for a decision to be made. If successful, payments are usually backdated to the date of your claim." 
            />
            <FAQItem 
              question="Is Attendance Allowance taxable?" 
              answer="No, Attendance Allowance is completely tax-free. It also doesn't count as income when calculating other benefits." 
            />
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="bg-slate-50 py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">What Our Clients Say</h2>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[ 
              {
                text: "The team at Jonathan Owen Wills & Trusts made the whole process so simple. I didn't even know I was eligible for Attendance Allowance until I spoke to them. Now I have an extra £400 a month which has changed my life.",
                author: "Margaret S."
              },
              {
                text: "Professional, caring and efficient. They handled everything for my father, and we couldn't be happier with the service. Highly recommended.",
                author: "David W."
              },
              {
                text: "I was worried about the paperwork, but they took all the stress away. A fantastic service that really helps older people get what they deserve.",
                author: "Eileen R."
              }
            ].map((review, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="rounded-2xl bg-white p-8 shadow-lg ring-1 ring-slate-200 text-left"
              >
                <p className="mb-4 text-slate-600 italic leading-relaxed">{review.text}</p>
                <p className="font-bold text-brand-navy">- {review.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-brand-navy py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
        <div className="mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Ready to secure your <span className="text-brand-gold">Attendance Allowance?</span>
          </h2>
          <p className="mt-6 text-xl text-brand-gold-light">
            Don't miss out on the support you're entitled to. Start your eligibility check today and see if you could be receiving over £5,000 a year.
          </p>
          <div className="mt-12">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-gold px-10 py-5 text-xl font-bold text-brand-navy shadow-2xl transition-all hover:bg-brand-gold-light hover:scale-105 active:scale-95"
            >
              Check Eligibility Now <ArrowRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-16 px-4 text-slate-400 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-2xl font-normal text-white lowercase">jonathan</span>
                    <span className="text-2xl font-black text-brand-gold uppercase">OWEN</span>
                  </div>
                  <span className="text-[10px] font-bold tracking-[0.4em] text-brand-gold uppercase -mt-1">Wills & Trusts</span>
                </div>
              </div>
              <p className="mt-6 max-w-sm text-sm leading-relaxed">
                Specialist in inheritance and estate planning, helping you protect your assets and secure your family's future.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Quick Links</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-brand-gold transition-colors">Home</a></li>
                <li><a href="#what-is-it" className="hover:text-brand-gold transition-colors">What is it?</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Eligibility</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Common Questions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Legal</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Contact</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-brand-gold" />
                  <a href="tel:08000000000" className="hover:text-brand-gold transition-colors">0800 000 0000</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-brand-gold" />
                  <a href="mailto:info@jonathanoweniep.com" className="hover:text-brand-gold transition-colors">info@jonathanoweniep.com</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-16 border-t border-slate-800 pt-8 text-center text-xs">
            <p>© 2026 Jonathan Owen Wills & Trusts. All rights reserved. This website provides information about UK benefits but is not affiliated with the DWP or any government body.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
