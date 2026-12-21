
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  Mail,
  MapPin,
  Phone,
  Twitter,
  Linkedin,
  Github,
  Send,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSending, setIsSending] = useState(false);

  const [status, setStatus] = useState<{
    type: 'success' | 'error' | '';
    message: string;
  }>({
    type: '',
    message: ''
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    if (status.message) {
      setStatus({ type: '', message: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSending) return;

    setIsSending(true);
    setStatus({ type: '', message: '' });

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS environment variables are missing.');
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name.trim(),
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          reply_to: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          time: new Date().toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short'
          }),
          to_email: 'ajanthaafrin@gmail.com'
        },
        {
          publicKey
        }
      );

      setStatus({
        type: 'success',
        message: 'Your message has been sent successfully! Thank you for contacting me. I will get back to you soon.'
      });

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

    } catch (error) {
      console.error('EmailJS Error:', error);

      setStatus({
        type: 'error',
        message: 'Unable to send your message. Please try again or contact me directly at ajanthaafrin@gmail.com.'
      });

    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-slate-800">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center mb-16">

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Get In Touch
          </h2>

          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>

          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Let's discuss how we can work together to bring your projects to life.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-12">

          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">

            <div className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg">

              <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">
                Contact Information
              </h3>

              <div className="space-y-5">

                {/* Email */}
                <div className="flex items-center space-x-3">

                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Email
                    </p>
                    <a
                      href="mailto:ajanthaafrin@gmail.com"
                      className="font-medium text-gray-900 dark:text-white hover:text-blue-600 break-all"
                    >
                      ajanthaafrin@gmail.com
                    </a>
                  </div>

                </div>

                {/* Location */}
                <div className="flex items-center space-x-3">

                  <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Location
                    </p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      Ramanathapuram, Tamil Nadu
                    </p>
                  </div>

                </div>

                {/* Phone */}
                <div className="flex items-center space-x-3">

                  <div className="w-10 h-10 bg-cyan-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Phone
                    </p>
                    <a
                      href="tel:+917708492820"
                      className="font-medium text-gray-900 dark:text-white hover:text-blue-600"
                    >
                      +91-7708492820
                    </a>
                  </div>

                </div>

              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg">

              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-5">
                Follow Me
              </h4>

              <div className="flex space-x-4">

                <a
                  href="https://x.com/Afrinajantha"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="w-11 h-11 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>

                <a
                  href="https://www.linkedin.com/in/afrinirfanaa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 bg-blue-800 rounded-full flex items-center justify-center text-white hover:bg-blue-900 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>

                <a
                  href="https://github.com/AfrinIrfanaA"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-gray-900 transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>

              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">

            <div className="bg-white dark:bg-slate-700 p-8 md:p-10 rounded-xl shadow-lg">

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Send Me a Message
              </h3>

              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Have a question or an opportunity? I'd love to hear from you.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name and Email */}
                <div className="grid md:grid-cols-2 gap-6">

                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Your Name *
                    </label>

                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      maxLength={100}
                      autoComplete="name"
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Email Address *
                    </label>

                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      maxLength={254}
                      autoComplete="email"
                      placeholder="Enter your email"
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    />
                  </div>

                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Subject *
                  </label>

                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    maxLength={150}
                    placeholder="Project Discussion"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    Message *
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    maxLength={5000}
                    rows={6}
                    placeholder="Tell me about your project or how we can work together..."
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 dark:text-white resize-none"
                  />

                  <p className="text-xs text-gray-500 dark:text-gray-400 text-right mt-1">
                    {formData.message.length}/5000 characters
                  </p>
                </div>

                {/* Status Message */}
                {status.message && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-3 p-4 rounded-lg ${
                      status.type === 'success'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                        : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle className="w-5 h-5 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    )}

                    <p className="text-sm">{status.message}</p>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full btn-primary text-white py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                >
                  {isSending ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>

                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                  Your message will be sent directly to my email.
                </p>

              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
