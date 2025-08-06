import { useState, useEffect } from 'react';

function useWebSocket(url: string) {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    const ws = new WebSocket(url);
    setSocket(ws);

    ws.onmessage = (event) => {
      setMessage(event.data);
    };

    return () => {
      ws.close();
    };
  }, [url]);

  const sendMessage = (msg: string) => {
    if (socket) {
      socket.send(msg);
    }
  };

  return { message, sendMessage };
}

export default useWebSocket;