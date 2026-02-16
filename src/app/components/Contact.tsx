import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus('sending');
    setMessage('Sending your message...');

    try {
      const response = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message'),
          company: formData.get('company'),
        }),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || 'Unable to send your message right now.');
      }

      setStatus('success');
      setMessage(result.message || 'Thanks! Your message has been sent successfully.');
      form.reset();
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again later.');
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-violet-500 to-cyan-500 bg-clip-text text-transparent mb-4">
            Contact Me
          </h2>
          <p className="text-gray-400 text-lg">
            Have a project, collaboration, or opportunity? Send your details and I will get back to you.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          onSubmit={handleSubmit}
          className="space-y-5 bg-gray-900/50 border border-gray-800 rounded-2xl p-6 md:p-8 backdrop-blur-sm"
        >
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="space-y-2">
              <span className="text-sm text-gray-300">Your Name</span>
              <input
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                className="w-full rounded-lg bg-black/60 border border-gray-700 px-4 py-3 text-white outline-none focus:border-violet-500"
                placeholder="Enter your full name"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm text-gray-300">Your Email</span>
              <input
                name="email"
                type="email"
                required
                maxLength={120}
                className="w-full rounded-lg bg-black/60 border border-gray-700 px-4 py-3 text-white outline-none focus:border-violet-500"
                placeholder="name@example.com"
              />
            </label>
          </div>

          <label className="space-y-2 block">
            <span className="text-sm text-gray-300">Subject</span>
            <input
              name="subject"
              type="text"
              required
              minLength={3}
              maxLength={120}
              className="w-full rounded-lg bg-black/60 border border-gray-700 px-4 py-3 text-white outline-none focus:border-violet-500"
              placeholder="What is this about?"
            />
          </label>

          <label className="space-y-2 block">
            <span className="text-sm text-gray-300">Message</span>
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={2000}
              rows={6}
              className="w-full rounded-lg bg-black/60 border border-gray-700 px-4 py-3 text-white outline-none focus:border-violet-500 resize-y"
              placeholder="Share your project details or message..."
            />
          </label>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>

          {status !== 'idle' && (
            <p className={`text-sm ${status === 'success' ? 'text-green-400' : status === 'error' ? 'text-red-400' : 'text-gray-300'}`}>
              {message}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
