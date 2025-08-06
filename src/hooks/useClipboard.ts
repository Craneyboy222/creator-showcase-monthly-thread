import { useState } from 'react';

function useClipboard(): [string, (text: string) => void, boolean] {
  const [clipboardText, setClipboardText] = useState('');
  const [success, setSuccess] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setClipboardText(text);
      setSuccess(true);
    }).catch(() => setSuccess(false));
  };

  return [clipboardText, copyToClipboard, success];
}

export default useClipboard;