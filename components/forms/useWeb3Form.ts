'use client';

import { useState } from 'react';
import { web3forms } from '@/lib/site';

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

type Options = {
  /** Shown as the email subject line in the Web3Forms notification. */
  subject: string;
  /** Identifies which form the lead came from. */
  formName: string;
  onSuccess?: () => void;
};

/**
 * Posts a form to Web3Forms and tracks submit state.
 * The access key comes from NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY; when it is missing
 * we fail loudly in the UI rather than silently dropping leads.
 */
export function useWeb3Form({ subject, formName, onSuccess }: Options) {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [message, setMessage] = useState<string>('');

  const configured = Boolean(web3forms.accessKey);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!configured) {
      setStatus('error');
      setMessage(
        'This form is not connected yet. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to .env.local to start receiving submissions.',
      );
      return;
    }

    setStatus('submitting');
    setMessage('');

    const formData = new FormData(event.currentTarget);
    formData.append('access_key', web3forms.accessKey);
    formData.append('subject', subject);
    formData.append('from_name', 'CallTheDriver Website');
    formData.append('form_name', formName);

    try {
      const response = await fetch(web3forms.endpoint, {
        method: 'POST',
        body: formData,
      });
      const result = (await response.json()) as { success: boolean; message?: string };

      if (result.success) {
        setStatus('success');
        setMessage('Thanks — we have your details and will be in touch shortly.');
        onSuccess?.();
        return;
      }

      setStatus('error');
      setMessage(result.message ?? 'Something went wrong. Please try again or call us.');
    } catch {
      setStatus('error');
      setMessage('We could not reach the server. Please check your connection or call us instead.');
    }
  }

  const reset = () => {
    setStatus('idle');
    setMessage('');
  };

  return { status, message, configured, handleSubmit, reset };
}
